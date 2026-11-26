import React from 'react';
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

  return (
    <div className="space-y-6">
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

          <div className="flex items-center gap-2 text-xs bg-slate-950 p-2 rounded-xl border border-slate-800">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              Window Airing Window (12 PM – 3 PM)
            </span>
            <span className="text-slate-600">|</span>
            <span className="flex items-center gap-1.5 text-rose-400 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              Hazardous Cold Pool (6 AM – 10 AM)
            </span>
          </div>
        </div>

        {/* Hourly Timeline Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {location.hourlyForecast.map((hourItem, idx) => {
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
