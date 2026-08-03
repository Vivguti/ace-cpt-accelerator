const fs = require('fs');
const path = require('path');

// Map of colour classes to replace -> replacement
const REPLACEMENTS = [
  // Blue -> dark brown
  [/\btext-blue-[0-9]+\b/g, 'text-[#3B2008]'],
  [/\bbg-blue-[0-9]+\/[0-9]+\b/g, 'bg-primary/10'],
  [/\bborder-blue-[0-9]+\/[0-9]+\b/g, 'border-primary/20'],
  // Teal / cyan -> primary (dark brown)
  [/\btext-teal-[0-9]+\b/g, 'text-primary'],
  [/\btext-cyan-[0-9]+\b/g, 'text-primary'],
  [/\bbg-teal-[0-9]+\/[0-9]+\b/g, 'bg-primary/10'],
  // Indigo -> dark brown
  [/\btext-indigo-[0-9]+\b/g, 'text-[#3B2008]'],
  // Purple -> keep as muted brown accent
  [/\btext-purple-[0-9]+\b/g, 'text-[#6B3A8A]'],
  // Green success (keep — it's semantic) — only swap non-semantic uses
  // We'll leave green-500 for correct answer feedback
];

const FILES = [
  'src/app/dashboard/analytics/page.tsx',
  'src/app/dashboard/final-review/page.tsx',
  'src/app/dashboard/practice-exam/page.tsx',
  'src/app/dashboard/question-bank/page.tsx',
  'src/app/dashboard/anatomy-lab/page.tsx',
  'src/components/study/LessonViewer.tsx',
  'src/components/study/MermaidDiagram.tsx',
  'src/components/ui/TagBadge.tsx',
  'src/components/ui/MetricCard.tsx',
];

FILES.forEach(rel => {
  const p = path.join(__dirname, rel);
  if (!fs.existsSync(p)) return;
  let src = fs.readFileSync(p, 'utf8');
  let changed = false;
  REPLACEMENTS.forEach(([pattern, replacement]) => {
    const updated = src.replace(pattern, replacement);
    if (updated !== src) { src = updated; changed = true; }
  });
  if (changed) {
    fs.writeFileSync(p, src);
    console.log('✅ Fixed:', rel);
  } else {
    console.log('⬛ Clean:', rel);
  }
});
console.log('Done.');
