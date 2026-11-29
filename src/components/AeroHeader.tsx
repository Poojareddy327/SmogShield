import React, { useState } from 'react';
import {
  Wind,
  Shield,
  MapPin,
  Users,
  Settings,
  Sparkles,
  Navigation,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { FamilyProfile, LocationAQI } from '../types/airQuality';
import { GeoAQIService } from '../services/geoAQIService';

interface AeroHeaderProps {
  locations: LocationAQI[];
  currentLocation: LocationAQI;
  onSelectLocation: (loc: LocationAQI) => void;
  onAddLiveLocation: (loc: LocationAQI) => void;
  profiles: FamilyProfile[];
  currentProfile: FamilyProfile;
  onSelectProfile: (prof: FamilyProfile) => void;
  onOpenProfileModal: () => void;
  onOpenSettings: () => void;
  hasGeminiKey: boolean;
}

export const AeroHeader: React.FC<AeroHeaderProps> = ({
  locations,
  currentLocation,
  onSelectLocation,
  onAddLiveLocation,
  profiles,
  currentProfile,
  onOpenProfileModal,
  onOpenSettings,
  hasGeminiKey,
}) => {
  const [isLocating, setIsLocating] = useState(false);
  const [locatingError, setLocatingError] = useState<string | null>(null);

  const isSevere = currentLocation.currentAQI >= 300;
  const isUnhealthy = currentLocation.currentAQI >= 150 && currentLocation.currentAQI < 300;

  const handleDetectLiveLocation = async () => {
    setIsLocating(true);
    setLocatingError(null);

    try {
      const coords = await GeoAQIService.getCurrentCoordinates();
      const liveLoc = await GeoAQIService.fetchLiveAQI(coords.lat, coords.lon);

      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.1, x: 0.5 },
        colors: ['#0d9488', '#06b6d4', '#10b981'],
      });

      onAddLiveLocation(liveLoc);
      onSelectLocation(liveLoc);
    } catch (err: unknown) {
      console.warn('Geolocation error:', err);
      const msg = err instanceof Error ? err.message : 'Location unavailable';
      setLocatingError(msg);
      setTimeout(() => setLocatingError(null), 4000);
    } finally {
      setIsLocating(false);
    }
  };

  return (
    <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-teal-500/20 shrink-0">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-white tracking-tight">SmogShield</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold tracking-wide uppercase bg-teal-500/20 text-teal-300 border border-teal-500/30">
                AI Copilot
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Winter Smog & Clean Air Intelligence for Families
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Live GPS Detection Button */}
          <button
            onClick={handleDetectLiveLocation}
            disabled={isLocating}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold border transition ${
              isLocating
                ? 'bg-cyan-950/40 border-cyan-500 text-cyan-300'
                : 'bg-teal-950/30 hover:bg-teal-900/40 border-teal-500/40 text-teal-300 shadow-sm shadow-teal-950/20'
            }`}
            title="Detect real-time live air quality at your current location using GPS"
          >
            {isLocating ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                <span className="hidden sm:inline">Locating...</span>
              </>
            ) : (
              <>
                <Navigation className="w-3.5 h-3.5 text-teal-400" />
                <span className="hidden sm:inline">Live GPS Location</span>
              </>
            )}
          </button>

          {/* Location Dropdown */}
          <div className="relative">
            <select
              value={currentLocation.id}
              onChange={(e) => {
                const found = locations.find(l => l.id === e.target.value);
                if (found) onSelectLocation(found);
              }}
              className="bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-200 text-xs sm:text-sm rounded-xl pl-8 pr-7 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 transition appearance-none cursor-pointer max-w-[150px] sm:max-w-[230px] truncate font-medium"
            >
              {locations.map((loc) => (
                <option key={loc.id} value={loc.id} className="bg-slate-800 text-white">
                  {loc.city} ({loc.currentAQI} AQI)
                </option>
              ))}
            </select>
            <MapPin className="w-3.5 h-3.5 text-teal-400 pointer-events-none absolute left-2.5 top-3" />
          </div>

          {/* Live AQI Badge */}
          <div
            className={`hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold ${
              isSevere
                ? 'bg-purple-950/40 border-purple-800 text-purple-300'
                : isUnhealthy
                ? 'bg-rose-950/40 border-rose-800 text-rose-300'
                : 'bg-amber-950/40 border-amber-800 text-amber-300'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-current animate-pulse"></span>
            <span>{currentLocation.currentAQI} AQI</span>
            <span className="text-[10px] opacity-75">({currentLocation.level})</span>
          </div>

          {/* Family Profile Button */}
          <button
            onClick={onOpenProfileModal}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-medium rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
            title="Family & Household Profile"
          >
            <Users className="w-3.5 h-3.5 text-teal-400" />
            <span className="hidden xl:inline">{currentProfile.name.split(' ')[0]} Household</span>
          </button>

          {/* Settings */}
          <button
            onClick={onOpenSettings}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-300 transition text-xs"
            title="SmogShield AI Settings & Gemini API Key"
          >
            {hasGeminiKey ? (
              <span className="flex items-center gap-1 text-emerald-400 font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Gemini Live</span>
              </span>
            ) : (
              <span className="flex items-center gap-1 text-teal-300 font-medium">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
                <span className="hidden md:inline">Eco-Engine</span>
              </span>
            )}
            <Settings className="w-3.5 h-3.5 text-slate-400 ml-1" />
          </button>
        </div>
      </div>

      {locatingError && (
        <div className="bg-rose-950/90 text-rose-200 text-xs px-4 py-1.5 text-center border-t border-rose-800">
          ⚠️ {locatingError}
        </div>
      )}
    </header>
  );
};
