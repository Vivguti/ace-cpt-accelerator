import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  icon: LucideIcon;
  value: string | number;
  label: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  color?: string;
}

export function MetricCard({ icon: Icon, value, label, trend, trendValue, color = 'bg-primary' }: MetricCardProps) {
  return (
    <div className="glass-panel p-6 flex flex-col h-full hover:-translate-y-1 transition-transform cursor-default">
      <div className="flex items-center gap-4 mb-4">
        <div className={`${color} bg-opacity-20 p-3 rounded-xl`}>
          <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
        </div>
        {trend && trendValue && (
          <div className={`ml-auto text-sm font-semibold ${trend === 'up' ? 'text-green-500' : trend === 'down' ? 'text-red-500' : 'text-gray-500'}`}>
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '•'} {trendValue}
          </div>
        )}
      </div>
      <div>
        <div className="text-3xl font-bold mb-1">{value}</div>
        <div className="text-sm font-medium text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}
