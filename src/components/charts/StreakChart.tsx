'use client';
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, Cell } from 'recharts';
import { useTheme } from 'next-themes';

const data = Array.from({length: 14}).map((_, i) => ({
  day: i + 1,
  studied: Math.random() > 0.3
}));

export function StreakChart() {
  const { theme } = useTheme();
  
  return (
    <div className="w-full h-[200px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <XAxis dataKey="day" tick={false} axisLine={false} />
          <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ display: 'none' }} />
          <Bar dataKey="studied" radius={[4, 4, 4, 4]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.studied ? '#00c4a7' : (theme === 'dark' ? '#334155' : '#e2e8f0')} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
