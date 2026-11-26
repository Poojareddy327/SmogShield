import React, { useState } from 'react';
import {
  X,
  Users,
  Home,
  Car,
  Flame,
  Plus,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import { FamilyMember, FamilyProfile } from '../types/airQuality';

interface FamilyProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: FamilyProfile;
  profiles: FamilyProfile[];
  onSelectProfile: (prof: FamilyProfile) => void;
  onSaveCustomProfile: (prof: FamilyProfile) => void;
}

export const FamilyProfileModal: React.FC<FamilyProfileModalProps> = ({
  isOpen,
  onClose,
  currentProfile,
  profiles,
  onSelectProfile,
  onSaveCustomProfile,
}) => {
  const [profileName, setProfileName] = useState(currentProfile.name);
  const [homeType, setHomeType] = useState(currentProfile.homeType);
  const [heatingType, setHeatingType] = useState(currentProfile.heatingType);
  const [commuteMode, setCommuteMode] = useState(currentProfile.commuteMode);
  const [members, setMembers] = useState<FamilyMember[]>(currentProfile.members);

  if (!isOpen) return null;

  const handleAddMember = (role: FamilyMember['role'], hasResp: boolean) => {
    const newMember: FamilyMember = {
      id: `m-${Date.now()}`,
      role,
      hasRespiratoryCondition: hasResp,
    };
    setMembers(prev => [...prev, newMember]);
  };

  const handleRemoveMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: FamilyProfile = {
      ...currentProfile,
      name: profileName,
      homeType,
      heatingType,
      commuteMode,
      members,
    };
    onSaveCustomProfile(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-white text-base">Household & Lifestyle Profile</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Preset Selector */}
        <div className="p-6 pb-0">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
            Switch Pre-Configured Lifestyle Preset
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2">
            {profiles.map((p) => (
              <button
                type="button"
                key={p.id}
                onClick={() => {
                  onSelectProfile(p);
                  setProfileName(p.name);
                  setHomeType(p.homeType);
                  setHeatingType(p.heatingType);
                  setCommuteMode(p.commuteMode);
                  setMembers(p.members);
                }}
                className={`p-2.5 rounded-xl border text-left text-xs transition ${
                  currentProfile.id === p.id
                    ? 'bg-teal-600/20 border-teal-500 text-white font-semibold shadow-sm'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="truncate">{p.name.split(' ')[0]} Household</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{p.members.length} Members • {p.homeType}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Form */}
        <form onSubmit={handleSave} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Household Name</label>
              <input
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Housing Type</label>
              <select
                value={homeType}
                onChange={(e) => setHomeType(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
              >
                <option value="Apartment">Apartment (Sealed Floors)</option>
                <option value="Independent House">Independent Ground House</option>
                <option value="Old/Leaky Building">Older Building (High Draft Infiltration)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Winter Heating Type</label>
              <select
                value={heatingType}
                onChange={(e) => setHeatingType(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
              >
                <option value="Electric Heat Pump">Electric Heat Pump (Clean)</option>
                <option value="Gas Heater">Gas Heater (NO2 Emissions)</option>
                <option value="Biomass / Fireplace">Wood Stove / Biomass (High Soot)</option>
                <option value="Radiators">Central Building Radiators</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Primary Commute Mode</label>
              <select
                value={commuteMode}
                onChange={(e) => setCommuteMode(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
              >
                <option value="Private Car (Gas/Diesel)">Private Car (Gas/Diesel)</option>
                <option value="Electric Vehicle (EV)">Electric Vehicle (EV)</option>
                <option value="Metro / Subway">Metro / Train (Low Exposure)</option>
                <option value="Two-Wheeler / Walking">Two-Wheeler / Walking (Severe Exposure)</option>
              </select>
            </div>
          </div>

          {/* Members List */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300">
                Family Members ({members.length})
              </label>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => handleAddMember('Child (5-12)', false)}
                  className="text-[11px] px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-teal-400 font-medium"
                >
                  + Add Child
                </button>
                <button
                  type="button"
                  onClick={() => handleAddMember('Asthmatic / Respiratory Vulnerable', true)}
                  className="text-[11px] px-2 py-1 rounded bg-rose-950/40 border border-rose-800/40 text-rose-300 font-medium"
                >
                  + Add Asthmatic
                </button>
              </div>
            </div>

            <div className="space-y-1.5 max-h-36 overflow-y-auto">
              {members.map((m) => (
                <div
                  key={m.id}
                  className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-slate-200 font-medium">{m.role}</span>
                    {m.hasRespiratoryCondition && (
                      <span className="text-[10px] text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20">
                        Respiratory Vulnerability
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveMember(m.id)}
                    className="text-slate-500 hover:text-rose-400 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Save */}
          <div className="pt-2 flex justify-end gap-3 border-t border-slate-800/60">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold shadow-md shadow-teal-600/30"
            >
              Update Household Plan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
