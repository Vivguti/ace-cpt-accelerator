'use client';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { useTheme } from 'next-themes';

const data = [
  { subject: 'Exercise Sci', A: 80, fullMark: 100 },
  { subject: 'Anatomy', A: 65, fullMark: 100 },
  { subject: 'Assessment', A: 90, fullMark: 100 },
  { subject: 'Programming', A: 75, fullMark: 100 },
  { subject: 'Behavior', A: 85, fullMark: 100 },
  { subject: 'Special Pop', A: 60, fullMark: 100 },
  { subject: 'Professional', A: 95, fullMark: 100 },
];

export function CompetencyRadar() {
  const { theme } = useTheme();
  const textColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = theme === 'dark' ? '#334155' : '#e2e8f0';

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke={gridColor} />
          <PolarAngleAxis dataKey="subject" tick={{ fill: textColor, fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Score"
            dataKey="A"
            stroke="#00c4a7"
            fill="#00c4a7"
            fillOpacity={0.4}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: theme === 'dark' ? '#1e293b' : '#fff', borderColor: gridColor, borderRadius: '8px' }}
            itemStyle={{ color: '#00c4a7' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
