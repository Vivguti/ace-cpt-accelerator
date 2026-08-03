const fs = require('fs');

function fixDay(file) {
  let c = fs.readFileSync('src/data/curriculum/' + file, 'utf8');
  // First, undo the damage to subtitle
  c = c.replace(/subid: 'd\d+_l\d+',\s+title:/g, 'subtitle:');
  
  // Now add missing ids to lessons that lack them
  let id = 1;
  const dayNum = file.match(/\d+/)[0];
  
  // We can just find each lesson object and inject id if missing
  // A lesson object starts with `{` and has `title: '...'` or `title: "..."`
  // We can do a string split/join or regex that is safer
  
  // Alternatively, just inject id before `title:` only if it's inside lessons array
  // Let's just find `\n      title:` and prepend `id: 'd${dayNum}_l${id}',` if it doesn't already have an id above it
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

fixDay('day27.ts');
fixDay('day28.ts');
fixDay('day29.ts');

let p2 = fs.readFileSync('src/data/practice-exam/part2.ts', 'utf8');
p2 = p2.replace(/competency:\s*["']Client Interviews and Assessments["']/g, "competency: 'fitness-assessment'");
p2 = p2.replace(/competency:\s*["']Program Design and Implementation["']/g, "competency: 'program-design'");
p2 = p2.replace(/competency:\s*["']Program Progression and Modifications["']/g, "competency: 'program-design'");
p2 = p2.replace(/competency:\s*["']Professional Conduct, Safety, and Risk Management["']/g, "competency: 'professional-responsibilities'");
fs.writeFileSync('src/data/practice-exam/part2.ts', p2);

console.log('Fixed everything robustly.');
