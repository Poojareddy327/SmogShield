import React from 'react';
import {
  TrendingDown,
  ShieldCheck,
  Award,
  DollarSign,
  Heart,
  Sparkles,
  CheckCircle2,
  Share2,
  Download,
  FileText,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { FamilyProfile, LocationAQI } from '../types/airQuality';
import { aeroAIService } from '../services/aeroAIService';
import { DAILY_ROUTINE_PLANS } from '../data/airQualityData';
import { PDFPlanService } from '../services/pdfPlanService';

interface ImpactCalculatorViewProps {
  location: LocationAQI;
  profile: FamilyProfile;
  activeSwaps: string[];
  onToggleSwap: (routineId: string) => void;
}

export const ImpactCalculatorView: React.FC<ImpactCalculatorViewProps> = ({
  location,
  profile,
  activeSwaps,
  onToggleSwap,
}) => {
  const impact = aeroAIService.calculateImpact(activeSwaps, profile, location);

  const handleDownloadPDF = () => {
    PDFPlanService.generateFamilySmogPlan(profile, location, activeSwaps.length);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0d9488', '#06b6d4', '#10b981'],
    });
  };

  const handleShare = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10b981', '#06b6d4', '#3b82f6'],
    });
    const shareText = `Our household just saved our lungs from the equivalent of ${impact.cigaretteEquivalentsAvoided} cigarettes of winter smog today using SmogShield AI! Check your clean air swaps:`;
    if (navigator.share) {
      navigator.share({ title: 'SmogShield AI Clean Air Impact', text: shareText, url: window.location.href }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText);
      alert('Impact summary copied to clipboard!');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Hero Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Cigarettes Avoided Card */}
        <div className="bg-slate-900 border border-rose-900/40 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-rose-400 uppercase tracking-wider">
              <span>Cigarettes Avoided</span>
              <span className="text-lg">🚬</span>
            </div>
            <div className="text-4xl font-black text-rose-300 mt-2">
              {impact.cigaretteEquivalentsAvoided}
              <span className="text-xs font-normal text-slate-400 ml-1">cigs/day</span>
            </div>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Based on the Berkeley Earth formula (~22 µg/m³ PM2.5 in 24h = 1 cigarette).
            </p>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-800 text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
            <Heart className="w-3.5 h-3.5" />
            Lungs shielded from alveolar soot
          </div>
        </div>

        {/* PM2.5 Exposure Avoided */}
        <div className="bg-slate-900 border border-teal-900/40 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-teal-400 uppercase tracking-wider">
              <span>PM2.5 Blocked</span>
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="text-4xl font-black text-teal-300 mt-2">
              {impact.dailyPm25AvoidedUg}
              <span className="text-xs font-normal text-slate-400 ml-1">µg/m³</span>
            </div>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Cumulative toxic particulate burden prevented across your household.
            </p>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-800 text-[11px] text-teal-400 font-semibold">
            {profile.members.length} Family Members Protected
          </div>
        </div>

        {/* CO2 Emissions Prevented */}
        <div className="bg-slate-900 border border-cyan-900/40 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-cyan-400 uppercase tracking-wider">
              <span>CO2 Cut</span>
              <TrendingDown className="w-4 h-4" />
            </div>
            <div className="text-4xl font-black text-cyan-300 mt-2">
              {impact.co2SavedKg}
              <span className="text-xs font-normal text-slate-400 ml-1">kg/day</span>
            </div>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Greenhouse gas avoided through public transit, anti-idling, and clean cooking.
            </p>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-800 text-[11px] text-cyan-400 font-semibold">
            ~{Math.round(impact.co2SavedKg * 30)} kg CO2 per month
          </div>
        </div>

        {/* Monthly Cost Saved */}
        <div className="bg-slate-900 border border-emerald-900/40 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              <span>Monthly Savings</span>
              <DollarSign className="w-4 h-4" />
            </div>
            <div className="text-4xl font-black text-emerald-300 mt-2">
              ${impact.monthlyCostSavedUSD}
              <span className="text-xs font-normal text-slate-400 ml-1">/ mo</span>
            </div>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Combined fuel conservation and averted outpatient nebulization/medication costs.
            </p>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-800 text-[11px] text-emerald-400 font-semibold">
            Clean air saves household budgets
          </div>
        </div>
      </div>

      {/* Interactive Habit Toggles Grid */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-400" />
              Toggle Your Active Clean Air & Emission Swaps
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Select the habits your family practices to see your personalized cumulative impact update in real time.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-auto">
            <button
              onClick={handleDownloadPDF}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-teal-300 border border-teal-500/30 text-xs font-semibold transition shadow-sm"
              title="Download Printable 1-Page Smog Action Plan"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Action Plan (PDF)</span>
            </button>

            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold transition shadow-md shadow-teal-600/30"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Impact</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
          {DAILY_ROUTINE_PLANS.map((item) => {
            const isChecked = activeSwaps.includes(item.id);

            return (
              <div
                key={item.id}
                onClick={() => onToggleSwap(item.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                  isChecked
                    ? 'bg-teal-950/30 border-teal-500 text-white shadow-sm shadow-teal-950/40'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      {item.category}
                    </span>
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                      isChecked ? 'bg-teal-600 border-teal-500 text-white' : 'border-slate-700 bg-slate-900'
                    }`}>
                      {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                  </div>

                  <h4 className="font-semibold text-sm tracking-tight">{item.activity}</h4>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                    {item.lowEmissionSwap}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-teal-400 font-medium">
                  <span>+{item.exposureAvoidedUg} µg/m³ avoided</span>
                  <span>-{item.emissionsPreventedKgCO2} kg CO2</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Comparative Clean Haven Breakdown */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-white tracking-tight mb-4 flex items-center gap-2">
          <Award className="w-4 h-4 text-teal-400" />
          The Science Behind Your Protection
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/40 space-y-2">
            <span className="text-xs font-bold text-rose-300 uppercase tracking-wide">
              Standard Unprotected Household
            </span>
            <ul className="text-xs text-slate-300 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li>Windows left unsealed allow 70% of outdoor PM2.5 to infiltrate.</li>
              <li>Gas stove cooking and dry sweeping add another 200–400 µg/m³ of indoor aerosols.</li>
              <li>Family breathes unfiltered cold pool air containing sulfur dioxide and polycyclic hydrocarbons.</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30 space-y-2">
            <span className="text-xs font-bold text-teal-300 uppercase tracking-wide">
              AeroGuard Protected Household
            </span>
            <ul className="text-xs text-teal-100 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li>DIY Corsi-Rosenthal filtration keeps indoor PM2.5 strictly under 25 µg/m³.</li>
              <li>Airing out strictly during the 1 PM solar dispersion window flushes CO2 without smog influx.</li>
              <li>Induction cooking and damp mopping eliminate the two largest sources of indoor soot.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
