const fs = require('fs');

const files = [
  'src/app/dashboard/analytics/page.tsx',
  'src/app/dashboard/final-review/page.tsx',
  'src/app/dashboard/practice-exam/page.tsx',
  'src/app/dashboard/question-bank/page.tsx',
  'src/components/study/LessonViewer.tsx'
];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/-blue-/g, '-teal-');
  fs.writeFileSync(file, content);
}
console.log('Blue removed');
