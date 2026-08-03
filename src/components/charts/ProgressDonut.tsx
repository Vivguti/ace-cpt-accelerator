'use client';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useTheme } from 'next-themes';

export function ProgressDonut({ completed = 12, total = 30 }: { completed?: number, total?: number }) {
  const { theme } = useTheme();
  
  const data = [
    { name: 'Completed', value: completed },
    { name: 'Remaining', value: total - completed },
  ];
  
  const COLORS = ['#00c4a7', theme === 'dark' ? '#1e293b' : '#f1f5f9'];

  return (
    <div className="w-full h-[200px] relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            startAngle={90}
            endAngle={-270}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold">{Math.round((completed/total)*100)}%</span>
        <span className="text-xs text-muted-foreground">Done</span>
      </div>
    </div>
  );
}
