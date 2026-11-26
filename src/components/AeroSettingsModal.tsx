import React, { useState } from 'react';
import {
  X,
  Key,
  Sliders,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Shield,
} from 'lucide-react';
import { aeroAIService, AeroSettings } from '../services/aeroAIService';

interface AeroSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
}

export const AeroSettingsModal: React.FC<AeroSettingsModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const current = aeroAIService.getSettings();
  const [apiKey, setApiKey] = useState(current.geminiApiKey);
  const [model, setModel] = useState(current.selectedModel);
  const [sensitivity, setSensitivity] = useState(current.sensitivityMode);
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    aeroAIService.updateSettings({
      geminiApiKey: apiKey.trim(),
      selectedModel: model,
      sensitivityMode: sensitivity,
    });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onSave();
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-white text-base">SmogShield AI Settings</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSave} className="p-6 space-y-5">
          {/* Status Box */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
            <div className="flex items-center justify-between font-semibold text-white">
              <span>Clean Air Intelligence Engine</span>
              {apiKey.trim().length > 10 ? (
                <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Gemini Live Active
                </span>
              ) : (
                <span className="text-teal-400 flex items-center gap-1 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
                  Local Eco-Engine Active
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              SmogShield works instantly out-of-the-box using built-in atmospheric dispersion algorithms and EPA/WHO guidelines. You can optionally connect a Google Gemini API key to activate live generative reasoning.
            </p>
          </div>

          {/* Gemini API Key */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-teal-400" />
                Google Gemini API Key (Optional)
              </label>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] text-teal-400 hover:underline flex items-center gap-0.5"
              >
                <span>Get free key</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-200 focus:outline-none transition"
            />
          </div>

          {/* Target Model */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Gemini Target Model</label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
            >
              <option value="gemini-2.0-flash">Gemini 2.0 Flash (Fast & Accurate)</option>
              <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
              <option value="gemini-1.5-pro">Gemini 1.5 Pro (Deep Multimodal & Reasoning)</option>
            </select>
          </div>

          {/* Sensitivity Tier */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Household Sensitivity Mode</label>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {[
                { id: 'Maximum Protection (Vulnerable)', label: 'Maximum', desc: 'Asthmatic & Toddler strict' },
                { id: 'Balanced', label: 'Balanced', desc: 'Standard family caution' },
                { id: 'Active Commuter', label: 'Commuter', desc: 'Practical urban transit' },
              ].map((opt) => (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setSensitivity(opt.id as any)}
                  className={`p-2.5 rounded-xl border text-left transition ${
                    sensitivity === opt.id
                      ? 'bg-teal-600/20 border-teal-500 text-white font-semibold'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div>{opt.label}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Footer Save */}
          <div className="pt-2 flex justify-end gap-3">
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
              {saved ? 'Preferences Saved!' : 'Save Settings'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
