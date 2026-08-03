const fs = require('fs');

// Fix day28 missing ids
let c28 = fs.readFileSync('src/data/curriculum/day28.ts', 'utf8');
let id28 = 1;
let first28 = true;
c28 = c28.replace(/title:/g, (match) => {
  if (first28) {
    first28 = false;
    return match;
  }
  return `id: 'd28_l${id28++}',\n      title:`;
});
fs.writeFileSync('src/data/curriculum/day28.ts', c28);

// Fix day29 missing ids (and fix the subid bug my previous script added)
let c29 = fs.readFileSync('src/data/curriculum/day29.ts', 'utf8');
// restore first before re-applying
c29 = c29.replace(/id: 'd29_l\d+',\n      title:/g, 'title:');
c29 = c29.replace(/subid:.*?,/g, ''); // in case I accidentally added subid?
c29 = c29.replace(/title: 'Week 4 Assessment & Content Review',/g, 'title: "Week 4 Assessment & Content Review",'); // just to be safe

let id29 = 1;
let first29 = true;
c29 = c29.replace(/title:/g, (match) => {
  if (first29) {
    first29 = false;
    return match;
  }
  return `id: 'd29_l${id29++}',\n      title:`;
});
fs.writeFileSync('src/data/curriculum/day29.ts', c29);

// Fix part2.ts competencies
let p2 = fs.readFileSync('src/data/practice-exam/part2.ts', 'utf8');
p2 = p2.replace(/competency: 'Client Interviews and Assessments'/g, "competency: 'fitness-assessment'");
p2 = p2.replace(/competency: 'Program Design and Implementation'/g, "competency: 'program-design'");
p2 = p2.replace(/competency: 'Program Progression and Modifications'/g, "competency: 'program-design'");
p2 = p2.replace(/competency: 'Professional Conduct, Safety, and Risk Management'/g, "competency: 'professional-responsibilities'");
fs.writeFileSync('src/data/practice-exam/part2.ts', p2);

console.log('Fixed day28, day29, part2');
