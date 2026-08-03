const fs = require('fs');
let c = fs.readFileSync('src/data/curriculum/day29.ts', 'utf8');
let id = 1;
// Replace title: with id: '...', title:
// But avoid replacing the main day title
let first = true;
c = c.replace(/title:/g, (match) => {
  if (first) {
    first = false;
    return match; // Keep StudyDay.title as is
  }
  return `id: 'd29_l${id++}',\n      title:`;
});
fs.writeFileSync('src/data/curriculum/day29.ts', c);
console.log('Fixed day29.ts missing ids');
