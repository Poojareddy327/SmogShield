import React, { useState } from 'react';
import {
  Wrench,
  Sparkles,
  Check,
  ShieldCheck,
  Wind,
  Layers,
  Flame,
  Zap,
  HelpCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { INDOOR_HACKS } from '../data/airQualityData';
import { IndoorAirHack } from '../types/airQuality';

export const IndoorHacksView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedHackId, setExpandedHackId] = useState<string>(INDOOR_HACKS[0].id);
  const [checkedMaterials, setCheckedMaterials] = useState<Record<string, boolean>>({});

  const toggleMaterial = (key: string) => {
    setCheckedMaterials(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const categories = ['all', 'DIY Purification', 'Ventilation Timing', 'Source Control', 'Thermal Comfort'];

  const filteredHacks = INDOOR_HACKS.filter(hack => {
    if (selectedCategory !== 'all' && hack.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-950/40 via-slate-900 to-slate-900 border border-teal-900/40 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="p-1 rounded-md bg-teal-500/20 text-teal-400">
              <Wrench className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">
              Indoor Air Quality (IAQ) Playbook
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Science-Backed Indoor Air Hacks for Winter Smog
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Indoor air is often 2x to 5x more polluted than outdoor air during winter due to sealed room entrapment, cooking fumes, and dust resuspension. These low-cost, high-impact hacks protect your home without expensive commercial appliances.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 self-start md:self-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {cat === 'all' ? 'All Hacks' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Hacks List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Navigation Sidebar of Hacks */}
        <div className="space-y-3 lg:col-span-1">
          {filteredHacks.map((hack) => {
            const isSelected = expandedHackId === hack.id;

            return (
              <div
                key={hack.id}
                onClick={() => setExpandedHackId(hack.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-slate-900 border-teal-500/50 shadow-md shadow-teal-950/40'
                    : 'bg-slate-950 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold text-teal-400">{hack.category}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                    {hack.costTier}
                  </span>
                </div>
                <h4 className="font-bold text-white text-sm tracking-tight">{hack.title}</h4>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {hack.subtitle}
                </p>
                <div className="mt-3 flex items-center gap-2 text-[11px] text-emerald-400 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{hack.measuredEfficacy}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Hack Deep-Dive Detail View */}
        <div className="lg:col-span-2">
          {(() => {
            const activeHack = INDOOR_HACKS.find(h => h.id === expandedHackId) || INDOOR_HACKS[0];

            return (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-teal-500/20 text-teal-300 border border-teal-500/30">
                      {activeHack.category} • {activeHack.difficulty}
                    </span>
                    <span className="text-xs font-mono text-emerald-400 font-bold bg-slate-950 px-3 py-1 rounded-lg border border-slate-800">
                      Cost: {activeHack.costTier}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">{activeHack.title}</h3>
                  <p className="text-xs text-slate-300 mt-1">{activeHack.subtitle}</p>
                </div>

                {/* Performance Efficacy Callout */}
                <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex items-start gap-3">
                  <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-emerald-300 uppercase tracking-wide">
                      Measured Environmental Efficacy
                    </div>
                    <p className="text-sm font-semibold text-emerald-100 mt-0.5">
                      {activeHack.measuredEfficacy}
                    </p>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                      {activeHack.whyItWorks}
                    </p>
                  </div>
                </div>

                {/* Materials Checklist (if applicable) */}
                {activeHack.materialsNeeded && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <Wrench className="w-3.5 h-3.5 text-teal-400" />
                      Required Materials Checklist
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeHack.materialsNeeded.map((mat, i) => {
                        const isChecked = checkedMaterials[`${activeHack.id}-${i}`];
                        return (
                          <div
                            key={i}
                            onClick={() => toggleMaterial(`${activeHack.id}-${i}`)}
                            className={`p-3 rounded-xl border flex items-center gap-2.5 cursor-pointer text-xs transition ${
                              isChecked
                                ? 'bg-teal-950/30 border-teal-500 text-teal-200'
                                : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                              isChecked ? 'bg-teal-600 border-teal-500 text-white' : 'border-slate-600'
                            }`}>
                              {isChecked && <Check className="w-3 h-3" />}
                            </div>
                            <span className={isChecked ? 'line-through text-slate-400' : ''}>{mat}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step-by-step Instructions */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    Step-by-Step Implementation Guide
                  </h4>
                  <div className="space-y-2.5">
                    {activeHack.stepByStep.map((step, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3"
                      >
                        <span className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <p className="text-xs text-slate-200 leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pro-Tips */}
                {activeHack.proTips && activeHack.proTips.length > 0 && (
                  <div className="p-4 rounded-xl bg-slate-950/80 border border-indigo-900/40 space-y-1.5 text-xs">
                    <span className="font-bold text-indigo-300 uppercase tracking-wide flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                      Atmospheric Scientist Pro-Tips
                    </span>
                    <ul className="space-y-1 text-slate-300 pl-4 list-disc">
                      {activeHack.proTips.map((tip, i) => (
                        <li key={i}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};
