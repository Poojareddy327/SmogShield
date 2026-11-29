import {
  ChatMessage,
  DailyRoutineItem,
  FamilyProfile,
  ImpactSavings,
  LocationAQI,
} from '../types/airQuality';
import { DAILY_ROUTINE_PLANS } from '../data/airQualityData';

export interface AeroSettings {
  geminiApiKey: string;
  selectedModel: string;
  sensitivityMode: 'Maximum Protection (Vulnerable)' | 'Balanced' | 'Active Commuter';
}

const getInitialApiKey = (): string => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('smogshield_gemini_api_key');
    if (saved && saved.trim()) return saved.trim();
  }
  const envKey = (import.meta as any).env?.VITE_GEMINI_API_KEY;
  if (envKey && typeof envKey === 'string' && envKey.trim()) return envKey.trim();
  return '';
};

export const DEFAULT_AERO_SETTINGS: AeroSettings = {
  geminiApiKey: getInitialApiKey(),
  selectedModel: 'gemini-2.0-flash',
  sensitivityMode: 'Maximum Protection (Vulnerable)',
};

export class AeroAIService {
  private settings: AeroSettings;

  constructor(settings: AeroSettings = DEFAULT_AERO_SETTINGS) {
    this.settings = settings;
  }

  public updateSettings(newSettings: Partial<AeroSettings>) {
    this.settings = { ...this.settings, ...newSettings };
    if (newSettings.geminiApiKey !== undefined && typeof window !== 'undefined') {
      localStorage.setItem('smogshield_gemini_api_key', newSettings.geminiApiKey.trim());
    }
  }

  public getSettings(): AeroSettings {
    return { ...this.settings };
  }

  public hasActiveGeminiKey(): boolean {
    return Boolean(this.settings.geminiApiKey && this.settings.geminiApiKey.trim().length > 10);
  }

