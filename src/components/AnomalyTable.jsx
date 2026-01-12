import React from 'react';

export default function AnomalyTable({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="p-20 text-center">
        <p className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          ✨ All Systems Nominal - No Anomalies Detected
        </p>
      </div>
    );
  }

  const getSeverityStyle = (severity) => {
    switch (severity.toLowerCase()) {
      case 'critical': return 'bg-gradient-to-r from-red-600 to-pink-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]';
      case 'warning': return 'bg-gradient-to-r from-amber-500 to-orange-500 text-white';
      default: return 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/5 text-[10px] font-black text-cyan-400/40 uppercase tracking-[0.25em]">
            <th className="px-10 py-6">Timestamp</th>
            <th className="px-10 py-6">Sensor ID</th>
            <th className="px-10 py-6">Anomaly Type</th>
            <th className="px-10 py-6">Severity</th>
            <th className="px-10 py-6">Value</th>
            <th className="px-10 py-6">Reason</th>
            <th className="px-10 py-6">Status</th>
            <th className="px-10 py-6 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {data.map((item, idx) => (
            <tr key={item.id} className={`border-b border-white/5 hover:bg-cyan-500/5 transition-all duration-300 group ${idx % 2 === 0 ? 'bg-white/[0.01]' : 'bg-transparent'}`}>
              <td className="px-10 py-6">
                <div className="flex items-center gap-3 text-gray-400 font-medium">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-cyan-500/50" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {item.timestamp}
                </div>
              </td>
              <td className="px-10 py-6">
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-cyan-500/50" />
                   <span className="font-mono font-bold text-cyan-400">{item.sensorId}</span>
                </div>
              </td>
              <td className="px-10 py-6 font-semibold text-gray-200">{item.type}</td>
              <td className="px-10 py-6">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${getSeverityStyle(item.severity)}`}>
                  {item.severity}
                </span>
              </td>
              <td className="px-10 py-6 font-mono font-black text-white text-lg">{item.value}</td>
              <td className="px-10 py-6 text-gray-400 max-w-xs truncate font-medium">{item.reason}</td>
              <td className="px-10 py-6">
                <div className="flex items-center gap-2.5">
                  <div className={`w-2 h-2 rounded-full ${item.status === 'Resolved' ? 'bg-emerald-500 glow-ring' : 'bg-amber-500'}`} />
                  <span className="text-gray-300 font-bold text-xs uppercase tracking-wider">{item.status}</span>
                </div>
              </td>
              <td className="px-10 py-6 text-right">
                <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-cyan-400 hover:text-white hover:bg-cyan-500 transition-all">
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                  <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-emerald-400 hover:text-white hover:bg-emerald-500 transition-all">
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}