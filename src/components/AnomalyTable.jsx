import React from 'react';

export default function AnomalyTable({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="p-12 text-center text-gray-500">
        <p className="text-lg font-medium">No anomalies detected - All systems nominal</p>
      </div>
    );
  }

  const getSeverityStyle = (severity) => {
    switch (severity.toLowerCase()) {
      case 'critical': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'warning': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      default: return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
    }
  };

  return (
    <div className="overflow-x-auto glass-table">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <th className="px-8 py-4">Timestamp</th>
            <th className="px-8 py-4">Sensor ID</th>
            <th className="px-8 py-4">Anomaly Type</th>
            <th className="px-8 py-4">Severity</th>
            <th className="px-8 py-4">Value</th>
            <th className="px-8 py-4">Reason</th>
            <th className="px-8 py-4">Status</th>
            <th className="px-8 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="text-xs">
          {data.map((item, idx) => (
            <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
              <td className="px-8 py-4 text-gray-400 font-mono">{item.timestamp}</td>
              <td className="px-8 py-4 font-bold text-amber-500">{item.sensorId}</td>
              <td className="px-8 py-4 text-gray-200">{item.type}</td>
              <td className="px-8 py-4">
                <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${getSeverityStyle(item.severity)}`}>
                  {item.severity}
                </span>
              </td>
              <td className="px-8 py-4 font-mono font-bold">{item.value}</td>
              <td className="px-8 py-4 text-gray-400 max-w-xs truncate">{item.reason}</td>
              <td className="px-8 py-4">
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'Resolved' ? 'bg-green-500' : 'bg-amber-500'}`} />
                  <span className="text-gray-300">{item.status}</span>
                </div>
              </td>
              <td className="px-8 py-4 text-right space-x-3">
                <button className="text-[10px] font-bold text-amber-500 hover:text-amber-400 transition-colors">Details</button>
                <button className="text-[10px] font-bold text-gray-500 hover:text-gray-400 transition-colors">Dismiss</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}