'use client';
import { useState } from 'react';
import type { Lesson } from '@/types';
import {
  Lightbulb, AlertTriangle, Brain, User, ClipboardCheck,
  PenLine, ChevronDown, ChevronUp, CheckCircle2, Circle,
  BookOpen, Table2, BarChart3
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { MermaidDiagram } from './MermaidDiagram';

function parseMarkdownTable(content: string) {
  const lines = content.trim().split('\n').filter(l => l.trim());
  if (lines.length < 2) return null;
  const headers = lines[0].split('|').map(h => h.trim()).filter(Boolean);
  // skip separator line
  const rows = lines.slice(2).map(line =>
    line.split('|').map(c => c.trim()).filter(Boolean)
  );
  return { headers, rows };
}

function TableSection({ content }: { content: string }) {
  const parsed = parseMarkdownTable(content);
  if (!parsed) return <pre className="text-sm">{content}</pre>;
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-primary/10">
            {parsed.headers.map((h, i) => (
              <th key={i} className="px-4 py-3 text-left font-semibold text-primary border-b border-border whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {parsed.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 0 ? 'bg-muted/30' : 'bg-transparent'}>
              {row.map((cell, ci) => (
                <td key={ci} className="px-4 py-3 border-b border-border/50 leading-relaxed">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ChecklistSection({ content }: { content: string }) {
  const items = content.split('\n').map(l => l.replace(/^[-•*]\s*/, '').trim()).filter(Boolean);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-start gap-3 cursor-pointer group"
          onClick={() => setChecked(prev => ({ ...prev, [i]: !prev[i] }))}
        >
          {checked[i]
            ? <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={20} />
            : <Circle className="text-muted-foreground shrink-0 mt-0.5 group-hover:text-primary transition-colors" size={20} />
          }
          <span className={`leading-relaxed ${checked[i] ? 'line-through text-muted-foreground' : ''}`}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function ReflectionSection({ content }: { content: string }) {
  const [answer, setAnswer] = useState('');
  return (
    <div className="space-y-4">
      <p className="text-lg leading-relaxed italic text-muted-foreground">{content}</p>
      <textarea
        value={answer}
        onChange={e => setAnswer(e.target.value)}
        placeholder="Write your reflection here..."
        rows={5}
        className="w-full rounded-xl border border-border bg-muted/30 p-4 text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground"
      />
      {answer.length > 0 && (
        <p className="text-xs text-muted-foreground">{answer.length} characters — saved locally</p>
      )}
    </div>
  );
}

interface SectionProps {
  type: string;
  title?: string;
  content: string;
  index: number;
}

function Section({ type, title, content, index }: SectionProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [read, setRead] = useState(false);

  const icons: Record<string, React.ReactNode> = {
    tip:        <Lightbulb    size={18} className="text-[#5C8A3C] shrink-0" />,
    warning:    <AlertTriangle size={18} className="text-[#B5651D] shrink-0" />,
    mnemonic:   <Brain        size={18} className="text-[#6B3A8A] shrink-0" />,
    example:    <User         size={18} className="text-primary shrink-0" />,
    quiz:       <ClipboardCheck size={18} className="text-primary shrink-0" />,
    reflection: <PenLine      size={18} className="text-[#a33030] shrink-0" />,
    diagram:    <BarChart3    size={18} className="text-primary shrink-0" />,
    table:      <Table2       size={18} className="text-[#3B2008] shrink-0" />,
    text:       <BookOpen     size={18} className="text-muted-foreground shrink-0" />,
    checklist:  <CheckCircle2 size={18} className="text-[#5C8A3C] shrink-0" />,
  };

  const sectionClass: Record<string, string> = {
    tip: 'section-tip rounded-xl p-6',
    warning: 'section-warning rounded-xl p-6',
    mnemonic: 'section-mnemonic rounded-xl p-6',
    example: 'section-example rounded-xl p-6',
    quiz: 'section-quiz rounded-xl p-6',
    diagram: 'py-2',
    text: 'text-section py-2',
    table: 'table-section py-2',
    checklist: 'glass-panel p-6',
    reflection: 'glass-panel border-rose-500/20 p-6',
  };

  return (
    <div className="space-y-3 scroll-mt-24" id={`section-${index}`}>
      {title && (
        <button
          onClick={() => setCollapsed(c => !c)}
          className="flex items-center gap-3 w-full text-left group"
        >
          {icons[type] || icons.text}
          <h3 className="text-xl font-semibold flex-1 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-2">
            {read && <CheckCircle2 size={16} className="text-primary" />}
            {collapsed
              ? <ChevronDown size={18} className="text-muted-foreground" />
              : <ChevronUp size={18} className="text-muted-foreground" />
            }
          </div>
        </button>
      )}

      {!collapsed && (
        <>
          <div className={sectionClass[type] || sectionClass.text}>
            {type === 'text' && (
              <div className="prose prose-slate dark:prose-invert max-w-none text-base leading-relaxed space-y-4">
                <ReactMarkdown remarkPlugins={[remarkMath, remarkGfm]} rehypePlugins={[rehypeKatex]}>{content}</ReactMarkdown>
              </div>
            )}
            {type === 'diagram' && (
              <MermaidDiagram chart={content} title={title} />
            )}
            {type === 'table' && <TableSection content={content} />}
            {(type === 'tip' || type === 'warning' || type === 'mnemonic' || type === 'example' || type === 'quiz') && (
              <div className="text-base leading-relaxed prose prose-slate dark:prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkMath, remarkGfm]} rehypePlugins={[rehypeKatex]}>{content}</ReactMarkdown>
              </div>
            )}
            {type === 'checklist' && <ChecklistSection content={content} />}
            {type === 'reflection' && <ReflectionSection content={content} />}
          </div>

          {title && (
            <button
              onClick={() => setRead(r => !r)}
              className={`flex items-center gap-2 text-xs font-medium transition-colors ${
                read ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              {read ? <CheckCircle2 size={14} /> : <Circle size={14} />}
              {read ? 'Marked as read' : 'Mark as read'}
            </button>
          )}
        </>
      )}
    </div>
  );
}

export function LessonViewer({ lesson }: { lesson: Lesson }) {
  const totalSections = lesson.sections.filter(s => s.title).length;
  const [readCount] = useState(0);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Lesson Header */}
      <div className="mb-10 pb-8 border-b border-border">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-3xl font-bold mb-2">{lesson.title}</h2>
            <p className="text-muted-foreground">
              Estimated study time: <span className="text-primary font-medium">{lesson.estimatedMinutes} minutes</span>
            </p>
          </div>
          {totalSections > 0 && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
              <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${(readCount / totalSections) * 100}%` }}
                />
              </div>
              <span>{readCount}/{totalSections} sections</span>
            </div>
          )}
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-10">
        {lesson.sections.map((section, idx) => (
          <Section
            key={idx}
            index={idx}
            type={section.type}
            title={section.title}
            content={section.content}
          />
        ))}
      </div>
    </div>
  );
}
