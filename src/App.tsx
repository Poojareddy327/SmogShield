import React, { useState, useMemo, useCallback } from 'react';
import {
  Clock,
  Wrench,
  TrendingDown,
  Users,
  MessageSquare,
  Sliders,
  GitCompare,
  ShieldAlert,
} from 'lucide-react';
import { LOCATIONS, SAMPLE_PROFILES } from './data/airQualityData';
import { FamilyProfile, LocationAQI } from './types/airQuality';
import { aeroAIService } from './services/aeroAIService';
import { AQIStandard } from './services/naqiService';
import { AeroHeader } from './components/AeroHeader';
import { AQIAlertBanner } from './components/AQIAlertBanner';
import { DailyRoutineView } from './components/DailyRoutineView';
import { IndoorHacksView } from './components/IndoorHacksView';
import { ImpactCalculatorView } from './components/ImpactCalculatorView';
import { RoomCADRSimulatorView } from './components/RoomCADRSimulatorView';
import { CommuteCorridorView } from './components/CommuteCorridorView';
import { CommunityShieldView } from './components/CommunityShieldView';
import { AskSmogAssistant } from './components/AskSmogAssistant';
import { FamilyProfileModal } from './components/FamilyProfileModal';
import { AeroSettingsModal } from './components/AeroSettingsModal';

type ActiveTab = 'routine' | 'hacks' | 'simulator' | 'commute' | 'impact' | 'community' | 'assistant';

