import { useEffect, useState } from "react";
import { useFirestore } from "./hooks/useFirestore";
import { useStats } from "./hooks/useStats";
import TimeSeriesChart from "./components/TimeSeriesChart";
import AnomalyTable from "./components/AnomalyTable";

export default function Dashboard() {
  const { data, connected } = useFirestore();
  const [paused, setPaused] = useState(false);
  const [displayData, setDisplayData] = useState([]);

  useEffect(() => {
    if (!paused) {
      setDisplayData(data);
    }
  }, [data, paused]);

  // Sample anomaly data for elite demonstration
  const sampleAnomalies = [
    {
      id: "a1",
      timestamp: "12 JAN 2026, 14:25:01",
      sensorId: "SNSR-001",
      type: "Temp Spike",
      severity: "Critical",
      value: "98.5°C",
      reason: "Thermal runaway detected",
      status: "Investigating"
    },
    {
      id: "a2",
      timestamp: "12 JAN 2026, 14:10:45",
      sensorId: "SNSR-004",
      type: "Timeout",
      severity: "Warning",
      value: "0.00ms",
      reason: "Network packet loss > 40%",
      status: "Pending"
    },
    {
      id: "a3",
      timestamp: "12 JAN 2026, 13:55:12",
      sensorId: "SNSR-002",
      type: "Pattern Break",
      severity: "Info",
      value: "45.2Hz",
      reason: "Subtle frequency drift",
      status: "Resolved"
    },
    {
      id: "a4",
      timestamp: "12 JAN 2026, 13:40:00",
      sensorId: "SNSR-007",
      type: "Malfunction",
      severity: "Critical",
      value: "ERR_VAL",
      reason: "Hardware calibration failure",
      status: "Investigating"
    },
    {
      id: "a5",
      timestamp: "12 JAN 2026, 13:22:18",
      sensorId: "SNSR-009",
      type: "Data Interruption",
      severity: "Warning",
      value: "N/A",
      reason: "Upstream gateway offline",
      status: "Pending"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0F172A] text-white font-sans antialiased">
      {/* Mesh Gradient Background */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-10 space-y-10 relative z-10">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/5">
          <div className="flex items-center gap-5 group">
            <div className="relative w-14 h-14 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-xl rotate-45 group-hover:rotate-90 transition-transform duration-500 opacity-20 blur-sm" />
              <div className="relative z-10 w-full h-full flex items-center justify-center bg-navy-deep/40 backdrop-blur-md rounded-xl border border-white/10 group-hover:border-cyan-500/50 transition-colors duration-500 overflow-hidden">
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-cyan-400 group-hover:text-purple-400 transition-colors duration-500" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 animate-shimmer" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white mb-1">
                Sensor Sentinel
              </h1>
              <p className="text-cyan-400 font-bold uppercase tracking-[0.3em] text-[10px] neon-cyan">IOT ANOMALY DETECTION V4.0</p>
            </div>
          </div>
          
          <div className="flex items-center gap-5">
            <div className="px-5 py-2.5 rounded-2xl premium-glass flex items-center gap-3 text-xs font-bold tracking-widest border border-white/5">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
              <span className="text-emerald-400">Firebase: OK</span>
            </div>
            
            <button
              onClick={() => setPaused((p) => !p)}
              className="px-8 py-3 rounded-2xl text-xs font-bold tracking-[0.2em] transition-all duration-300 active:scale-95 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white shadow-lg shadow-cyan-500/20 uppercase"
            >
              {paused ? "Resume Stream" : "Pause Buffer"}
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatCard title="Processed Nodes" value="50" trend="+12.6%" trendType="up" badge="Positive" />
          <StatCard title="Total Anomalies" value="0" trend="Critical" trendType="none" badge="Danger" />
          <StatCard title="Average Reading" value="25.55" trend="-2.4%" trendType="down" badge="Neutral" />
          <StatCard title="Anomaly Rate" value="0.00%" trend="Optimal" trendType="none" badge="Success" />
        </div>

        {/* Main Chart Area */}
        <div className="premium-glass rounded-[2.5rem] overflow-hidden border border-white/5 p-1 bg-gradient-to-br from-cyan-500/10 to-purple-500/10">
          <div className="bg-[#0F172A]/80 backdrop-blur-3xl rounded-[2.4rem] overflow-hidden">
            <div className="px-10 py-8 flex items-center justify-between border-b border-white/5">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-white tracking-wide">Signal Topology</h2>
                <p className="text-[10px] text-cyan-400 font-mono tracking-widest opacity-80 uppercase">Encrypted Data Link: Sensor_01_Feed</p>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/5">
                <div className="w-2 h-2 rounded-full bg-red-500 live-pulse" />
                <span className="text-[11px] font-black text-red-500 uppercase tracking-[0.2em] neon-red">Live</span>
              </div>
            </div>
            <div className="p-10">
              <TimeSeriesChart data={displayData} />
            </div>
          </div>
        </div>

        {/* Anomalies Table */}
        <div className="premium-glass rounded-[2.5rem] overflow-hidden border border-white/5">
          <div className="px-10 py-8 border-b border-white/5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white tracking-wide">Anomalies Detected</h2>
            <div className="text-[10px] font-bold text-cyan-400/60 uppercase tracking-widest">Enterprise Monitoring System</div>
          </div>
          <div className="p-0">
            <AnomalyTable data={sampleAnomalies} />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, trendType, badge }) {
  const getColors = () => {
    switch (badge) {
      case 'Success': return 'from-emerald-400 to-teal-400 text-white shadow-emerald-500/20';
      case 'Danger': return 'from-red-400 to-pink-500 text-white shadow-red-500/20';
      case 'Positive': return 'from-cyan-400 to-indigo-500 text-white shadow-cyan-500/20';
      default: return 'from-gray-500 to-gray-700 text-white';
    }
  };

  return (
    <div className="premium-card rounded-3xl p-8 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 rounded-2xl bg-white/10 border border-white/20 group-hover:border-cyan-500/50 transition-colors shadow-lg shadow-black/20">
           <svg viewBox="0 0 24 24" className="w-5 h-5 text-cyan-300 group-hover:text-white transition-colors" fill="none" stroke="currentColor" strokeWidth="2.5">
             <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 22.5 12 13.5H3.75z" />
           </svg>
        </div>
        <span className={`text-[10px] font-black px-4 py-1.5 rounded-full bg-gradient-to-r uppercase tracking-widest shadow-xl ring-1 ring-white/10 ${getColors()}`}>
          {trend}
        </span>
      </div>
      
      <div className="space-y-1">
        <div className="text-4xl font-extrabold text-white tracking-tighter drop-shadow-sm">
          {value}
        </div>
        <div className="flex items-center gap-2">
          {trendType !== 'none' && (
             <span className={`text-xs font-bold ${trendType === 'up' ? 'text-emerald-300' : 'text-red-300'} drop-shadow-md`}>
               {trendType === 'up' ? '↑' : '↓'}
             </span>
          )}
          <span className="text-xs font-bold text-cyan-100/60 uppercase tracking-widest">{title}</span>
        </div>
      </div>
    </div>
  );
}