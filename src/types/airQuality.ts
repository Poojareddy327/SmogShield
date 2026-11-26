export type AQILevel =
  | 'Good'
  | 'Moderate'
  | 'Unhealthy for Sensitive'
  | 'Unhealthy'
  | 'Very Unhealthy'
  | 'Severe / Hazardous';

export interface PollutantBreakdown {
  pm25: number; // in µg/m³
  pm10: number; // in µg/m³
  no2: number;  // in ppb
  co: number;   // in ppm
  ozone: number;// in ppb
}

export interface HourlyForecast {
  hour: string;
  aqi: number;
  pm25: number;
  inversionRisk: 'Low' | 'Moderate' | 'High' | 'Severe';
  recommendedActivity: 'Strictly Indoors' | 'Essential Only with N95' | 'Safe for Commute' | 'Window Airing Safe';
}

export interface LocationAQI {
  id: string;
  city: string;
  country: string;
  currentAQI: number;
  level: AQILevel;
  primaryPollutant: string;
  pollutants: PollutantBreakdown;
  temperatureC: number;
  humidityPercent: number;
  thermalInversionActive: boolean;
  inversionWarningText?: string;
  hourlyForecast: HourlyForecast[];
  dominantSources: string[];
}

export interface FamilyMember {
  id: string;
  role: 'Infant / Toddler' | 'Child (5-12)' | 'Adult' | 'Elderly (65+)' | 'Asthmatic / Respiratory Vulnerable';
  hasRespiratoryCondition: boolean;
}

export interface FamilyProfile {
  id: string;
  name: string;
  homeType: 'Apartment' | 'Independent House' | 'Old/Leaky Building';
  heatingType: 'Electric Heat Pump' | 'Gas Heater' | 'Biomass / Fireplace' | 'Radiators';
  commuteMode: 'Private Car (Gas/Diesel)' | 'Electric Vehicle (EV)' | 'Metro / Subway' | 'Two-Wheeler / Walking';
  members: FamilyMember[];
  budgetTier: 'Frugal / DIY' | 'Moderate' | 'Comprehensive';
}

export interface DailyRoutineItem {
  id: string;
  timeWindow: string; // e.g. "06:30 - 08:30 AM"
  activity: string;
  standardHabit: string;
  lowEmissionSwap: string;
  outdoorSmogRisk: 'Extreme' | 'High' | 'Moderate' | 'Low';
  exposureAvoidedUg: number;
  emissionsPreventedKgCO2: number;
  actionableTip: string;
  category: 'Commute' | 'Home' | 'School' | 'Exercise' | 'Cooking';
}

export interface IndoorAirHack {
  id: string;
  title: string;
  subtitle: string;
  category: 'DIY Purification' | 'Ventilation Timing' | 'Source Control' | 'Thermal Comfort';
  difficulty: 'Zero Effort' | 'Easy (10 mins)' | 'Weekend DIY Build';
  costTier: 'Free ($0)' | 'Low ($10 - $30)' | 'Medium ($40 - $70)';
  measuredEfficacy: string; // e.g. "Reduces PM2.5 by 82% within 30 minutes"
  whyItWorks: string;
  stepByStep: string[];
  materialsNeeded?: string[];
  proTips: string[];
}

export interface CommunityAlert {
  id: string;
  type: 'Waste Burning' | 'Construction Dust' | 'Clean Air Refuge / Shelter' | 'Vehicle Idling Zone';
  neighborhood: string;
  timeReported: string;
  description: string;
  verifiedCount: number;
  upvotedByCommunity: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  evidenceTags?: string[];
  actionPills?: string[];
}

export interface ImpactSavings {
  dailyPm25AvoidedUg: number;
  cigaretteEquivalentsAvoided: number; // 22 ug/m3 PM2.5/day ≈ 1 cigarette
  co2SavedKg: number;
  cleanAirHoursCreated: number;
  monthlyCostSavedUSD: number;
}