export const App: React.FC = () => {
  const [locations, setLocations] = useState<LocationAQI[]>(LOCATIONS);
  const [currentLocation, setCurrentLocation] = useState<LocationAQI>(LOCATIONS[0]);
  const [profiles, setProfiles] = useState<FamilyProfile[]>(SAMPLE_PROFILES);
  const [currentProfile, setCurrentProfile] = useState<FamilyProfile>(SAMPLE_PROFILES[0]);
  const [activeTab, setActiveTab] = useState<ActiveTab>('routine');
  const [aqiStandard, setAqiStandard] = useState<AQIStandard>('CPCB_INDIA');

  // Active adopted routine swaps
  const [activeSwaps, setActiveSwaps] = useState<string[]>([
    'routine-morning-commute',
    'routine-night-sleep',
    'routine-midday-ventilation',
  ]);

  // Modals state
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  const hasGeminiKey = aeroAIService.hasActiveGeminiKey();

  // High-performance memoization: prevent recalculations on tab clicks
  const routines = useMemo(
    () => aeroAIService.generatePersonalizedRoutines(currentProfile, currentLocation),
    [currentProfile, currentLocation]
  );

  const impact = useMemo(
    () => aeroAIService.calculateImpact(activeSwaps, currentProfile, currentLocation),
    [activeSwaps, currentProfile, currentLocation]
  );

  const handleToggleSwap = useCallback((routineId: string) => {
    setActiveSwaps(prev =>
      prev.includes(routineId)
        ? prev.filter(id => id !== routineId)
        : [...prev, routineId]
    );
  }, []);

  const handleAddLiveLocation = useCallback((newLoc: LocationAQI) => {
    setLocations(prev => {
      const filtered = prev.filter(l => !l.id.startsWith('live-loc-'));
      return [newLoc, ...filtered];
    });
    setCurrentLocation(newLoc);
  }, []);

  const handleSaveCustomProfile = useCallback((updatedProfile: FamilyProfile) => {
    setCurrentProfile(updatedProfile);
    setProfiles(prev =>
      prev.map(p => (p.id === updatedProfile.id ? updatedProfile : p))
    );
  }, []);

  const tabs = useMemo(() => [
    {
      id: 'routine' as ActiveTab,
      label: 'Daily Routines',
      icon: Clock,
      badge: `${activeSwaps.length} Swaps Active`,
      badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/30',
    },
    {
      id: 'commute' as ActiveTab,
      label: 'Commute Corridor',
      icon: GitCompare,
      badge: 'Dual-Zone Air',
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    },
    {
      id: 'hacks' as ActiveTab,
      label: 'Indoor Air Hacks',
      icon: Wrench,
      badge: 'Corsi-Rosenthal',
      badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    },
    {
      id: 'simulator' as ActiveTab,
      label: 'CADR Purifier',
      icon: Sliders,
      badge: 'Physics Model',
      badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
    },
    {
      id: 'impact' as ActiveTab,
      label: 'My Impact & PDF',
      icon: TrendingDown,
      badge: `${impact.cigaretteEquivalentsAvoided} Cigs Spared`,
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    },
    {
      id: 'community' as ActiveTab,
      label: 'Community Shield',
      icon: Users,
    },
    {
      id: 'assistant' as ActiveTab,
      label: 'Ask AI Copilot',
      icon: MessageSquare,
      badge: hasGeminiKey ? 'Gemini 2.0 Live' : 'Offline Eco-Engine',
      badgeColor: hasGeminiKey
        ? 'text-teal-300 bg-teal-500/20 border-teal-400/40'
        : 'text-slate-400 bg-slate-800 border-slate-700',
    },
  ], [activeSwaps.length, impact.cigaretteEquivalentsAvoided, hasGeminiKey]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-teal-600 selection:text-white">
      {/* 1. Header with Fast Location & Profile Pickers */}
      <AeroHeader
        locations={locations}
        currentLocation={currentLocation}
        onSelectLocation={setCurrentLocation}
        onAddLiveLocation={handleAddLiveLocation}
        profiles={profiles}
        currentProfile={currentProfile}
        onSelectProfile={setCurrentProfile}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        hasGeminiKey={hasGeminiKey}
      />

      {/* 2. Winter Smog & Thermal Inversion Alert Banner */}
      <AQIAlertBanner
        location={currentLocation}
        aqiStandard={aqiStandard}
        onToggleStandard={setAqiStandard}
      />

      {/* 3. Sub-Navigation Tab Bar with WAI-ARIA Semantics */}
      <nav aria-label="Clean-air workspaces" className="border-b border-slate-800 bg-slate-900/60 sticky top-16 z-20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar">
          <div role="tablist" aria-orientation="horizontal" className="flex items-center gap-1 sm:gap-2 py-2 min-w-max">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                    isActive
                      ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/25'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        isActive
                          ? 'bg-teal-700/80 text-white border-teal-400/40'
                          : tab.badgeColor || 'bg-slate-800 text-slate-400 border-slate-700/60'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 4. Active Main Content Area with Semantic Landmark & Screen-Reader Anchor */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto w-full px-4 py-6 sm:py-8 focus:outline-none">
        {activeTab === 'routine' && (
          <DailyRoutineView
            location={currentLocation}
            profile={currentProfile}
            routines={routines}
            activeSwaps={activeSwaps}
            onToggleSwap={handleToggleSwap}
            onNavigateToHacks={() => setActiveTab('hacks')}
          />
        )}

        {activeTab === 'commute' && (
          <CommuteCorridorView
            locations={locations}
            currentLocation={currentLocation}
            aqiStandard={aqiStandard}
          />
        )}

        {activeTab === 'hacks' && (
          <IndoorHacksView />
        )}

        {activeTab === 'simulator' && (
          <RoomCADRSimulatorView
            location={currentLocation}
          />
        )}

        {activeTab === 'impact' && (
          <ImpactCalculatorView
            location={currentLocation}
            profile={currentProfile}
            activeSwaps={activeSwaps}
            onToggleSwap={handleToggleSwap}
          />
        )}

        {activeTab === 'community' && (
          <CommunityShieldView
            location={currentLocation}
          />
        )}

        {activeTab === 'assistant' && (
          <AskSmogAssistant
            location={currentLocation}
            profile={currentProfile}
          />
        )}
      </main>

      {/* 5. Footer with CPCB / Health Advisory Disclaimer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-900/40 text-amber-300 text-xs flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold text-amber-200">Public Health Advisory Disclaimer:</span>
              <p className="text-amber-300/80 leading-relaxed text-[11px]">
                SmogShield AI provides environmental aerosol estimates, deterministic routine swaps, and educational lifestyle mitigation tips based on CPCB Indian NAQI standards and Open-Meteo telemetry. It is not professional clinical diagnosis equipment. Individuals with asthma, COPD, cardiovascular illness, or pregnancy should consult a certified healthcare practitioner during severe winter smog episodes.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-slate-400">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-teal-400">SmogShield AI</span>
              <span>•</span>
              <span>Clean-Air Resilience for Families & Communities</span>
            </div>
            <div className="text-[11px]">
              Data Standards: CPCB Indian NAQI • Open-Meteo Atmospheric Telemetry • Berkeley Earth Cigarette Formulation
            </div>
          </div>
        </div>
      </footer>

      {/* 6. Modals */}
      <FamilyProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        currentProfile={currentProfile}
        profiles={profiles}
        onSelectProfile={setCurrentProfile}
        onSaveCustomProfile={handleSaveCustomProfile}
      />

      <AeroSettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        onSave={() => {}}
      />
    </div>
  );
};

export default App;
