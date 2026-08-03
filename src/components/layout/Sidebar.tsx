'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  GraduationCap, LayoutDashboard, BookOpen, Layers, 
  HelpCircle, ClipboardList, Activity, BarChart2, Star, TrendingUp, Flame, Moon, Sun, PanelLeftClose, PanelLeftOpen 
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useProgress } from '@/hooks/useProgress';

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { progress, mounted } = useProgress();

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Study Plan', href: '/dashboard/study-plan', icon: BookOpen },
    { name: 'Flashcards', href: '/dashboard/flashcards', icon: Layers },
    { name: 'Question Bank', href: '/dashboard/question-bank', icon: HelpCircle },
    { name: 'Practice Exam', href: '/dashboard/practice-exam', icon: ClipboardList },
    { name: 'Anatomy Lab', href: '/dashboard/anatomy-lab', icon: Activity },
    { name: 'Weekly Review', href: '/dashboard/weekly-review', icon: BarChart2 },
    { name: 'Final Review', href: '/dashboard/final-review', icon: Star },
    { name: 'Analytics', href: '/dashboard/analytics', icon: TrendingUp },
  ];

  return (
    <div className={`flex flex-col h-screen border-r border-gray-200 dark:border-gray-800 bg-secondary transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      <div className="flex items-center justify-between p-4 h-16 border-b border-gray-200 dark:border-gray-800">
        <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden">
          <div className="flex-shrink-0 text-primary">
            <GraduationCap size={28} />
          </div>
          {!collapsed && <span className="font-bold text-lg whitespace-nowrap">ACE Accelerator</span>}
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/dashboard');
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors group ${
                isActive 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-secondary-foreground'
              }`}
              title={collapsed ? item.name : undefined}
            >
              <item.icon size={20} className="flex-shrink-0" />
              {!collapsed && <span className="font-medium whitespace-nowrap">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-800 flex flex-col gap-4">
        {mounted && (
          <div className={`flex items-center justify-center gap-2 ${collapsed ? 'flex-col' : ''}`}>
            <div className="flex items-center text-accent" title="Current Streak">
              <Flame size={20} className={progress.streak > 0 ? "fill-accent" : ""} />
              {!collapsed && <span className="font-bold ml-1">{progress.streak}</span>}
            </div>
          </div>
        )}
        
        <div className={`flex items-center ${collapsed ? 'justify-center flex-col gap-2' : 'justify-between'}`}>
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-md text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-secondary-foreground transition-colors"
            title="Toggle theme"
          >
            {mounted && theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-md text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-secondary-foreground transition-colors hidden md:block"
          >
            {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
}
