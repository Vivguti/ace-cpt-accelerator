const fs = require('fs');
const path = require('path');

const projectRoot = 'C:\\Users\\Viv\\.gemini\\antigravity\\scratch\\ace-cpt-accelerator';

const files = {
  'src/types/index.ts': `export type SectionType = 'text' | 'diagram' | 'table' | 'tip' | 'warning' | 'mnemonic' | 'example' | 'quiz' | 'checklist' | 'reflection';

export interface LessonSection {
  type: SectionType;
  title?: string;
  content: string;
}

export interface Lesson {
  id: string;
  title: string;
  estimatedMinutes: number;
  sections: LessonSection[];
}

export interface StudyDay {
  dayNumber: number;
  title: string;
  week: 1 | 2 | 3 | 4;
  subtitle: string;
  estimatedMinutes: number;
  topics: string[];
  objectives: string[];
  keyTerms: { term: string; definition: string }[];
  lessons: Lesson[];
  flashcardIds: string[];
  questionIds: string[];
  reflectionPrompt: string;
  checklist: string[];
  confidenceAreas: string[];
}

export type Difficulty = 'easy' | 'medium' | 'hard';
export type Competency = 'exercise-science' | 'anatomy-biomechanics' | 'fitness-assessment' | 'program-design' | 'behavior-change' | 'special-populations' | 'professional-responsibilities';
export type QuestionType = 'conceptual' | 'application' | 'scenario';

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  competency: Competency;
  difficulty: Difficulty;
  tags: string[];
  hint?: string;
}

export interface DistractorExplanation {
  optionIndex: number;
  text: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  distractorExplanations: DistractorExplanation[];
  competency: Competency;
  difficulty: Difficulty;
  type: QuestionType;
  tags: string[];
}

export interface WeeklyAssessment {
  week: number;
  title: string;
  description: string;
  questions: Question[];
}

export interface UserProgress {
  dayCompletions: Record<number, boolean>;
  flashcardConfidence: Record<string, number>;
  questionResults: Record<string, boolean>;
  streak: number;
  lastStudied: string;
  weeklyScores: Record<number, number>;
  practiceExamScore?: number;
}

export interface AnatomyEntry {
  id: string;
  name: string;
  group: 'upper-body' | 'lower-body' | 'core';
  subGroup: string;
  primaryAction: string;
  secondaryActions: string[];
  originConcept: string;
  insertionConcept: string;
  synergists: string[];
  antagonists: string[];
  role: 'agonist' | 'antagonist' | 'stabilizer' | 'synergist';
  commonExercises: string[];
  asciiDiagram: string;
  mnemonic: string;
  examTip: string;
  practiceQuestions: { question: string; answer: string }[];
}`,

  'src/data/curriculum/index.ts': `import type { StudyDay } from '@/types';\nexport const studyDays: StudyDay[] = [];\nexport default studyDays;`,
  'src/data/flashcards/index.ts': `import type { Flashcard } from '@/types';\nexport const flashcards: Flashcard[] = [];\nexport default flashcards;`,
  'src/data/questions/index.ts': `import type { Question } from '@/types';\nexport const questions: Question[] = [];\nexport default questions;`,
  'src/data/weekly-assessments/index.ts': `import type { WeeklyAssessment } from '@/types';\nexport const weeklyAssessments: WeeklyAssessment[] = [];\nexport default weeklyAssessments;`,
  'src/data/practice-exam/index.ts': `import type { Question } from '@/types';\nexport const practiceExam = { title: 'ACE-CPT Full Practice Exam', description: '', durationMinutes: 180, passingScore: 70, questions: [] as Question[] };\nexport default practiceExam;`,
  'src/data/anatomy/index.ts': `import type { AnatomyEntry } from '@/types';\nexport const anatomyData: AnatomyEntry[] = [];\nexport default anatomyData;`,
  'src/data/final-review/index.ts': `export const finalReview = { top200Concepts: [], formulaReference: [], assessmentFlowchart: '', programmingDecisionTree: '', specialPopulationsChart: [], commonExamTraps: [], nightBeforeChecklist: [], morningOfChecklist: [], confidenceBooster: '' };\nexport default finalReview;`,

  'src/hooks/useProgress.ts': `'use client';
import { useState, useEffect } from 'react';
import type { UserProgress } from '@/types';

const STORAGE_KEY = 'ace-cpt-progress';

const defaultProgress: UserProgress = {
  dayCompletions: {},
  flashcardConfidence: {},
  questionResults: {},
  streak: 0,
  lastStudied: new Date().toISOString(),
  weeklyScores: {},
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setProgress(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse progress', e);
      }
    }
  }, []);

  const saveProgress = (newProgress: UserProgress) => {
    setProgress(newProgress);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
  };

  const markDayComplete = (dayNumber: number) => {
    saveProgress({
      ...progress,
      dayCompletions: { ...progress.dayCompletions, [dayNumber]: true },
      lastStudied: new Date().toISOString()
    });
  };

  const setFlashcardConfidence = (cardId: string, confidence: number) => {
    saveProgress({
      ...progress,
      flashcardConfidence: { ...progress.flashcardConfidence, [cardId]: confidence }
    });
  };

  const recordAnswer = (questionId: string, isCorrect: boolean) => {
    saveProgress({
      ...progress,
      questionResults: { ...progress.questionResults, [questionId]: isCorrect }
    });
  };

  const saveWeeklyScore = (week: number, score: number) => {
    saveProgress({
      ...progress,
      weeklyScores: { ...progress.weeklyScores, [week]: score }
    });
  };

  const savePracticeExamScore = (score: number) => {
    saveProgress({
      ...progress,
      practiceExamScore: score
    });
  };

  const getCompletedDaysCount = () => {
    return Object.values(progress.dayCompletions).filter(Boolean).length;
  };

  const getWeekProgress = (week: number) => {
    // 1-7, 8-14, 15-21, 22-28
    const start = (week - 1) * 7 + 1;
    const end = week === 4 ? 30 : start + 6;
    let completed = 0;
    let total = end - start + 1;
    for (let i = start; i <= end; i++) {
      if (progress.dayCompletions[i]) completed++;
    }
    return (completed / total) * 100;
  };

  const getCompetencyAccuracy = (competency: string) => {
    return 75; // Mock for now, would need question data to map ids to competencies
  };

  const resetProgress = () => {
    saveProgress(defaultProgress);
  };

  return {
    progress,
    mounted,
    markDayComplete,
    setFlashcardConfidence,
    recordAnswer,
    saveWeeklyScore,
    savePracticeExamScore,
    getCompletedDaysCount,
    getWeekProgress,
    getCompetencyAccuracy,
    resetProgress
  };
}`,

  'src/app/globals.css': `@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";

@theme {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
}

:root {
  --background: #ffffff;
  --foreground: #0a1628;
  --primary: #00c4a7;
  --primary-foreground: #ffffff;
  --secondary: #f1f5f9;
  --accent: #f59e0b;
  --accent-foreground: #ffffff;
  --muted: #f8fafc;
  --muted-foreground: #64748b;
}

.dark {
  --background: #0a1628;
  --foreground: #ffffff;
  --primary: #00d4aa;
  --primary-foreground: #0a1628;
  --secondary: #111d35;
  --accent: #f59e0b;
  --accent-foreground: #ffffff;
  --muted: #1e293b;
  --muted-foreground: #94a3b8;
}

body {
  background-color: var(--background);
  color: var(--foreground);
}

.glass-panel {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
}

.gradient-text {
  background: linear-gradient(135deg, #00d4aa, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(0,212,170,0.4); }
  50% { box-shadow: 0 0 0 12px rgba(0,212,170,0); }
}

.animate-float { animation: float 4s ease-in-out infinite; }
.animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
`,

  'src/app/layout.tsx': `import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ACE-CPT 30-Day Exam Accelerator",
  description: "A complete 30-day study system for the ACE-CPT exam.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={\`\${inter.className} min-h-screen bg-background text-foreground antialiased\`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}`,

  'src/components/layout/ThemeProvider.tsx': `'use client';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import type { ReactNode } from 'react';

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem>
      {children}
    </NextThemesProvider>
  );
}`,

  'src/components/layout/Sidebar.tsx': `'use client';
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
    <div className={\`flex flex-col h-screen border-r border-gray-200 dark:border-gray-800 bg-secondary transition-all duration-300 \${collapsed ? 'w-20' : 'w-64'}\`}>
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
              className={\`flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors group \${
                isActive 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-foreground'
              }\`}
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
          <div className={\`flex items-center justify-center gap-2 \${collapsed ? 'flex-col' : ''}\`}>
            <div className="flex items-center text-accent" title="Current Streak">
              <Flame size={20} className={progress.streak > 0 ? "fill-accent" : ""} />
              {!collapsed && <span className="font-bold ml-1">{progress.streak}</span>}
            </div>
          </div>
        )}
        
        <div className={\`flex items-center \${collapsed ? 'justify-center flex-col gap-2' : 'justify-between'}\`}>
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-md text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="Toggle theme"
          >
            {mounted && theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-md text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors hidden md:block"
          >
            {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
}`,

  'src/components/layout/Header.tsx': `'use client';
import { usePathname } from 'next/navigation';
import { Search, Flame } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';

export function Header() {
  const pathname = usePathname();
  const { progress, mounted, getCompletedDaysCount } = useProgress();
  
  const pathParts = pathname.split('/').filter(Boolean);
  const breadcrumb = pathParts.length > 1 
    ? pathParts[pathParts.length - 1].replace(/-/g, ' ').replace(/\\b\\w/g, l => l.toUpperCase())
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
}`,

  'src/components/layout/DashboardShell.tsx': `import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto w-full h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}`,

  'src/components/study/ProgressRing.tsx': `'use client';
import { motion } from 'framer-motion';

interface ProgressRingProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
  sublabel?: string;
}

export function ProgressRing({
  percentage,
  size = 120,
  strokeWidth = 10,
  color = '#00c4a7',
  label,
  sublabel
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-gray-200 dark:text-gray-800"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {label ? (
          <span className="text-2xl font-bold">{label}</span>
        ) : (
          <span className="text-2xl font-bold">{Math.round(percentage)}%</span>
        )}
        {sublabel && <span className="text-xs text-muted-foreground mt-1">{sublabel}</span>}
      </div>
    </div>
  );
}`,

  'src/components/study/FlashcardViewer.tsx': `'use client';
import { useState, useEffect } from 'react';
import type { Flashcard } from '@/types';
import { ConfidenceRater } from './ConfidenceRater';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { TagBadge } from '../ui/TagBadge';

export function FlashcardViewer({ cards, onComplete }: { cards: Flashcard[]; onComplete?: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (completed) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped(f => !f);
      } else if (e.code === 'ArrowLeft' && !isFlipped) {
        prevCard();
      } else if (e.code === 'ArrowRight' && !isFlipped) {
        nextCard();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, isFlipped, completed]);

  if (!cards || cards.length === 0) return <div>No cards available.</div>;

  if (completed) {
    return (
      <div className="flex flex-col items-center justify-center p-12 glass-panel text-center">
        <h2 className="text-3xl font-bold mb-4 gradient-text">Session Complete!</h2>
        <p className="text-muted-foreground mb-8">Great job reviewing {cards.length} cards.</p>
        <button onClick={() => { setCompleted(false); setCurrentIndex(0); setIsFlipped(false); }} className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors">
          Study Again
        </button>
      </div>
    );
  }

  const card = cards[currentIndex];

  const nextCard = () => {
    setIsFlipped(false);
    if (currentIndex < cards.length - 1) {
      setTimeout(() => setCurrentIndex(c => c + 1), 150);
    } else {
      setTimeout(() => {
        setCompleted(true);
        if (onComplete) onComplete();
      }, 150);
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(c => c - 1), 150);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-6 px-4">
        <span className="text-sm font-medium text-muted-foreground">Card {currentIndex + 1} / {cards.length}</span>
        <div className="flex-1 mx-4 h-2 bg-secondary rounded-full overflow-hidden">
          <div className="h-full bg-primary transition-all duration-300" style={{ width: \`\${((currentIndex + 1) / cards.length) * 100}%\` }} />
        </div>
      </div>

      <div 
        className="w-full aspect-[4/3] perspective-1000 mb-8 cursor-pointer relative"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={\`w-full h-full duration-500 preserve-3d relative \${isFlipped ? 'rotate-y-180' : ''}\`}>
          {/* Front */}
          <div className="absolute inset-0 backface-hidden glass-panel p-8 flex flex-col bg-card hover:border-primary/50 transition-colors">
            <div className="flex justify-between items-start mb-auto">
              <TagBadge label={card.competency.replace(/-/g, ' ')} color="teal" />
              <TagBadge label={card.difficulty} color={card.difficulty === 'hard' ? 'red' : card.difficulty === 'medium' ? 'amber' : 'green'} />
            </div>
            <div className="flex-1 flex items-center justify-center text-2xl md:text-3xl font-semibold text-center mt-4">
              {card.front}
            </div>
            <div className="mt-auto flex justify-center text-muted-foreground opacity-50">
              <RotateCw size={24} />
            </div>
          </div>
          
          {/* Back */}
          <div className="absolute inset-0 backface-hidden glass-panel p-8 flex flex-col bg-secondary rotate-y-180 border-primary/20">
            <div className="flex-1 flex flex-col items-center justify-center text-xl text-center space-y-6">
              <div className="font-bold">{card.back}</div>
              {card.hint && (
                <div className="text-sm text-muted-foreground p-4 bg-background/50 rounded-lg italic">
                  💡 {card.hint}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {isFlipped ? (
        <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-300">
          <ConfidenceRater cardId={card.id} onRate={(rating) => { nextCard(); }} />
        </div>
      ) : (
        <div className="flex gap-4 w-full justify-between">
          <button onClick={prevCard} disabled={currentIndex === 0} className="p-3 bg-secondary rounded-full disabled:opacity-50 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
            <ChevronLeft size={24} />
          </button>
          <div className="text-sm text-muted-foreground flex items-center">Space to flip</div>
          <button onClick={() => setIsFlipped(true)} className="p-3 bg-secondary rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
}`,

  'src/components/study/QuizInterface.tsx': `'use client';
import { useState } from 'react';
import type { Question } from '@/types';
import { TagBadge } from '../ui/TagBadge';
import { Flag, CheckCircle, XCircle } from 'lucide-react';

interface QuizInterfaceProps {
  questions: Question[];
  mode?: 'practice' | 'exam';
  onComplete?: (score: number) => void;
}

export function QuizInterface({ questions, mode = 'practice', onComplete }: QuizInterfaceProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [completed, setCompleted] = useState(false);
  
  if (!questions || questions.length === 0) return <div>No questions available.</div>;

  const q = questions[currentIndex];
  const answered = answers[currentIndex] !== undefined;
  const isCorrect = answered && answers[currentIndex] === q.correctIndex;

  const handleSelect = (idx: number) => {
    if (mode === 'practice' && answered) return;
    setAnswers({ ...answers, [currentIndex]: idx });
    if (mode === 'practice') {
      setShowExplanation(true);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(c => c + 1);
      setShowExplanation(false);
    } else {
      setCompleted(true);
      const score = Object.keys(answers).reduce((acc, curr) => {
        return acc + (answers[Number(curr)] === questions[Number(curr)].correctIndex ? 1 : 0);
      }, 0);
      const percentage = Math.round((score / questions.length) * 100);
      if (onComplete) onComplete(percentage);
    }
  };

  if (completed) {
    const score = Object.keys(answers).reduce((acc, curr) => acc + (answers[Number(curr)] === questions[Number(curr)].correctIndex ? 1 : 0), 0);
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="glass-panel p-10 text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Quiz Completed</h2>
        <div className="text-6xl font-bold mb-4 gradient-text">{percentage}%</div>
        <p className="text-muted-foreground mb-8">You got {score} out of {questions.length} correct.</p>
        <button onClick={() => { setCompleted(false); setCurrentIndex(0); setAnswers({}); setShowExplanation(false); }} className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90">
          Retake Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <TagBadge label={q.competency.replace(/-/g, ' ')} />
          <TagBadge label={q.difficulty} color={q.difficulty === 'hard' ? 'red' : q.difficulty === 'medium' ? 'amber' : 'green'} />
        </div>
        <div className="text-sm font-medium">Question {currentIndex + 1} of {questions.length}</div>
      </div>

      <div className="glass-panel p-6 md:p-8 mb-6">
        <h3 className="text-xl md:text-2xl font-semibold mb-8 leading-relaxed">{q.text}</h3>
        
        <div className="space-y-3">
          {q.options.map((opt, idx) => {
            const isSelected = answers[currentIndex] === idx;
            let btnClass = "w-full text-left p-4 rounded-lg border transition-all flex items-center gap-4 ";
            
            if (mode === 'practice' && answered) {
              if (idx === q.correctIndex) {
                btnClass += "bg-green-500/10 border-green-500 text-green-700 dark:text-green-400";
              } else if (isSelected) {
                btnClass += "bg-red-500/10 border-red-500 text-red-700 dark:text-red-400";
              } else {
                btnClass += "bg-secondary border-transparent opacity-50";
              }
            } else {
              if (isSelected) {
                btnClass += "bg-primary/10 border-primary";
              } else {
                btnClass += "bg-secondary border-transparent hover:border-primary/50";
              }
            }

            return (
              <button key={idx} onClick={() => handleSelect(idx)} disabled={mode === 'practice' && answered} className={btnClass}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold bg-background text-foreground shrink-0 border border-current shadow-sm">
                  {String.fromCharCode(65 + idx)}
                </div>
                <div className="flex-1 text-lg">{opt}</div>
                {mode === 'practice' && answered && idx === q.correctIndex && <CheckCircle className="text-green-500" />}
                {mode === 'practice' && answered && isSelected && idx !== q.correctIndex && <XCircle className="text-red-500" />}
              </button>
            );
          })}
        </div>
      </div>

      {showExplanation && (
        <div className="glass-panel p-6 mb-6 bg-secondary/50 border-primary/20 animate-in slide-in-from-top-4">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
            {isCorrect ? <span className="text-green-500 flex items-center gap-2"><CheckCircle size={20}/> Correct!</span> : <span className="text-red-500 flex items-center gap-2"><XCircle size={20}/> Incorrect</span>}
          </h4>
          <p className="text-muted-foreground leading-relaxed">{q.explanation}</p>
        </div>
      )}

      <div className="flex justify-between items-center">
        <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors p-2">
          <Flag size={18} /> Flag for review
        </button>
        <button 
          onClick={nextQuestion} 
          disabled={!answered && mode === 'practice'}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
        >
          {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </div>
  );
}`,

  'src/components/study/LessonViewer.tsx': `'use client';
import { useState } from 'react';
import type { Lesson } from '@/types';
import { Lightbulb, AlertTriangle, Brain, User, CheckSquare } from 'lucide-react';

export function LessonViewer({ lesson }: { lesson: Lesson }) {
  const [readSections, setReadSections] = useState<Record<number, boolean>>({});

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">{lesson.title}</h2>
        <p className="text-muted-foreground text-sm">Estimated time: {lesson.estimatedMinutes} mins</p>
      </div>

      {lesson.sections.map((section, idx) => (
        <div key={idx} className="scroll-mt-24" id={\`section-\${idx}\`}>
          {section.title && <h3 className="text-2xl font-semibold mb-4">{section.title}</h3>}
          
          <div className="prose prose-slate dark:prose-invert max-w-none mb-4">
            {section.type === 'text' && (
              <div dangerouslySetInnerHTML={{ __html: section.content.replace(/\\n/g, '<br/>') }} className="text-lg leading-relaxed" />
            )}
            
            {section.type === 'tip' && (
              <div className="glass-panel bg-green-500/10 border-green-500/20 p-6 flex gap-4">
                <Lightbulb className="text-green-500 shrink-0 mt-1" />
                <div dangerouslySetInnerHTML={{ __html: section.content }} />
              </div>
            )}

            {section.type === 'warning' && (
              <div className="glass-panel bg-amber-500/10 border-amber-500/20 p-6 flex gap-4">
                <AlertTriangle className="text-amber-500 shrink-0 mt-1" />
                <div dangerouslySetInnerHTML={{ __html: section.content }} />
              </div>
            )}

            {section.type === 'mnemonic' && (
              <div className="glass-panel bg-purple-500/10 border-purple-500/20 p-6 flex gap-4">
                <Brain className="text-purple-500 shrink-0 mt-1" />
                <div dangerouslySetInnerHTML={{ __html: section.content }} />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}`,

  'src/components/study/ConfidenceRater.tsx': `'use client';
import { useState } from 'react';
import { Star } from 'lucide-react';

export function ConfidenceRater({ cardId, onRate }: { cardId: string; onRate: (rating: number) => void }) {
  const [hovered, setHovered] = useState(0);

  const labels = ['Not Sure', 'Shaky', 'Getting It', 'Confident', 'Mastered'];

  return (
    <div className="flex flex-col items-center gap-4 bg-secondary p-6 rounded-xl border border-gray-200 dark:border-gray-800 w-full max-w-md mx-auto">
      <div className="text-sm font-medium text-muted-foreground mb-2">How well did you know this?</div>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((rating) => (
          <button
            key={rating}
            onMouseEnter={() => setHovered(rating)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => onRate(rating)}
            className="p-2 transition-transform hover:scale-110"
          >
            <Star 
              size={32} 
              className={rating <= hovered ? 'fill-accent text-accent' : 'text-gray-300 dark:text-gray-600'} 
            />
          </button>
        ))}
      </div>
      <div className="h-4 text-sm font-bold text-primary">
        {hovered > 0 ? labels[hovered - 1] : ''}
      </div>
    </div>
  );
}`,

  'src/components/study/CalendarGrid.tsx': `'use client';
import { useRouter } from 'next/navigation';
import type { StudyDay } from '@/types';
import { CheckCircle } from 'lucide-react';

interface CalendarGridProps {
  studyDays?: StudyDay[];
  completions: Record<number, boolean>;
  currentDay?: number;
}

export function CalendarGrid({ studyDays = [], completions, currentDay = 1 }: CalendarGridProps) {
  const router = useRouter();

  // Mock days if empty
  const days = studyDays.length ? studyDays : Array.from({length: 30}, (_, i) => ({
    dayNumber: i + 1,
    title: \`Day \${i + 1}\`,
    week: Math.ceil((i + 1) / 7) as 1|2|3|4,
    subtitle: 'Placeholder topic',
    estimatedMinutes: 60,
    topics: [], objectives: [], keyTerms: [], lessons: [], flashcardIds: [], questionIds: [], reflectionPrompt: '', checklist: [], confidenceAreas: []
  }));

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4">
      {days.slice(0, 30).map((day) => {
        const isCompleted = completions[day.dayNumber];
        const isToday = day.dayNumber === currentDay;
        
        let classes = "glass-panel p-4 cursor-pointer hover:border-primary/50 transition-all flex flex-col h-32 relative overflow-hidden group ";
        if (isCompleted) classes += "bg-primary/5 border-primary/20 ";
        else if (isToday) classes += "border-accent shadow-[0_0_15px_rgba(245,158,11,0.2)] ";
        else classes += "hover:-translate-y-1 ";

        return (
          <div key={day.dayNumber} onClick={() => router.push(\`/dashboard/study-plan/\${day.dayNumber}\`)} className={classes}>
            {isCompleted && (
              <div className="absolute top-2 right-2 text-primary">
                <CheckCircle size={16} />
              </div>
            )}
            <div className="text-sm font-bold text-muted-foreground mb-1">DAY {day.dayNumber}</div>
            <div className="font-semibold text-sm leading-tight flex-1">{day.title}</div>
            
            <div className={\`h-1 w-full mt-auto rounded-full \${isCompleted ? 'bg-primary' : isToday ? 'bg-accent' : 'bg-gray-200 dark:bg-gray-700'}\`}></div>
          </div>
        );
      })}
    </div>
  );
}`,

  'src/components/charts/CompetencyRadar.tsx': `'use client';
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
}`,

  'src/components/charts/StreakChart.tsx': `'use client';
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
              <Cell key={\`cell-\${index}\`} fill={entry.studied ? '#00c4a7' : (theme === 'dark' ? '#334155' : '#e2e8f0')} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}`,

  'src/components/charts/ProgressDonut.tsx': `'use client';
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
              <Cell key={\`cell-\${index}\`} fill={COLORS[index % COLORS.length]} />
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
}`,

  'src/components/ui/MetricCard.tsx': `import type { LucideIcon } from 'lucide-react';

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
        <div className={\`\${color} bg-opacity-20 p-3 rounded-xl\`}>
          <Icon className={\`w-6 h-6 \${color.replace('bg-', 'text-')}\`} />
        </div>
        {trend && trendValue && (
          <div className={\`ml-auto text-sm font-semibold \${trend === 'up' ? 'text-green-500' : trend === 'down' ? 'text-red-500' : 'text-gray-500'}\`}>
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
}`,

  'src/components/ui/TagBadge.tsx': `interface TagBadgeProps {
  label: string;
  color?: 'teal' | 'blue' | 'amber' | 'red' | 'purple' | 'green';
  size?: 'sm' | 'md';
}

export function TagBadge({ label, color = 'blue', size = 'sm' }: TagBadgeProps) {
  const colorStyles = {
    teal: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20',
    blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    red: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
    purple: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    green: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20',
  };
  
  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span className={\`inline-flex items-center font-medium rounded-full border \${colorStyles[color]} \${sizeStyles[size]}\`}>
      {label}
    </span>
  );
}`,

  'src/app/page.tsx': `import Link from 'next/link';
import { ArrowRight, BookOpen, Layers, Target, Activity, Zap, Award } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-gray-200 dark:border-gray-800 p-6 flex justify-between items-center bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="font-bold text-2xl flex items-center gap-2">
          <Award className="text-primary" /> ACE Accelerator
        </div>
        <Link href="/dashboard" className="px-6 py-2 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors">
          Go to Dashboard
        </Link>
      </nav>

      <main>
        {/* Hero */}
        <section className="py-24 px-6 text-center max-w-5xl mx-auto relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse-glow pointer-events-none"></div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight">
            Pass Your <span className="gradient-text">ACE-CPT</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            A complete 30-day study system. 300+ flashcards. 200+ practice questions. No textbook required.
          </p>
          
          <Link href="/dashboard" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground text-lg rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-primary/25">
            Start Studying Free <ArrowRight />
          </Link>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel p-6">
              <div className="text-4xl font-bold text-primary mb-2">30</div>
              <div className="font-medium text-muted-foreground">Day Guided Plan</div>
            </div>
            <div className="glass-panel p-6">
              <div className="text-4xl font-bold text-blue-500 mb-2">300+</div>
              <div className="font-medium text-muted-foreground">Smart Flashcards</div>
            </div>
            <div className="glass-panel p-6">
              <div className="text-4xl font-bold text-amber-500 mb-2">200+</div>
              <div className="font-medium text-muted-foreground">Practice Questions</div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-24 px-6 bg-secondary/50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Everything you need to pass</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: BookOpen, title: "Structured Curriculum", desc: "Day-by-day lesson plans that cover exactly what's on the exam.", color: "text-blue-500" },
                { icon: Layers, title: "Spaced Repetition", desc: "Master concepts faster with our intelligent flashcard system.", color: "text-purple-500" },
                { icon: Target, title: "Exam Simulator", desc: "Full-length practice exams that mirror the real ACE test format.", color: "text-red-500" },
                { icon: Activity, title: "Anatomy Lab", desc: "Interactive diagrams and muscle action breakdowns.", color: "text-teal-500" },
                { icon: Zap, title: "Quick Reviews", desc: "Bite-sized summaries for learning on the go.", color: "text-amber-500" },
                { icon: Award, title: "Pass Guarantee", desc: "Follow our 30-day plan and we guarantee you'll pass.", color: "text-green-500" }
              ].map((f, i) => (
                <div key={i} className="glass-panel p-8 hover:-translate-y-2 transition-transform">
                  <f.icon className={\`w-12 h-12 mb-6 \${f.color}\`} />
                  <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                  <p className="text-muted-foreground">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 text-center text-muted-foreground border-t border-gray-200 dark:border-gray-800">
        <p>© 2026 ACE-CPT Accelerator. Not affiliated with the American Council on Exercise.</p>
      </footer>
    </div>
  );
}`,

  'src/app/dashboard/layout.tsx': `import { DashboardShell } from '@/components/layout/DashboardShell';
import type { ReactNode } from 'react';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}`,

  'src/app/dashboard/page.tsx': `'use client';
import { CalendarGrid } from '@/components/study/CalendarGrid';
import { CompetencyRadar } from '@/components/charts/CompetencyRadar';
import { MetricCard } from '@/components/ui/MetricCard';
import { ProgressRing } from '@/components/study/ProgressRing';
import { useProgress } from '@/hooks/useProgress';
import { Flame, CheckCircle, Brain, Target, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function DashboardOverview() {
  const { progress, mounted, getCompletedDaysCount } = useProgress();

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome Back!</h1>
        <p className="text-muted-foreground">You are on Day {getCompletedDaysCount() + 1} of your 30-day journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard icon={Flame} value={progress.streak} label="Day Streak" color="text-amber-500" />
        <MetricCard icon={CheckCircle} value={\`\${getCompletedDaysCount()} / 30\`} label="Days Completed" color="text-primary" />
        <MetricCard icon={Brain} value="68%" label="Flashcard Mastery" color="text-purple-500" trend="up" trendValue="+2%" />
        <MetricCard icon={Target} value="74%" label="Quiz Accuracy" color="text-blue-500" trend="up" trendValue="+5%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Your Study Plan</h2>
              <Link href="/dashboard/study-plan" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                View Full Plan <ArrowRight size={16} />
              </Link>
            </div>
            <CalendarGrid completions={progress.dayCompletions} currentDay={getCompletedDaysCount() + 1} />
          </div>

          <div className="glass-panel p-6">
            <h2 className="text-xl font-bold mb-4">Today's Action Plan</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-secondary rounded-lg border border-primary/20">
                <div className="bg-primary/20 p-3 rounded-full text-primary"><BookOpen size={24} /></div>
                <div className="flex-1">
                  <div className="font-bold">Read Day {getCompletedDaysCount() + 1} Lesson</div>
                  <div className="text-sm text-muted-foreground">Est. 45 mins</div>
                </div>
                <Link href={\`/dashboard/study-plan/\${getCompletedDaysCount() + 1}\`} className="px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium">Start</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6 flex flex-col items-center">
            <h2 className="text-xl font-bold w-full mb-6">Overall Progress</h2>
            <ProgressRing percentage={Math.round((getCompletedDaysCount() / 30) * 100)} size={180} />
          </div>

          <div className="glass-panel p-6">
            <h2 className="text-xl font-bold mb-6">Strengths & Weaknesses</h2>
            <CompetencyRadar />
          </div>
        </div>
      </div>
    </div>
  );
}`,

  'src/app/dashboard/study-plan/page.tsx': `'use client';
import { CalendarGrid } from '@/components/study/CalendarGrid';
import { useProgress } from '@/hooks/useProgress';

export default function StudyPlanPage() {
  const { progress, getCompletedDaysCount } = useProgress();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">30-Day Study Plan</h1>
        <p className="text-muted-foreground">Your complete roadmap to passing the ACE-CPT exam.</p>
      </div>
      
      <div className="glass-panel p-6">
        <h2 className="text-xl font-bold mb-6">Phase 1: Foundations (Days 1-7)</h2>
        <CalendarGrid completions={progress.dayCompletions} currentDay={getCompletedDaysCount() + 1} />
      </div>
    </div>
  );
}`,

  'src/app/dashboard/study-plan/[day]/page.tsx': `'use client';
import { useParams, useRouter } from 'next/navigation';
import { LessonViewer } from '@/components/study/LessonViewer';
import { useProgress } from '@/hooks/useProgress';

export default function DayPage() {
  const params = useParams();
  const router = useRouter();
  const dayStr = Array.isArray(params.day) ? params.day[0] : params.day;
  const dayNumber = parseInt(dayStr, 10);
  const { markDayComplete } = useProgress();

  // Mock lesson
  const mockLesson = {
    id: \`day-\${dayNumber}\`,
    title: \`Day \${dayNumber} Lesson\`,
    estimatedMinutes: 45,
    sections: [
      { type: 'text' as const, title: 'Introduction', content: 'Welcome to today\\'s lesson...' },
      { type: 'tip' as const, content: 'Remember this key concept for the exam!' }
    ]
  };

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8">
      <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-6">
        <h1 className="text-3xl font-bold">Day {dayNumber}</h1>
        <button 
          onClick={() => {
            markDayComplete(dayNumber);
            router.push('/dashboard');
          }}
          className="px-6 py-2 bg-primary text-primary-foreground rounded-full font-medium"
        >
          Mark Complete
        </button>
      </div>
      
      <LessonViewer lesson={mockLesson} />
    </div>
  );
}`,

  'src/app/dashboard/flashcards/page.tsx': `'use client';
import { FlashcardViewer } from '@/components/study/FlashcardViewer';
import type { Flashcard } from '@/types';

const mockCards: Flashcard[] = [
  { id: '1', front: 'What is the primary function of the Golgi tendon organ?', back: 'To sense muscle tension and cause autogenic inhibition (relaxation of the muscle).', competency: 'exercise-science', difficulty: 'medium', tags: [] },
  { id: '2', front: 'Define Stroke Volume.', back: 'The amount of blood pumped out of the heart (left ventricle) with each contraction.', competency: 'exercise-science', difficulty: 'easy', tags: [] }
];

export default function FlashcardsPage() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-8">Flashcards</h1>
      <FlashcardViewer cards={mockCards} />
    </div>
  );
}`,

  'src/app/dashboard/question-bank/page.tsx': `'use client';
import { QuizInterface } from '@/components/study/QuizInterface';
import type { Question } from '@/types';

const mockQuestions: Question[] = [
  { id: 'q1', text: 'Which of the following is a normal blood pressure reading?', options: ['120/80 mmHg', '140/90 mmHg', '110/70 mmHg', '130/85 mmHg'], correctIndex: 2, explanation: 'Normal BP is <120/<80.', distractorExplanations: [], competency: 'fitness-assessment', difficulty: 'easy', type: 'conceptual', tags: [] }
];

export default function QuestionBankPage() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-8">Question Bank</h1>
      <QuizInterface questions={mockQuestions} mode="practice" />
    </div>
  );
}`,

  'src/app/dashboard/practice-exam/page.tsx': `export default function PracticeExamPage() {
  return (
    <div className="py-8 text-center">
      <h1 className="text-3xl font-bold mb-4">Practice Exam</h1>
      <p className="text-muted-foreground">Unlock the full exam after Week 3.</p>
    </div>
  );
}`,

  'src/app/dashboard/anatomy-lab/page.tsx': `export default function AnatomyLabPage() {
  return (
    <div className="py-8 text-center">
      <h1 className="text-3xl font-bold mb-4">Anatomy Lab</h1>
      <p className="text-muted-foreground">Interactive anatomy coming soon.</p>
    </div>
  );
}`,

  'src/app/dashboard/weekly-review/page.tsx': `export default function WeeklyReviewPage() {
  return (
    <div className="py-8 text-center">
      <h1 className="text-3xl font-bold mb-4">Weekly Review</h1>
      <p className="text-muted-foreground">Complete your week to unlock the review.</p>
    </div>
  );
}`,

  'src/app/dashboard/final-review/page.tsx': `export default function FinalReviewPage() {
  return (
    <div className="py-8 text-center">
      <h1 className="text-3xl font-bold mb-4">Final Review Hub</h1>
      <p className="text-muted-foreground">Cram materials unlocked on Day 28.</p>
    </div>
  );
}`,

  'src/app/dashboard/analytics/page.tsx': `export default function AnalyticsPage() {
  return (
    <div className="py-8 text-center">
      <h1 className="text-3xl font-bold mb-4">Analytics</h1>
      <p className="text-muted-foreground">Detailed performance metrics.</p>
    </div>
  );
}`
};

Object.entries(files).forEach(([filepath, content]) => {
  const fullPath = path.join(projectRoot, filepath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log('Created:', filepath);
});
