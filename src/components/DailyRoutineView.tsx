import React, { useState } from 'react';
import {
  Clock,
  Car,
  Home,
  Utensils,
  Dumbbell,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingDown,
  Sparkles,
  Layers,
  ShieldCheck,
  Calendar,
  Moon,
  Share2,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { DailyRoutineItem, FamilyProfile, LocationAQI } from '../types/airQuality';

interface DailyRoutineViewProps {
  location: LocationAQI;
  profile: FamilyProfile;
  routines: DailyRoutineItem[];
  activeSwaps: string[];
  onToggleSwap: (routineId: string) => void;
  onNavigateToHacks: () => void;
}

export const DailyRoutineView: React.FC<DailyRoutineViewProps> = ({
  location,
  profile,
  routines,
  activeSwaps,
  onToggleSwap,
  onNavigateToHacks,
}) => {
  const [forecastDay, setForecastDay] = useState<'today' | 'tomorrow'>('today');
  const [copiedBulletin, setCopiedBulletin] = useState(false);

  const handleToggle = (id: string) => {
    onToggleSwap(id);
    if (!activeSwaps.includes(id)) {
      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#0d9488', '#10b981', '#38bdf8'],
      });
    }
  };

  const handleCopyWhatsAppBulletin = () => {
    const text = `🚨 *SmogShield Daily Clean-Air Alert (${location.city})* 🌫️
📅 *Forecast*: ${forecastDay === 'today' ? 'Today' : 'Tomorrow'}
📊 *Air Quality Level*: ${location.currentAQI} AQI (${location.level})
🌡️ *Thermal Inversion*: ${location.thermalInversionActive ? 'ACTIVE (Ground cold pool trapping smoke)' : 'Moderate dispersion'}

⚠️ *Tonight's Action Protocol*:
1. 🚪 Seal drafty balcony door bottoms with a damp cloth or draft stopper.
2. 👶 Keep toddlers & asthmatic family members strictly indoors from 6:00 AM - 10:30 AM.
3. 🪟 *Safe Ventilation Window*: Only open windows between 12:30 PM - 3:00 PM when solar heating lifts the smog ceiling!
4. 🚗 Set car AC strictly to *Internal Recirculation* during morning commute.

Generated via SmogShield AI: https://github.com/Poojareddy327/SmogShield`;

    navigator.clipboard.writeText(text);
    setCopiedBulletin(true);
    setTimeout(() => setCopiedBulletin(false), 2500);
  };

  const getCategoryIcon = (category: DailyRoutineItem['category']) => {
    switch (category) {
      case 'Commute':
        return <Car className="w-4 h-4 text-cyan-400" />;
      case 'Exercise':
        return <Dumbbell className="w-4 h-4 text-teal-400" />;
      case 'Cooking':
        return <Utensils className="w-4 h-4 text-amber-400" />;
      case 'Home':
        return <Home className="w-4 h-4 text-indigo-400" />;
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  // Simulate tomorrow's atmospheric variation (+8% morning inversion)
  const displayedForecast = location.hourlyForecast.map(item => {
    if (forecastDay === 'tomorrow') {
      const isMorning = item.hour.includes('AM') && (item.hour.startsWith('06') || item.hour.startsWith('09'));
      const adjustedAqi = Math.round(isMorning ? item.aqi * 1.12 : item.aqi * 0.95);
      return {
        ...item,
        aqi: adjustedAqi,
      };
    }
    return item;
  });

  return (
    <div className="space-y-6">
      {/* Tonight's Prep Alert Callout */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-950 border border-amber-500/30 text-slate-200 flex items-start gap-3.5">
        <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
          <Moon className="w-4 h-4" />
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              Tonight's Smog Defense Prep
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 font-semibold lowercase">
                action tonight
              </span>
            </h4>
            <button
              onClick={handleCopyWhatsAppBulletin}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700 flex items-center gap-1 transition"
            >
              {copiedBulletin ? <Check className="w-3 h-3 text-emerald-400" /> : <Share2 className="w-3 h-3" />}
              <span>{copiedBulletin ? 'Copied WhatsApp Bulletin!' : 'Copy WhatsApp Alert'}</span>
            </button>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Surface radiation cooling triggers a dense cold pool between <strong>6:00 AM – 9:30 AM</strong> tomorrow. Place draft stoppers at bedroom door bottoms tonight, keep purifiers on low continuous speed, and prepare school N95 masks now.
          </p>
        </div>
      </div>

      {/* Hourly Inversion Curve & Activity Safe Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1 rounded-md bg-teal-500/20 text-teal-400">
                <Layers className="w-4 h-4" />
              </span>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Winter Inversion Cycle & Daily Safe Windows
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Smog levels swing by 200+ AQI points throughout the day as surface radiation warms and cools.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Today vs Tomorrow Switcher */}
            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              <button
                onClick={() => setForecastDay('today')}
                className={`px-3 py-1 rounded-lg font-semibold transition ${
                  forecastDay === 'today'
                    ? 'bg-teal-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Today
              </button>
              <button
                onClick={() => setForecastDay('tomorrow')}
                className={`px-3 py-1 rounded-lg font-semibold transition flex items-center gap-1 ${
                  forecastDay === 'tomorrow'
                    ? 'bg-teal-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Calendar className="w-3 h-3" />
                Tomorrow (48h)
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs bg-slate-950 p-2 rounded-xl border border-slate-800">
              <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                Window Airing (12 PM – 3 PM)
              </span>
              <span className="text-slate-600">|</span>
              <span className="flex items-center gap-1.5 text-rose-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                Cold Pool Trap (6 AM – 10 AM)
              </span>
            </div>
          </div>
        </div>

        {/* Hourly Timeline Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {displayedForecast.map((hourItem, idx) => {
            const isWindowSafe = hourItem.recommendedActivity === 'Window Airing Safe';
            const isStrictlyIndoors = hourItem.recommendedActivity === 'Strictly Indoors';

            return (
              <div
                key={idx}
                className={`p-3 rounded-xl border text-center transition-all ${
                  isWindowSafe
                    ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                    : isStrictlyIndoors
                    ? 'bg-rose-950/20 border-rose-900/40 text-rose-300'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                <div className="font-mono text-[11px] font-semibold text-slate-400">
                  {hourItem.hour}
                </div>
                <div className="text-lg font-black my-1">
                  {hourItem.aqi}
                  <span className="text-[10px] font-normal opacity-70 ml-0.5">AQI</span>
                </div>
                <div className={`text-[10px] font-semibold px-1.5 py-0.5 rounded leading-tight ${
                  isWindowSafe
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : isStrictlyIndoors
                    ? 'bg-rose-500/20 text-rose-300'
                    : 'bg-slate-800 text-slate-300'
                }`}>
                  {hourItem.recommendedActivity}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Routine Recommendations List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-400" />
              Low-Emission Daily Routines Tailored to Your Household
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Click <strong className="text-teal-400">"Adopt Swap"</strong> to implement clean alternatives and track your prevented exposure.
            </p>
          </div>

          <div className="text-xs text-teal-400 font-semibold bg-teal-950/40 px-3 py-1 rounded-full border border-teal-500/30">
            {activeSwaps.length} of {routines.length} Swaps Active
          </div>
        </div>

        <div className="space-y-4">
          {routines.map((routine) => {
            const isAdopted = activeSwaps.includes(routine.id);

            return (
              <div
                key={routine.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isAdopted
                    ? 'bg-teal-950/20 border-teal-500/40 shadow-lg shadow-teal-950/30'
                    : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Header Bar */}
                <div className="px-5 py-3.5 bg-slate-950/60 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="p-1.5 rounded-lg bg-slate-800 border border-slate-700">
                      {getCategoryIcon(routine.category)}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white text-sm">
                          {routine.activity}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                          {routine.timeWindow}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-rose-400 bg-rose-500/10 px-2.5 py-0.5 rounded-full border border-rose-500/20">
                      Smog Risk: {routine.outdoorSmogRisk}
                    </span>

                    <button
                      onClick={() => handleToggle(routine.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                        isAdopted
                          ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                      }`}
                    >
                      <CheckCircle2 className={`w-3.5 h-3.5 ${isAdopted ? 'text-white' : 'text-slate-400'}`} />
                      <span>{isAdopted ? 'Swap Active' : 'Adopt Swap'}</span>
                    </button>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-4">
                  {/* Before vs After Swap Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Standard High-Emission Habit */}
                    <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1">
                      <span className="text-[11px] font-semibold text-rose-400 uppercase tracking-wide">
                        Standard High-Smog Routine
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {routine.standardHabit}
                      </p>
                    </div>

                    {/* Low Emission Clean Alternative */}
                    <div className="p-3.5 rounded-xl bg-teal-950/30 border border-teal-500/30 space-y-1">
                      <span className="text-[11px] font-semibold text-teal-300 uppercase tracking-wide flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                        Clean Low-Emission Alternative
                      </span>
                      <p className="text-xs text-slate-200 leading-relaxed font-medium">
                        {routine.lowEmissionSwap}
                      </p>
                    </div>
                  </div>

                  {/* Actionable Health Guidance */}
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start gap-2.5 text-xs text-slate-300">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">Why This Matters: </strong>
                      <span>{routine.actionableTip}</span>
                    </div>
                  </div>

                  {/* Impact Stats */}
                  <div className="pt-2 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-4 text-slate-400">
                      <span>
                        PM2.5 Exposure Avoided: <strong className="text-emerald-400">+{routine.exposureAvoidedUg} µg/m³</strong>
                      </span>
                      <span>•</span>
                      <span>
                        CO2 Emissions Prevented: <strong className="text-cyan-400">-{routine.emissionsPreventedKgCO2} kg</strong>
                      </span>
                    </div>

                    <button
                      onClick={onNavigateToHacks}
                      className="text-teal-400 hover:text-teal-300 font-medium flex items-center gap-1 transition"
                    >
                      <span>Explore DIY hacks for this routine</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
