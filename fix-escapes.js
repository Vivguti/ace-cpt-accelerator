const fs = require('fs');
const path = require('path');
const dir = 'src/data/curriculum';

fs.readdirSync(dir).filter(f => f.endsWith('.ts')).forEach(f => {
  const p = path.join(dir, f);
  let c = fs.readFileSync(p, 'utf8');
  // Replace \\' with \'
  c = c.replace(/\\\\'/g, "\\'");
  fs.writeFileSync(p, c);
});
console.log('Fixed escaping in curriculum files.');
