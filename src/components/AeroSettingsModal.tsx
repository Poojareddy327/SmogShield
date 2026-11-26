import React, { useState } from 'react';
import {
  X,
  Key,
  Sliders,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Shield,
  Loader2,
  AlertCircle,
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

  // Testing API key state
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  const handleTestKey = async () => {
    setIsTesting(true);
    setTestResult(null);
    const result = await aeroAIService.testGeminiKey(apiKey);
    setTestResult(result);
    setIsTesting(false);
  };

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
              <span>Google Gemini AI Status</span>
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
              SmogShield has built-in atmospheric algorithms that run 100% offline. Adding a Google Gemini API key unlocks live generative reasoning, customized symptom checks, and dynamic conversational chat.
            </p>
          </div>

          {/* Gemini API Key */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-teal-400" />
                Google Gemini API Key
              </label>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] text-teal-400 hover:underline flex items-center gap-0.5"
              >
                <span>Get free API key (Google AI Studio)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="flex gap-2">
              <input
                type="password"
                placeholder="Paste AIzaSy... API key here"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-200 focus:outline-none transition"
              />
              <button
                type="button"
                onClick={handleTestKey}
                disabled={isTesting || !apiKey.trim()}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-teal-300 text-xs font-semibold border border-slate-700 transition flex items-center gap-1.5 shrink-0"
              >
                {isTesting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Testing...</span>
                  </>
                ) : (
                  <span>Test Key</span>
                )}
              </button>
            </div>

            {testResult && (
              <div
                className={`p-2.5 rounded-lg text-xs flex items-center gap-2 ${
                  testResult.success
                    ? 'bg-emerald-950/40 border border-emerald-500/40 text-emerald-300'
                    : 'bg-rose-950/40 border border-rose-500/40 text-rose-300'
                }`}
              >
                {testResult.success ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                )}
                <span>{testResult.message}</span>
              </div>
            )}
          </div>

          {/* Target Model */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Gemini Target Model</label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
            >
              <option value="gemini-2.0-flash">Gemini 2.0 Flash (Fastest, High Precision)</option>
              <option value="gemini-1.5-flash">Gemini 1.5 Flash (Universal Compatibility)</option>
              <option value="gemini-1.5-pro">Gemini 1.5 Pro (Deep Scientific Multimodal)</option>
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
              {saved ? 'Preferences Saved!' : 'Save & Connect Gemini'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
