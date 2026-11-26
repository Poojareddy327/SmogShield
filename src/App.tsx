import React, { useState, useMemo, useCallback } from 'react';
import {
  Clock,
  Wrench,
  TrendingDown,
  Users,
  MessageSquare,
  Sliders,
} from 'lucide-react';
import { LOCATIONS, SAMPLE_PROFILES } from './data/airQualityData';
import { FamilyProfile, LocationAQI } from './types/airQuality';
import { aeroAIService } from './services/aeroAIService';
import { AeroHeader } from './components/AeroHeader';
import { AQIAlertBanner } from './components/AQIAlertBanner';
import { DailyRoutineView } from './components/DailyRoutineView';
import { IndoorHacksView } from './components/IndoorHacksView';
import { ImpactCalculatorView } from './components/ImpactCalculatorView';
import { RoomCADRSimulatorView } from './components/RoomCADRSimulatorView';
import { CommunityShieldView } from './components/CommunityShieldView';
import { AskSmogAssistant } from './components/AskSmogAssistant';
import { FamilyProfileModal } from './components/FamilyProfileModal';
import { AeroSettingsModal } from './components/AeroSettingsModal';

type ActiveTab = 'routine' | 'hacks' | 'simulator' | 'impact' | 'community' | 'assistant';

export const App: React.FC = () => {
  const [locations, setLocations] = useState<LocationAQI[]>(LOCATIONS);
  const [currentLocation, setCurrentLocation] = useState<LocationAQI>(LOCATIONS[0]);
  const [profiles, setProfiles] = useState<FamilyProfile[]>(SAMPLE_PROFILES);
  const [currentProfile, setCurrentProfile] = useState<FamilyProfile>(SAMPLE_PROFILES[0]);
  const [activeTab, setActiveTab] = useState<ActiveTab>('routine');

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
      id: 'hacks' as ActiveTab,
      label: 'Indoor Air Hacks',
      icon: Wrench,
      badge: 'DIY Filters',
    },
    {
      id: 'simulator' as ActiveTab,
      label: 'Room CADR Simulator',
      icon: Sliders,
      badge: 'Decay Model',
      badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    },
    {
      id: 'impact' as ActiveTab,
      label: 'Impact & Cigarette Calculator',
      icon: TrendingDown,
      badge: `${impact.cigaretteEquivalentsAvoided} Cigs Saved`,
      badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
    },
    {
      id: 'community' as ActiveTab,
      label: 'Community Smog Shield',
      icon: Users,
      badge: 'Live Map',
    },
    {
      id: 'assistant' as ActiveTab,
      label: 'Ask SmogShield (AI)',
      icon: MessageSquare,
      badge: 'AI Copilot',
      badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    },
  ], [activeSwaps.length, impact.cigaretteEquivalentsAvoided]);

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
      <AQIAlertBanner location={currentLocation} />

      {/* 3. Sub-Navigation Tab Bar */}
      <div className="border-b border-slate-800 bg-slate-900/60 sticky top-16 z-20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1 sm:gap-2 py-2 min-w-max">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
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
      </div>

      {/* 4. Active Main Content Area with Instant Rendering */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6 sm:py-8">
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

      {/* 5. Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-400">SmogShield AI</span>
            <span>•</span>
            <span>Empowering families & communities against winter smog</span>
          </div>
          <div>
            Built with atmospheric boundary layer science & Berkeley Earth health metrics. Educational clean air assistance.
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
