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

  const { total, anomalies, rate, avg } = useStats(displayData);

  // Sample anomaly data for demonstration
  const sampleAnomalies = [
    {
      id: "a1",
      timestamp: new Date().toLocaleString(),
      sensorId: "SENSOR_01",
      type: "Spike",
      severity: "Critical",
      value: "29.85",
      reason: "Voltage exceeded safe threshold",
      status: "Investigating"
    },
    {
      id: "a2",
      timestamp: new Date(Date.now() - 3600000).toLocaleString(),
      sensorId: "SENSOR_04",
      type: "Pattern Break",
      severity: "Warning",
      value: "22.10",
      reason: "Irregular vibration sequence detected",
      status: "Pending"
    }
  ];

  return (
    <div className="min-h-screen bg-[#111827] text-gray-100 font-sans selection:bg-amber-500/30">
      <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 sticky top-0 bg-[#111827]/40 backdrop-blur-2xl z-50">
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-full h-full text-amber-500 fill-current opacity-20 absolute">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
              </svg>
              <div className="relative z-10 p-2 bg-amber-500/20 rounded-xl border border-amber-500/30">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                Sensor Sentinel
              </h1>
              <p className="text-amber-500 font-bold uppercase tracking-[0.2em] text-[10px]">IOT ANOMALY DETECTION V4.0</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className={`px-4 py-2 rounded-xl glass-panel flex items-center gap-3 text-xs font-semibold tracking-wider transition-all border border-white/5`}>
              <div className={`w-2 h-2 rounded-full ${connected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              <span className="opacity-70 uppercase">Firebase:</span>
              <span className={connected ? 'text-green-400' : 'text-red-400'}>{connected ? "OK" : "DISCONNECTED"}</span>
            </div>
            
            <button
              onClick={() => setPaused((p) => !p)}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold tracking-widest transition-all duration-300 active:scale-95 border ${paused ? 'bg-amber-600 border-amber-400 text-white shadow-lg shadow-amber-500/20' : 'glass-panel border-white/5 text-gray-300 hover:text-white hover:bg-white/5'}`}
            >
              {paused ? "RESUME STREAM" : "PAUSE BUFFER"}
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Processed Nodes" value="50" trend="+12.6%" status="Positive" />
          <StatCard title="Total Anomalies" value="0" trend="Critical" status="Danger" />
          <StatCard title="Average Reading" value="25.55" trend="-2.4%" status="Neutral" />
          <StatCard title="Anomaly Rate" value="0.00%" trend="Optimal" status="Success" />
        </div>

        {/* Main Chart Area */}
        <div className="glass-panel rounded-3xl overflow-hidden border border-white/5">
          <div className="px-8 py-6 flex items-center justify-between border-b border-white/5">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-white tracking-wide">Signal Topology</h2>
              <p className="text-[10px] text-gray-400 font-mono tracking-widest">ENCRYPTED DATA LINK: SENSOR_01_FEED</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/5">
              <div className="live-dot" />
              <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest">Live</span>
            </div>
          </div>
          <div className="p-8">
            <TimeSeriesChart data={displayData} />
          </div>
        </div>

        {/* Anomalies Table */}
        <div className="glass-panel rounded-3xl overflow-hidden border border-white/5">
          <div className="px-8 py-6 border-b border-white/5">
            <h2 className="text-lg font-bold text-white tracking-wide">Anomalies Detected</h2>
          </div>
          <div className="p-0">
            <AnomalyTable data={sampleAnomalies} />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, status }) {
  const getTrendColor = () => {
    switch (status) {
      case 'Success': return 'text-green-400 bg-green-500/10 border-green-500/20';
      case 'Danger': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'Positive': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      default: return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</span>
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getTrendColor()}`}>
          {trend}
        </span>
      </div>
      <div className="text-3xl font-bold text-white">
        {value}
      </div>
    </div>
  );
}