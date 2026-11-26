import React, { useState } from 'react';
import {
  Users,
  Flame,
  AlertTriangle,
  MapPin,
  ThumbsUp,
  Plus,
  Shield,
  Building,
  CheckCircle2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMMUNITY_ALERTS } from '../data/airQualityData';
import { CommunityAlert, LocationAQI } from '../types/airQuality';

interface CommunityShieldViewProps {
  location: LocationAQI;
}

export const CommunityShieldView: React.FC<CommunityShieldViewProps> = ({
  location,
}) => {
  const [alerts, setAlerts] = useState<CommunityAlert[]>(COMMUNITY_ALERTS);
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportType, setReportType] = useState<CommunityAlert['type']>('Waste Burning');
  const [neighborhood, setNeighborhood] = useState('');
  const [description, setDescription] = useState('');

  const handleUpvote = (id: string) => {
    setAlerts(prev =>
      prev.map(a =>
        a.id === id
          ? {
              ...a,
              verifiedCount: a.upvotedByCommunity ? a.verifiedCount - 1 : a.verifiedCount + 1,
              upvotedByCommunity: !a.upvotedByCommunity,
            }
          : a
      )
    );
  };

  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!neighborhood.trim() || !description.trim()) return;

    const newAlert: CommunityAlert = {
      id: `alert-${Date.now()}`,
      type: reportType,
      neighborhood: neighborhood.trim(),
      timeReported: 'Just now',
      description: description.trim(),
      verifiedCount: 1,
      upvotedByCommunity: true,
    };

    setAlerts(prev => [newAlert, ...prev]);
    setNeighborhood('');
    setDescription('');
    setShowReportForm(false);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#0d9488', '#f59e0b', '#ef4444'],
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-cyan-950/40 via-slate-900 to-slate-900 border border-cyan-900/40 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="p-1 rounded-md bg-cyan-500/20 text-cyan-400">
              <Users className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
              Collective Neighborhood Action
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Community Smog Shield & Clean Air Network
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Clean air is a collective right. Crowdsource open biomass fires, locate public clean-air sanctuaries, and coordinate neighborhood carpools to bring down urban emissions together.
          </p>
        </div>

        <button
          onClick={() => setShowReportForm(!showReportForm)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-lg shadow-cyan-600/30 transition self-start md:self-auto shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Report Pollution Hotspot</span>
        </button>
      </div>

      {/* Report Hotspot Modal / Form */}
      {showReportForm && (
        <form onSubmit={handleCreateReport} className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Report Smoke, Stubble, or Dust Incident in {location.city}
            </h3>
            <button
              type="button"
              onClick={() => setShowReportForm(false)}
              className="text-xs text-slate-400 hover:text-white"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Incident Type</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500"
              >
                <option value="Waste Burning">Waste / Trash / Plastic Burning</option>
                <option value="Construction Dust">Uncovered Construction Debris & Dust</option>
                <option value="Vehicle Idling Zone">Severe Commercial Diesel Idling</option>
                <option value="Clean Air Refuge / Shelter">New Clean Air Safe Haven / Library</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Neighborhood / Street Location</label>
              <input
                type="text"
                placeholder="e.g. Ring Road Junction, Sector 18..."
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Description & Details</label>
            <textarea
              rows={3}
              placeholder="Describe smoke color, size of fire, or air filter status..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500"
            />
          </div>

          <div className="flex justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={() => setShowReportForm(false)}
              className="px-4 py-2 text-xs text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition"
            >
              Broadcast Alert to Community
            </button>
          </div>
        </form>
      )}

      {/* Community Clean Air Havens Callout */}
      <div className="p-4 rounded-2xl bg-teal-950/20 border border-teal-500/30 flex items-start gap-3.5">
        <div className="p-2 rounded-xl bg-teal-500/20 text-teal-400 shrink-0">
          <Building className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-white text-sm">Need Clean Air Urgently? (Public Refuges)</h4>
          <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
            If your home has high particulate infiltration or you lack an air purifier, visit verified municipal libraries, metro lounges, or designated clean-air sanctuaries listed below where indoor PM2.5 is mechanically maintained below 25 µg/m³.
          </p>
        </div>
      </div>

      {/* Community Live Incidents Feed */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
          <MapPin className="w-4 h-4 text-cyan-400" />
          Live Neighborhood Alerts & Reports ({alerts.length})
        </h3>

        <div className="space-y-3">
          {alerts.map((alert) => {
            const isRefuge = alert.type === 'Clean Air Refuge / Shelter';
            const isBurning = alert.type === 'Waste Burning';

            return (
              <div
                key={alert.id}
                className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isRefuge
                    ? 'bg-teal-950/20 border-teal-500/40'
                    : isBurning
                    ? 'bg-rose-950/20 border-rose-900/40'
                    : 'bg-slate-900 border-slate-800'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                        isRefuge
                          ? 'bg-teal-500/20 text-teal-300 border-teal-500/30'
                          : isBurning
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                      }`}
                    >
                      {alert.type}
                    </span>
                    <span className="font-bold text-white text-sm">
                      {alert.neighborhood}
                    </span>
                    <span className="text-xs text-slate-500">
                      • {alert.timeReported}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
                    {alert.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto">
                  <button
                    onClick={() => handleUpvote(alert.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      alert.upvotedByCommunity
                        ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300'
                        : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>Verified ({alert.verifiedCount})</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
