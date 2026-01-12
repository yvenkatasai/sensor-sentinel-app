import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

const formatTime = (v) => {
  try {
    const date = new Date(v);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  } catch (e) {
    return "";
  }
};

export default function TimeSeriesChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center bg-white/[0.02] backdrop-blur-3xl rounded-[2rem] h-[360px] border border-white/5">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin mx-auto" />
          <p className="text-cyan-500/50 text-xs font-black uppercase tracking-[0.3em] neon-cyan">Syncing Sensor Node...</p>
        </div>
      </div>
    );
  }

  const chartData = data.map((d) => ({
    x: d.time instanceof Date ? d.time.getTime() : new Date(d.time).getTime(),
    value: d.value,
  }));

  return (
    <div className="w-full relative h-[420px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="50%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
            <linearGradient id="fillGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#A855F7" stopOpacity={0}/>
            </linearGradient>
          </defs>
          
          <CartesianGrid stroke="rgba(255,255,255,0.02)" strokeDasharray="10 10" vertical={false} />

          <XAxis
            dataKey="x"
            type="number"
            domain={["auto", "auto"]}
            tickFormatter={formatTime}
            stroke="#334155"
            fontSize={11}
            fontWeight="bold"
            tickLine={false}
            axisLine={false}
            minTickGap={80}
          />

          <YAxis 
            domain={[21, 30]} 
            stroke="#334155"
            fontSize={11}
            fontWeight="bold"
            tickLine={false}
            axisLine={false}
            tickCount={6}
          />

          <Tooltip
            cursor={{ stroke: 'rgba(6, 182, 212, 0.2)', strokeWidth: 2 }}
            labelFormatter={(label) => formatTime(label)}
            contentStyle={{ 
              backgroundColor: 'rgba(15, 23, 42, 0.95)', 
              borderRadius: '24px', 
              border: '1px solid rgba(255, 255, 255, 0.1)', 
              boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
              backdropFilter: 'blur(20px)',
              padding: '16px'
            }}
            itemStyle={{ color: '#06B6D4', fontSize: '14px', fontWeight: 'bold' }}
            labelStyle={{ color: '#94A3B8', fontSize: '10px', marginBottom: '6px', fontWeight: 'black', textTransform: 'uppercase', letterSpacing: '0.1em' }}
          />

          <Area
            type="monotone"
            dataKey="value"
            stroke="url(#lineGradient)"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#fillGradient)"
            isAnimationActive={true}
            animationDuration={1500}
            animationEasing="cubic-bezier(0.4, 0, 0.2, 1)"
            dot={{ r: 4, fill: '#06B6D4', strokeWidth: 2, stroke: '#0F172A', fillOpacity: 1 }}
            activeDot={{ r: 6, fill: '#A855F7', strokeWidth: 2, stroke: '#FFFFFF', shadow: '0 0 15px rgba(168, 85, 247, 0.8)' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}