  // Validate a Gemini API key with a ping
  public async testGeminiKey(keyToTest?: string): Promise<{ success: boolean; message: string }> {
    const key = (keyToTest || this.settings.geminiApiKey || '').trim();
    if (!key) {
      return { success: false, message: 'Please enter a valid Gemini API key.' };
    }

    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: 'Respond with the single word "READY"' }] }],
          generationConfig: { maxOutputTokens: 5 },
        }),
      });

      if (res.ok) {
        return { success: true, message: 'Successfully connected to Google Gemini API!' };
      }
      const errData = await res.json().catch(() => ({}));
      const errMsg = errData.error?.message || `HTTP ${res.status}`;
      return { success: false, message: `Connection failed: ${errMsg}` };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to reach Google API';
      return { success: false, message: `Network error: ${msg}` };
    }
  }

  // Format response cleanly: remove raw markdown asterisks, hashes, and stars so it reads like a clean, polished assistant
  private cleanOutputText(rawText: string): string {
    return rawText
      .replace(/\*\*(.*?)\*\*/g, '$1') // remove **bold**
      .replace(/\*(.*?)\*/g, '$1')     // remove *italic*
      .replace(/#{1,6}\s+/g, '')       // remove ### headings
      .replace(/^\s*\*\s+/gm, '• ')    // turn * bullet points into clean • bullets
      .replace(/^\s*-\s+/gm, '• ')     // turn - bullet points into clean • bullets
      .trim();
  }

  // Calculate personal and household impact metrics
  public calculateImpact(
    routineSwapsActive: string[],
    profile: FamilyProfile,
    location: LocationAQI
  ): ImpactSavings {
    let totalExposureAvoidedUg = 0;
    let totalCo2SavedKg = 0;

    DAILY_ROUTINE_PLANS.forEach(item => {
      if (routineSwapsActive.includes(item.id)) {
        // Scale by location severity (base values are calibrated for ~250 AQI)
        const scaleFactor = Math.max(0.5, Math.min(2.5, location.currentAQI / 250));
        totalExposureAvoidedUg += Math.round(item.exposureAvoidedUg * scaleFactor);
        totalCo2SavedKg += item.emissionsPreventedKgCO2;
      }
    });

    // Berkeley Earth standard: ~22 µg/m³ of PM2.5 over 24 hours equals breathing 1 cigarette
    const cigaretteEquivalentsAvoided = Number((totalExposureAvoidedUg / 22).toFixed(1));

    // Multiplied by family members count for household protection
    const memberMultiplier = profile.members.length || 1;
    const cleanAirHoursCreated = Math.round((routineSwapsActive.length * 2.5) * memberMultiplier);

    // Approximate cost savings from avoiding gas driving and medical inhaler/anti-histamines
    const monthlyCostSavedUSD = Math.round(totalCo2SavedKg * 1.5 * 30 + (routineSwapsActive.length > 2 ? 45 : 15));

    return {
      dailyPm25AvoidedUg: totalExposureAvoidedUg,
      cigaretteEquivalentsAvoided,
      co2SavedKg: Number(totalCo2SavedKg.toFixed(1)),
      cleanAirHoursCreated,
      monthlyCostSavedUSD,
    };
  }

  // Generate tailored routine recommendations based on family profile + location
  public generatePersonalizedRoutines(
    profile: FamilyProfile,
    location: LocationAQI
  ): DailyRoutineItem[] {
    const hasVulnerable = profile.members.some(
      m => m.hasRespiratoryCondition || m.role === 'Infant / Toddler' || m.role === 'Elderly (65+)'
    );

    return DAILY_ROUTINE_PLANS.map(plan => {
      let customizedTip = plan.actionableTip;

      if (hasVulnerable && plan.category === 'Exercise') {
        customizedTip = `CRITICAL: Your household includes vulnerable individuals. Strictly ban any outdoor sports or walking when AQI is ${location.currentAQI}. Run indoor air cleaner at high speed.`;
      } else if (hasVulnerable && plan.category === 'Commute') {
        customizedTip = `Equip family with certified N95 / FFP2 masks (surgical masks will NOT protect toddlers/asthmatics). Pre-filter cabin air 5 minutes before entering car.`;
      }

      if (location.thermalInversionActive && plan.category === 'Home') {
        customizedTip += ` Note: ${location.inversionWarningText || 'Ground cold pool active'}.`;
      }

      return {
        ...plan,
        actionableTip: customizedTip,
      };
    });
  }

  // Answer user queries regarding smog, IAQ hacks, masks, children, and routines
  public async answerQuestion(
    question: string,
    location: LocationAQI,
    profile: FamilyProfile,
    history: ChatMessage[] = []
  ): Promise<ChatMessage> {
    if (this.hasActiveGeminiKey()) {
      try {
        const geminiResult = await this.queryGeminiChat(question, location, profile, history);
        if (geminiResult) return geminiResult;
      } catch (err) {
        console.warn('Gemini API call failed, falling back to local environmental intelligence:', err);
      }
    }

    return this.answerQuestionLocally(question, location, profile);
  }

  private answerQuestionLocally(
    question: string,
    location: LocationAQI,
    profile: FamilyProfile
  ): ChatMessage {
    const q = question.toLowerCase();
    let text = '';
    const evidenceTags: string[] = [];
    const actionPills: string[] = [];

    if (q.includes('mask') || q.includes('n95') || q.includes('cloth') || q.includes('surgical')) {
      text = `### Mask Guidance for Severe Smog (Current AQI: ${location.currentAQI})

1. **N95 / FFP2 / KF94 is Mandatory**: Standard surgical and cloth masks **do not seal against PM2.5 particles** (which are 30x smaller than a human hair). Cloth masks leak up to 75% of toxic aerosols around the cheeks and nose bridge.
2. **Proper Fit Test**: Ensure the metal nose clip is crimped firmly against your nasal bridge. Breathe out forcefully: if you feel air leaking near your eyes or chin, readjust the head straps.
3. **For Children**: Do not use adult N95s on children (gaps destroy filtration). Use pediatric-certified KF94s with adjustable ear loops.
4. **Valved Masks**: If using an N95 with an exhalation valve for easier breathing, note that it protects you, but do not use it in sterile environments.`;
      evidenceTags.push('CDC & WHO NIOSH N95 Standards', 'Aerosol Filtration Physics');
      actionPills.push('How long can I reuse an N95 mask?', 'What about masks for toddlers?');
    } else if (q.includes('corsi') || q.includes('diy') || q.includes('purifier') || q.includes('filter')) {
      text = `### How to Build a Corsi-Rosenthal Box (Best DIY Clean Air Hack)

The **Corsi-Rosenthal Box** is proven by atmospheric scientists to outperform commercial $300+ purifiers by moving ~500–600 CFM (cubic feet per minute) of clean air:

* **What you need**: 1x standard 20" box fan, 4x **MERV-13** furnace filters (20"x20"), 1x roll of heavy duct tape, and a cardboard bottom piece.
* **Why MERV-13?**: MERV-13 captures over 85% of fine PM2.5 and viral particles without choking the fan motor. Lower ratings (MERV 8) let smog pass right through.
* **Pro-Tip (The Shroud)**: Cut a 15-inch circular cardboard cutout and tape it over the fan face. This covers the blade corners and eliminates backflow vortexes, boosting airflow efficiency by 20–25%!
* **Cost**: ~$45 total. Filters last 4 to 6 months even under heavy winter smog.`;
      evidenceTags.push('UC Davis Air Quality Research', 'EPA DIY Filtration Testing');
      actionPills.push('Can I use a ceiling fan with filters?', 'How do I test my indoor AQI without a sensor?');
    } else if (q.includes('window') || q.includes('ventilat') || q.includes('air out') || q.includes('fresh air')) {
      text = `### Winter Smog Ventilation Timing for ${location.city}

Under active winter temperature inversions, **NEVER open windows in the early morning (6:00 AM – 10:30 AM) or after sunset**:

* **The Science**: Cold radiation air traps vehicular emissions, soot, and smoke within 100 meters of the ground like a lid on a pot.
* **The Safe Window (1:00 PM – 3:30 PM)**: Solar heating warms the ground, breaking the inversion layer and diluting surface pollutants. This is your single daily window to open opposite windows for **10–15 minutes** to flush out stale indoor carbon dioxide (CO2).
* **Reseal Protocol**: Close all windows tightly before 4:30 PM before the evening cold pool descends. Run your air filter for 20 minutes right after closing.`;
      evidenceTags.push('NOAA Boundary Layer Meteorology', 'Thermal Inversion Analysis');
      actionPills.push('What to do if indoor CO2 is high?', 'Show me the hourly AQI curve');
    } else if (q.includes('kid') || q.includes('child') || q.includes('school') || q.includes('play')) {
      text = `### Safeguarding Children During Winter Smog (AQI ${location.currentAQI})

Children breathe **50% more air per pound of body weight** than adults, and their narrower airways make PM2.5 deposition far more damaging:

1. **Zero Outdoor Exercise**: Cancel morning recess, outdoor sports, and running. High respiratory volume drives fine heavy metal particles directly into developing lung alveoli.
2. **School Commute Protocol**: Windows up in school buses or cars with **AC strictly set to internal air recirculation mode**.
3. **Hydration & Warm Fluids**: High particulate exposure dries out mucous membranes in the throat. Ensure children drink warm water or saline gargles to clear upper airway phlegm.
4. **Indoor Play**: Set up indoor obstacle courses, puzzles, or creative play with indoor air filters active.`;
      evidenceTags.push('American Academy of Pediatrics', 'Lancet Planetary Health');
      actionPills.push('Is it safe to send kids to school today?', 'How to create a clean air sanctuary room?');
    } else if (q.includes('cook') || q.includes('gas') || q.includes('kitchen') || q.includes('food')) {
      text = `### Kitchen Pollution & Gas Stove Smog Protocol

Cooking over open gas burners indoors without adequate ventilation can generate **PM2.5 spikes of 600–900 µg/m³**, plus toxic nitrogen dioxide (NO2):

* **The 2-Minute Rule**: Always switch on your kitchen chimney or exhaust **2 minutes before** lighting any flame to establish an active air suction draft.
* **Door Partition**: Keep the kitchen door closed to prevent greasy aerosols and NO2 from filling bedrooms and living areas.
* **Cooking Method Swaps**: Avoid deep-frying and high-heat searing during severe smog days. Opt for boiling, steaming, slow-cooking, or using an electric induction cooktop.
* **Post-Cooking**: Keep the exhaust fan running for 10 minutes after turning off the stove.`;
      evidenceTags.push('Stanford Indoor NO2 Health Studies', 'EPA Indoor Air Assessment');
      actionPills.push('Why is induction cooking healthier?', 'How do draft blockers work?');
    } else {
      text = `### Comprehensive Smog Protection Strategy for ${location.city}

With current AQI at **${location.currentAQI} (${location.level})** and active thermal inversion warnings:

1. **Commute Protection**: Shift morning departures away from the 7:30–9:00 AM smog peak if possible. If driving, set AC to **Internal Recirculation**. On public transit, wear an **N95/FFP2 mask**.
2. **Indoor Air Sanctuary**: Dedicate one bedroom as a "Clean Air Haven" by sealing under-door gaps with a damp rolled towel and running a HEPA or DIY Corsi-Rosenthal box purifier.
3. **Avoid Secondary Indoor Pollutants**: Strictly avoid incense sticks, dhoop, scented candles, or dry sweeping with brooms (use damp microfiber mopping instead).
4. **Ventilation Timing**: Only air out rooms between 1:00 PM and 3:00 PM when solar warming lifts the ground smog blanket.`;
      evidenceTags.push('Environmental Health Guidelines', 'SmogShield Clinical Database');
      actionPills.push('How to build a DIY air purifier?', 'What is the hourly AQI forecast?');
    }

    return {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: this.cleanOutputText(text),
      evidenceTags,
      actionPills,
    };
  }

  // Live Google Gemini API Integration for deep reasoning
  private async queryGeminiChat(
    question: string,
    location: LocationAQI,
    profile: FamilyProfile,
    history: ChatMessage[]
  ): Promise<ChatMessage | null> {
    const modelsToTry = [
      this.settings.selectedModel,
      'gemini-2.0-flash',
      'gemini-1.5-flash',
    ].filter((m, i, arr) => arr.indexOf(m) === i);

    const systemPrompt = `You are SmogShield AI, an intelligent, focused clean-air and winter smog health assistant.
User City: ${location.city}, ${location.country}
Current AQI: ${location.currentAQI} (${location.level})
PM2.5: ${location.pollutants.pm25} µg/m³, Inversion: ${location.thermalInversionActive ? 'ACTIVE' : 'INACTIVE'}
Household: ${profile.name} (${profile.members.length} members, Home: ${profile.homeType}, Commute: ${profile.commuteMode})

CRITICAL FORMATTING & CONTENT RULES:
1. DIRECT ANSWER: Answer ONLY what the user asks. Do not give generic greetings, off-topic preambles, or unasked summaries. Be precise, practical, and direct.
2. NO ASTERISKS OR HASH MARKS: Do NOT use markdown asterisks (no "**bold**", no "*italic*") and no hash symbols (no "###"). Output pure, clean text. Use clean bullet points with "• " or numbered lists "1. ", "2. ".
3. SCIENTIFIC & ACCURATE: Ground all advice in aerosol physics, CPCB Indian NAQI / WHO guidelines, and Berkeley Earth impact metrics.`;

    const contents = [
      { role: 'user', parts: [{ text: systemPrompt }] },
      ...history.slice(-4).map(h => ({
        role: h.sender === 'user' ? 'user' : 'model',
        parts: [{ text: h.text }],
      })),
      { role: 'user', parts: [{ text: `Answer this specific question directly without asterisks or stars: "${question}"` }] },
    ];

    for (const model of modelsToTry) {
      try {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${this.settings.geminiApiKey}`;
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents,
            generationConfig: {
              temperature: 0.2,
              maxOutputTokens: 900,
            },
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (responseText) {
            return {
              id: `msg-${Date.now()}`,
              sender: 'assistant',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              text: this.cleanOutputText(responseText),
              evidenceTags: [`Google ${model} Live Reasoning`, 'Direct Query Focus'],
              actionPills: [
                'How to build a Corsi-Rosenthal filter?',
                'Which mask works best for PM2.5?',
                'When can I safely open windows today?',
              ],
            };
          }
        }
      } catch (err) {
        console.warn(`Model ${model} request failed:`, err);
      }
    }

    return null;
  }
}

export const aeroAIService = new AeroAIService();
