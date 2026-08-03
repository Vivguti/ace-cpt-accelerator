'use client';
import { usePathname } from 'next/navigation';
import { Search, Flame } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';

export function Header() {
  const pathname = usePathname();
  const { progress, mounted, getCompletedDaysCount } = useProgress();
  
  const pathParts = pathname.split('/').filter(Boolean);
  const breadcrumb = pathParts.length > 1 
    ? pathParts[pathParts.length - 1].replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    : 'Overview';

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-gray-200 dark:border-gray-800 bg-background/80 backdrop-blur-md sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold hidden sm:block">{breadcrumb}</h1>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input 
            type="text" 
            placeholder="Search concepts..." 
            className="pl-10 pr-4 py-2 bg-secondary rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary w-64 transition-all"
            disabled
          />
        </div>
        
        {mounted && (
          <div className="flex items-center gap-4">
            <div className="text-sm font-medium bg-secondary px-3 py-1.5 rounded-full">
              Day <span className="text-primary font-bold">{getCompletedDaysCount() + 1}</span> of 30
            </div>
            <div className="flex items-center gap-1.5 text-accent font-bold bg-accent/10 px-3 py-1.5 rounded-full">
              <Flame size={16} className="fill-accent" />
              {progress.streak} days
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
