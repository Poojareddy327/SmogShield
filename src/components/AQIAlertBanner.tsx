import React from 'react';
import {
  AlertOctagon,
  Flame,
  ShieldAlert,
  Wind,
  Layers,
  Cigarette,
} from 'lucide-react';
import { LocationAQI } from '../types/airQuality';

interface AQIAlertBannerProps {
  location: LocationAQI;
}

export const AQIAlertBanner: React.FC<AQIAlertBannerProps> = ({ location }) => {
  const isSevere = location.currentAQI >= 300;
  // Berkeley Earth formula: ~22 µg/m³ of PM2.5 in 24 hrs ≈ 1 cigarette
  const cigaretteEq = (location.pollutants.pm25 / 22).toFixed(1);

  return (
    <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-b border-slate-800 px-4 py-3 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Main Alert Message */}
        <div className="flex items-start gap-3">
          <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
            isSevere ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
          }`}>
            <AlertOctagon className="w-4 h-4 animate-bounce" />
          </div>

          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-white text-sm tracking-tight">
                {location.city} Winter Smog Advisory: {location.level} ({location.currentAQI} AQI)
              </span>
              {location.thermalInversionActive && (
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 flex items-center gap-1">
                  <Layers className="w-3 h-3" />
                  Thermal Inversion Active
                </span>
              )}
            </div>
            <p className="text-slate-300 text-xs leading-relaxed max-w-4xl">
              {location.inversionWarningText || 'Ground-level pollutant trapping active. Protect vulnerable family members.'}
            </p>
          </div>
        </div>

        {/* Quick Exposure Metric */}
        <div className="flex items-center gap-3 shrink-0 bg-slate-900/90 border border-slate-800 p-2 rounded-xl">
          <div className="flex items-center gap-2 text-rose-400 font-semibold px-2">
            <span className="text-sm">🚬</span>
            <span>Outdoor air ≈ {cigaretteEq} cigs/day</span>
          </div>
          <div className="h-4 w-px bg-slate-800"></div>
          <div className="text-[11px] text-slate-400">
            PM2.5: <strong className="text-white">{location.pollutants.pm25} µg/m³</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
