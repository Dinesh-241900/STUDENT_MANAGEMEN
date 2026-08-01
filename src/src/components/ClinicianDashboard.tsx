import React, { useEffect, useState } from 'react';
import { DashboardStats } from '../types';
import { Activity, BarChart3, PieChart, ShieldCheck, Heart, Sparkles, MessageSquare } from 'lucide-react';

interface ClinicianDashboardProps {
  stats?: DashboardStats | null;
}

export const ClinicianDashboard: React.FC<ClinicianDashboardProps> = ({ stats: propStats }) => {
  const [stats, setStats] = useState<DashboardStats | null>(propStats || null);

  useEffect(() => {
    if (!stats) {
      fetch('/api/dashboard/stats')
        .then(res => res.json())
        .then(data => setStats(data))
        .catch(err => console.warn('Dashboard stats error:', err));
    }
  }, [stats]);

  if (!stats) {
    return (
      <div className="w-full min-h-screen bg-[#0d0f12] text-white p-8 flex items-center justify-center">
        <div className="text-cyan-400 font-extrabold text-lg animate-pulse flex items-center gap-2">
          <Activity className="w-6 h-6" />
          <span>தகவல் பலகை ஏற்றப்படுகிறது... (Loading Dashboard...)</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#0d0f12] text-white p-4 sm:p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Section matching reference image #1 */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-slate-800 pb-6">
          <div>
            <div className="text-xs uppercase font-extrabold tracking-widest text-cyan-400 mb-1 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>உள்ளடக்க செயல்பாட்டு சுருக்கம் (CONTENT PERFORMANCE SUMMARY)</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
              மருத்துவர் மற்றும் பெற்றோர் தகவல் பலகை
            </h1>
            <p className="text-xs text-slate-400 mt-2">
              ஆய்வு காலம் : ஜூலை 2026 (Period : July 2026) • தமிழ் பேச்சு-மொழி வளர்ச்சி வரைபடம்
            </p>
          </div>

          {/* Top-Right Summary Stat Box matching Reference Image #1 */}
          <div className="bg-[#12161f] border-2 border-slate-700 rounded-2xl p-5 min-w-[260px] space-y-3 shadow-2xl">
            <div className="border-b border-slate-800 pb-2">
              <div className="text-xs text-slate-400 font-bold uppercase">கற்ற வார்த்தைகள் (Words Mastered)</div>
              <div className="text-3xl font-black text-white">{stats.totalMasteredWords}</div>
            </div>
            <div className="border-b border-slate-800 pb-2">
              <div className="text-xs text-slate-400 font-bold uppercase">மொத்த அமர்வுகள் (Total Sessions)</div>
              <div className="text-3xl font-black text-cyan-400">{stats.totalSessions}</div>
            </div>
            <div>
              <div className="text-xs text-slate-400 font-bold uppercase">சராசரி துல்லியம் (Avg. Accuracy)</div>
              <div className="text-3xl font-black text-emerald-400">{stats.avgAccuracyPercent}%</div>
            </div>
          </div>
        </div>

        {/* Top Row Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Chart 1: Per-Word Performance (Horizontal Bar Chart) */}
          <div className="bg-[#12161f] border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white uppercase flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
                <span>வார்த்தை அடிப்படையிலான தேர்ச்சி :</span>
              </h2>
              <span className="text-xs font-bold text-slate-400">துல்லியம் %</span>
            </div>

            <div className="space-y-3">
              {stats.perWordPerformance.slice(0, 6).map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-extrabold text-slate-300">
                    <span>{item.wordTamil}</span>
                    <span className="text-cyan-400">{item.accuracy}%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full transition-all duration-500"
                      style={{ width: `${item.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chart 2: Speedometer / Gauge for Overall Engagement Level */}
          <div className="bg-[#12161f] border border-slate-800 rounded-3xl p-6 flex flex-col items-center justify-center space-y-4 shadow-xl relative overflow-hidden">
            <h2 className="text-lg font-bold text-white uppercase text-center">
              அமர்வு ஈடுபாடு நிலை (Engagement Level) :
            </h2>

            {/* Custom SVG Speedometer Gauge */}
            <div className="relative w-64 h-36 flex items-center justify-center mt-2">
              <svg viewBox="0 0 200 110" className="w-full h-full">
                {/* Gauge Background Arc */}
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="24"
                  strokeLinecap="round"
                />
                {/* Gauge Active Arc */}
                <path
                  d="M 20 100 A 80 80 0 0 1 160 50"
                  fill="none"
                  stroke="#2dd4bf"
                  strokeWidth="24"
                  strokeLinecap="round"
                />
                {/* Needle */}
                <line
                  x1="100"
                  y1="100"
                  x2="145"
                  y2="38"
                  stroke="#ffffff"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <circle cx="100" cy="100" r="10" fill="#2dd4bf" />
              </svg>
            </div>

            <div className="text-center">
              <div className="text-3xl font-black text-cyan-400">{stats.engagementGaugeLevel}%</div>
              <div className="text-xs text-slate-400 font-bold uppercase mt-0.5">மிக உயர்ந்த ஈடுபாடு (High Engagement)</div>
            </div>
          </div>
        </div>

        {/* Middle Row Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Chart 3: Difficulty Bell Curve Chart */}
          <div className="bg-[#12161f] border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-lg font-bold text-white uppercase flex items-center gap-2">
              <span>பயிற்சி கடினத்தன்மை பரவல் :</span>
            </h2>

            <div className="h-44 flex items-end justify-between gap-3 pt-6 border-b border-slate-800 px-2">
              {stats.difficultyDistribution.map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <div
                    className="w-full bg-cyan-400/80 hover:bg-cyan-300 rounded-t-lg transition-all"
                    style={{ height: `${(item.count / 30) * 100}%` }}
                  />
                  <span className="text-[10px] font-extrabold text-slate-400 text-center truncate w-full">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Chart 4: Reward Effectiveness (Vertical Bar Chart) */}
          <div className="bg-[#12161f] border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-lg font-bold text-white uppercase flex items-center gap-2">
              <span>விருதுகளின் செயல் திறன் (Bandit Reward Gains) :</span>
            </h2>

            <div className="h-44 flex items-end justify-between gap-4 pt-6 border-b border-slate-800 px-4">
              {stats.rewardEffectiveness.map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <div
                    className="w-full bg-white hover:bg-cyan-200 rounded-t-lg transition-all"
                    style={{ height: `${item.effectivenessScore}%` }}
                  />
                  <span className="text-xs font-bold text-slate-300 text-center">
                    {item.categoryTamil}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Circular Ring Gauges for Peak Usage Times */}
        <div className="bg-[#12161f] border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
          <h2 className="text-lg font-bold text-white uppercase">
            உச்ச பயன்பாட்டு நேரங்கள் (Peak Engagement Times) :
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.peakEngagementTimes.map((slot, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-slate-800"
                      strokeWidth="4"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-teal-400"
                      strokeDasharray={`${slot.percentage}, 100`}
                      strokeWidth="4"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <span className="absolute text-base font-extrabold text-white">
                    {slot.percentage}%
                  </span>
                </div>
                <span className="text-xs font-bold text-slate-300 uppercase">
                  {slot.timeSlotTamil}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Clinician / Parent Notes Section */}
        <div className="bg-[#12161f] border-2 border-cyan-500/40 rounded-3xl p-6 space-y-3 shadow-2xl">
          <div className="flex items-center gap-2 text-cyan-400 font-extrabold text-lg uppercase">
            <MessageSquare className="w-5 h-5" />
            <span>பெற்றோர் குறிப்பு (Parent Notes & Home Activities)</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            குழந்தை மாம்பழம் மற்றும் மயில் வார்த்தைகளை 95% துல்லியத்துடன் கற்றுள்ளார். வீட்டில் மாம்பழம் உணண்ணும் போது "மாம்பழம்" என்ற சொல்லை இயல்பாகப் பேசி வழிகாட்டுங்கள். பார்வைக் குறைபாடு அல்லது செவித்திறன் சவால்கள் உள்ள குழந்தைகளுக்குத் தொடுதிரை அதிர்வு முறையைப் பயன்படுத்தித் தாளப் பயிற்சியைத் தொடரலாம்.
          </p>
        </div>
      </div>
    </div>
  );
};
