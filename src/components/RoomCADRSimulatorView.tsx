import React, { useState } from 'react';
import {
  Sliders,
  Wind,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Info,
  Clock,
  Home,
} from 'lucide-react';
import { AirSimulatorService, RoomSimulationInput } from '../services/airSimulatorService';
import { LocationAQI } from '../types/airQuality';

interface RoomCADRSimulatorViewProps {
  location: LocationAQI;
}

export const RoomCADRSimulatorView: React.FC<RoomCADRSimulatorViewProps> = ({ location }) => {
  const [length, setLength] = useState<number>(14);
  const [width, setWidth] = useState<number>(12);
  const [height, setHeight] = useState<number>(9);
  const [purifierType, setPurifierType] = useState<RoomSimulationInput['purifierType']>('corsi-rosenthal');
  const [draftLevel, setDraftLevel] = useState<RoomSimulationInput['windowDraftLevel']>('tightly-sealed');

  const simulation = AirSimulatorService.simulateRoom({
    roomLengthFeet: length,
    roomWidthFeet: width,
    ceilingHeightFeet: height,
    outdoorAQI: location.currentAQI,
    outdoorPM25: location.pollutants.pm25,
    purifierType,
    windowDraftLevel: draftLevel,
  });

  return (
    <div className="space-y-6">
      {/* Hero Card */}
      <div className="bg-gradient-to-r from-teal-950/40 via-slate-900 to-slate-900 border border-teal-900/40 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="p-1 rounded-md bg-teal-500/20 text-teal-400">
              <Wind className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">
              Aerosol Physics & CADR Modeler
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Clean Air Room Simulator & Decay Curve
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Model how fast your room clears toxic winter smog. Test commercial purifiers vs. the $45 DIY Corsi-Rosenthal Box against current outdoor PM2.5 levels in {location.city}.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-teal-300 shrink-0">
          <span>Outdoor PM2.5:</span>
          <strong className="text-rose-400">{location.pollutants.pm25} µg/m³</strong>
        </div>
      </div>

      {/* Main Grid: Controls vs Results */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sliders & Controls */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-teal-400" />
            Room Dimensions & Setup
          </h3>

          {/* Room Length */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Room Length</span>
              <span className="font-mono text-teal-300 font-bold">{length} ft</span>
            </div>
            <input
              type="range"
              min={8}
              max={30}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-teal-500 cursor-pointer"
            />
          </div>

          {/* Room Width */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Room Width</span>
              <span className="font-mono text-teal-300 font-bold">{width} ft</span>
            </div>
            <input
              type="range"
              min={8}
              max={25}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="w-full accent-teal-500 cursor-pointer"
            />
          </div>

          {/* Ceiling Height */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Ceiling Height</span>
              <span className="font-mono text-teal-300 font-bold">{height} ft</span>
            </div>
            <input
              type="range"
              min={8}
              max={14}
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full accent-teal-500 cursor-pointer"
            />
          </div>

          {/* Purifier Selection */}
          <div className="space-y-1.5 pt-2">
            <label className="text-xs font-semibold text-slate-300">Air Purifier Choice</label>
            <select
              value={purifierType}
              onChange={(e) => setPurifierType(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
            >
              <option value="corsi-rosenthal">★ Corsi-Rosenthal Box (~520 CFM) [Recommended]</option>
              <option value="dual-corsi">Dual Corsi-Rosenthal Units (~1040 CFM)</option>
              <option value="commercial-hepa-large">Commercial HEPA Tower (~280 CFM)</option>
              <option value="commercial-hepa-small">Small Desktop HEPA (~140 CFM)</option>
              <option value="single-merv13">Single MERV-13 Fan Hack (~180 CFM)</option>
              <option value="none">No Purifier (Natural Leakage Only)</option>
            </select>
          </div>

          {/* Draft Level */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Window & Door Draft Sealing</label>
            <select
              value={draftLevel}
              onChange={(e) => setDraftLevel(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
            >
              <option value="tightly-sealed">Tightly Sealed (Weatherstripping + Draft Towel)</option>
              <option value="minor-leaks">Standard Window (Minor Draft Leaks)</option>
              <option value="window-cracked">Window Cracked Open (High Infiltration)</option>
            </select>
          </div>

          <div className="pt-2 text-[11px] text-slate-500 border-t border-slate-800">
            Room Volume: <strong className="text-slate-300">{simulation.roomVolumeCuFt.toLocaleString()} cu ft</strong> ({simulation.roomAreaSqFt} sq ft)
          </div>
        </div>

        {/* Real-Time Results & Decay Curve */}
        <div className="lg:col-span-2 space-y-5">
          {/* Top Result Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Air Changes / Hr</div>
              <div className="text-3xl font-black text-teal-400 mt-1">{simulation.airChangesPerHour}</div>
              <div className="text-[10px] text-teal-300/80 mt-0.5">{simulation.achRating}</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Indoor PM2.5 Level</div>
              <div className="text-3xl font-black text-emerald-400 mt-1">{simulation.steadyStateIndoorPM25}</div>
              <div className="text-[10px] text-emerald-300/80 mt-0.5">{simulation.percentReduction}% Reduction</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Time to Safe Air</div>
              <div className="text-3xl font-black text-cyan-400 mt-1">
                {simulation.minutesToSafeLevel > 0 ? `${simulation.minutesToSafeLevel}m` : 'N/A'}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">Under 25 µg/m³ Target</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center flex flex-col justify-center">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Toddler / Asthmatic</div>
              <div className={`text-base font-bold mt-1 ${simulation.isSafeForSleeping ? 'text-emerald-400' : 'text-rose-400'}`}>
                {simulation.isSafeForSleeping ? '✓ Safe Haven' : '⚠ Hazardous'}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                {simulation.isSafeForSleeping ? 'Safe for night rest' : 'Need more CADR'}
              </div>
            </div>
          </div>

          {/* 60-Minute Particulate Decay Visualizer */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-sm">60-Minute PM2.5 Room Clearance Curve</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Simulating particulate scrub rate starting from outdoor concentration ({location.pollutants.pm25} µg/m³).
                </p>
              </div>

              <div className="text-xs text-emerald-400 bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-500/30 font-medium">
                Target: &lt; 25 µg/m³
              </div>
            </div>

            {/* Decay Bars */}
            <div className="space-y-2 pt-2">
              {simulation.clearanceCurve.map((point) => {
                const maxVal = location.pollutants.pm25 || 100;
                const widthPercent = Math.min(100, Math.max(5, (point.pm25 / maxVal) * 100));
                const isUnderSafe = point.pm25 <= 25;

                return (
                  <div key={point.minute} className="flex items-center gap-3 text-xs">
                    <span className="w-16 font-mono text-slate-400 text-[11px] shrink-0">
                      {point.minute === 0 ? 'Start (0m)' : `${point.minute} mins`}
                    </span>

                    <div className="flex-1 bg-slate-950 rounded-full h-3 overflow-hidden border border-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isUnderSafe
                            ? 'bg-gradient-to-r from-teal-500 to-emerald-400'
                            : 'bg-gradient-to-r from-rose-500 to-amber-500'
                        }`}
                        style={{ width: `${widthPercent}%` }}
                      />
                    </div>

                    <span className={`w-16 font-mono text-right font-semibold text-[11px] shrink-0 ${
                      isUnderSafe ? 'text-emerald-400' : 'text-slate-300'
                    }`}>
                      {point.pm25} µg/m³
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-teal-300">
                <Zap className="w-3.5 h-3.5 text-teal-400" />
                Clean Air Delivery Rate (CADR): <strong>{simulation.cadrCfm} CFM</strong>
              </span>
              <span>
                Standard: <strong>WHO guideline is &lt; 15 µg/m³ 24h average</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
