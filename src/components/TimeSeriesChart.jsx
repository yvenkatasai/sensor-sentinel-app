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
      <div className="flex items-center justify-center bg-white/2 backdrop-blur-md rounded-2xl h-[360px] border border-white/5">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-amber-500/20 border-t-amber-500 rounded-full animate-spin mx-auto" />
          <p className="text-gray-500 text-[10px] uppercase tracking-widest">Establishing Sensor Link...</p>
        </div>
      </div>
    );
  }

  const chartData = data.map((d) => ({
    x: d.time instanceof Date ? d.time.getTime() : new Date(d.time).getTime(),
    value: d.value,
  }));

  return (
    <div className="w-full relative h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="fillGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
            </linearGradient>
          </defs>
          
          <CartesianGrid stroke="rgba(255,255,255,0.03)" strokeDasharray="3 3" vertical={false} />

          <XAxis
            dataKey="x"
            type="number"
            domain={["auto", "auto"]}
            tickFormatter={formatTime}
            stroke="#4B5563"
            fontSize={10}
            tickLine={false}
            axisLine={false}
            minTickGap={60}
          />

          <YAxis 
            domain={[21, 30]} 
            stroke="#4B5563"
            fontSize={10}
            tickLine={false}
            axisLine={false}
            tickCount={6}
          />

          <Tooltip
            cursor={{ stroke: 'rgba(245, 158, 11, 0.2)', strokeWidth: 1 }}
            contentStyle={{ 
              backgroundColor: 'rgba(17, 24, 39, 0.95)', 
              borderRadius: '12px', 
              border: '1px solid rgba(255, 255, 255, 0.05)', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              backdropFilter: 'blur(10px)',
              padding: '12px'
            }}
            itemStyle={{ color: '#F59E0B', fontSize: '12px', fontWeight: 'bold' }}
            labelStyle={{ color: '#9CA3AF', fontSize: '10px', marginBottom: '4px' }}
          />

          <Area
            type="monotone"
            dataKey="value"
            stroke="#F59E0B"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#fillGradient)"
            isAnimationActive={true}
            animationDuration={800}
            animationEasing="ease-in-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}