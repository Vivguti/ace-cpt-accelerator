const fs = require('fs');

function fixDay(file) {
  let c = fs.readFileSync('src/data/curriculum/' + file, 'utf8');
  
  c = c.replace(/content: (`[\s\S]*?`|'[\s\S]*?')/g, 'estimatedMinutes: 45,\n      sections: [\n        {\n          type: "text",\n          content: $1\n        }\n      ]');
  
  // Now add missing ids to lessons that lack them
  let id = 1;
  const dayNum = file.match(/\d+/)[0];
  
  let parts = c.split('\n      title:');
  for (let i = 1; i < parts.length; i++) {
    let prevLine = parts[i-1].split('\n').pop();
    if (!prevLine.includes('id:')) {
      parts[i] = `id: 'd${dayNum}_l${id++}',\n      title:` + parts[i];
    } else {
      parts[i] = `\n      title:` + parts[i];
    }
  }
  c = parts.join('');
  
  fs.writeFileSync('src/data/curriculum/' + file, c);
}

fixDay('day26.ts');

let p2 = fs.readFileSync('src/data/practice-exam/part2.ts', 'utf8');
p2 = p2.replace(/export const practiceExamQuestionsPart2: Question\[\] = \[/g, "export const practiceExamQuestionsPart2 = [");
// also remove the import
p2 = p2.replace(/import \{ Question \} from '\.\.\/\.\.\/types';\n/g, "");
fs.writeFileSync('src/data/practice-exam/part2.ts', p2);

let p1 = fs.readFileSync('src/data/practice-exam/part1.ts', 'utf8');
p1 = p1.replace(/export interface Question \{[\s\S]*?\}/g, "");
p1 = p1.replace(/export const practiceExamPart1: Question\[\] = \[/g, "export const practiceExamPart1 = [");
fs.writeFileSync('src/data/practice-exam/part1.ts', p1);

console.log('Fixed day26 and part2/part1 interfaces');
