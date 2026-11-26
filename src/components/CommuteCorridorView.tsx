import React, { useState } from 'react';
import {
  GitCompare,
  Home,
  Briefcase,
  ArrowRight,
  ShieldAlert,
  Car,
  Train,
  Bike,
  Sparkles,
  Copy,
  Check,
} from 'lucide-react';
import { LocationAQI } from '../types/airQuality';
import { IndianNAQIService, AQIStandard } from '../services/naqiService';

interface CommuteCorridorProps {
  locations: LocationAQI[];
  currentLocation: LocationAQI;
  aqiStandard: AQIStandard;
}

export const CommuteCorridorView: React.FC<CommuteCorridorProps> = ({
  locations,
  currentLocation,
  aqiStandard,
}) => {
  const [homeLocId, setHomeLocId] = useState(currentLocation.id);
  const defaultWorkId = locations.find(l => l.id !== currentLocation.id)?.id || locations[1]?.id || locations[0].id;
  const [workLocId, setWorkLocId] = useState(defaultWorkId);
  const [selectedTransit, setSelectedTransit] = useState<'Metro' | 'Car_AC_Recirc' | 'Bike_N95'>('Metro');
  const [copied, setCopied] = useState(false);

  const homeLocation = locations.find(l => l.id === homeLocId) || currentLocation;
  const workLocation = locations.find(l => l.id === workLocId) || locations[1] || currentLocation;

  // Compute AQI and PM2.5 for both zones
  const homeVal = aqiStandard === 'CPCB_INDIA' 
    ? IndianNAQIService.calculateIndianNAQI(homeLocation.pollutants.pm25).naqi 
    : homeLocation.currentAQI;

  const workVal = aqiStandard === 'CPCB_INDIA' 
    ? IndianNAQIService.calculateIndianNAQI(workLocation.pollutants.pm25).naqi 
    : workLocation.currentAQI;

  const delta = workVal - homeVal;
  const isWorkHigher = delta > 0;

  // Transit exposure mitigation calculations
  const transitRecommendations = {
    Metro: {
      exposureCut: 75,
      notes: 'Underground transit stations & air-conditioned coaches filter up to 75% of particulate matter vs road-level traffic.',
      icon: Train,
    },
    Car_AC_Recirc: {
      exposureCut: 80,
      notes: 'Ensure cabin AC is set to strictly "Internal Recirculation". Never draw outside air during morning peak hours.',
      icon: Car,
    },
    Bike_N95: {
      exposureCut: 95,
      notes: 'Strictly require NIOSH N95 / FFP2 mask with airtight nasal clip. Zero open-face helmets.',
      icon: Bike,
    },
  };

  const currentTransitData = transitRecommendations[selectedTransit];

  const handleCopyCommutePlan = () => {
    const text = `🚆 SmogShield Commute Corridor Plan:
📍 Home (${homeLocation.city}): ${homeVal} ${aqiStandard === 'CPCB_INDIA' ? 'CPCB NAQI' : 'AQI'}
🏢 Destination (${workLocation.city}): ${workVal} ${aqiStandard === 'CPCB_INDIA' ? 'CPCB NAQI' : 'AQI'}
⚠️ Inversion Delta: Destination is ${Math.abs(delta)} points ${isWorkHigher ? 'MORE polluted' : 'CLEANER'}
🛡️ Recommended Transit: ${selectedTransit === 'Metro' ? 'Subway / Metro' : selectedTransit === 'Car_AC_Recirc' ? 'Car (Cabin Recirculation ON)' : 'Two-Wheeler (N95 Mask Required)'}
📉 Exposure Avoided: ~${currentTransitData.exposureCut}% particulate intake avoided!
Created via SmogShield AI: https://github.com/Poojareddy327/SmogShield`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 text-slate-200 space-y-2">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
              <GitCompare className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Commute Smog Corridor Comparison
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20 font-semibold">
                  Dual-Zone Telemetry
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Compare ground-level particulate exposure between your home sanctuary and office or school district before stepping out.
              </p>
            </div>
          </div>
          <button
            onClick={handleCopyCommutePlan}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-teal-300 text-xs font-semibold border border-slate-700 flex items-center gap-1.5 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Corridor Plan' : 'Copy Commute Advisory'}</span>
          </button>
        </div>
      </div>

      {/* Dual Selector & Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Origin / Home */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-teal-400 flex items-center gap-1.5">
              <Home className="w-3.5 h-3.5" />
              Origin / Home Sanctuary
            </span>
            <select
              value={homeLocId}
              onChange={(e) => setHomeLocId(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-teal-500"
            >
              {locations.map(loc => (
                <option key={loc.id} value={loc.id}>
                  {loc.city} ({loc.country})
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-slate-400">Current Smog Level</p>
              <p className="text-2xl font-black text-white">{homeVal}</p>
              <p className="text-[10px] text-slate-400">{aqiStandard === 'CPCB_INDIA' ? 'CPCB NAQI' : 'US EPA AQI'}</p>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-slate-400">PM2.5 Concentration</p>
              <p className="text-sm font-bold text-teal-300">{homeLocation.pollutants.pm25} µg/m³</p>
              <span className={`inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${
                homeVal > 250 ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              }`}>
                {homeLocation.level}
              </span>
            </div>
          </div>
        </div>

        {/* Destination / Work / School */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              Destination / Office / School
            </span>
            <select
              value={workLocId}
              onChange={(e) => setWorkLocId(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            >
              {locations.map(loc => (
                <option key={loc.id} value={loc.id}>
                  {loc.city} ({loc.country})
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-slate-400">Destination Smog Level</p>
              <p className="text-2xl font-black text-white">{workVal}</p>
              <p className="text-[10px] text-slate-400">{aqiStandard === 'CPCB_INDIA' ? 'CPCB NAQI' : 'US EPA AQI'}</p>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-slate-400">PM2.5 Concentration</p>
              <p className="text-sm font-bold text-amber-300">{workLocation.pollutants.pm25} µg/m³</p>
              <span className={`inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${
                workVal > 250 ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
              }`}>
                {workLocation.level}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Corridor Inversion Delta Analysis */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-teal-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Commute Route Exposure Delta
          </h3>
        </div>

        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-300">
              {homeLocation.city}
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-xs text-slate-300">
              {workLocation.city}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Differential:</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              Math.abs(delta) < 15 
                ? 'bg-slate-800 text-slate-300' 
                : isWorkHigher 
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' 
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
            }`}>
              {delta > 0 ? `+${delta} pts higher at destination` : delta < 0 ? `${delta} pts cleaner at destination` : 'Identical smog levels'}
            </span>
          </div>
        </div>

        {/* Transit Mode Shield Selector */}
        <div className="space-y-2 pt-2">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            Choose Your Travel Mode for Exposure Optimization:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              onClick={() => setSelectedTransit('Metro')}
              className={`p-3 rounded-xl border text-left transition flex items-center gap-2.5 ${
                selectedTransit === 'Metro'
                  ? 'bg-teal-500/10 border-teal-500/50 text-white'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Train className="w-4 h-4 text-teal-400 shrink-0" />
              <div>
                <p className="text-xs font-bold">Subway / Metro</p>
                <p className="text-[10px] text-teal-400 font-semibold">-75% Exposure</p>
              </div>
            </button>

            <button
              onClick={() => setSelectedTransit('Car_AC_Recirc')}
              className={`p-3 rounded-xl border text-left transition flex items-center gap-2.5 ${
                selectedTransit === 'Car_AC_Recirc'
                  ? 'bg-teal-500/10 border-teal-500/50 text-white'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Car className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <p className="text-xs font-bold">Car (Cabin Recirc)</p>
                <p className="text-[10px] text-emerald-400 font-semibold">-80% Exposure</p>
              </div>
            </button>

            <button
              onClick={() => setSelectedTransit('Bike_N95')}
              className={`p-3 rounded-xl border text-left transition flex items-center gap-2.5 ${
                selectedTransit === 'Bike_N95'
                  ? 'bg-teal-500/10 border-teal-500/50 text-white'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Bike className="w-4 h-4 text-amber-400 shrink-0" />
              <div>
                <p className="text-xs font-bold">2-Wheeler (N95 Mask)</p>
                <p className="text-[10px] text-amber-400 font-semibold">-95% Filtered</p>
              </div>
            </button>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed">
            <span className="font-semibold text-teal-300">Clean Corridor Advisory: </span>
            {currentTransitData.notes}
          </div>
        </div>
      </div>
    </div>
  );
};
