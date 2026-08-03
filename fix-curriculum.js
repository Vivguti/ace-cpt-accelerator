const fs = require('fs');
['day27.ts', 'day28.ts', 'day29.ts', 'day30.ts'].forEach(f => {
  const p = 'src/data/curriculum/'+f;
  let c = fs.readFileSync(p, 'utf8');
  c = c.replace(/content: (`[\s\S]*?`|'[\s\S]*?')/g, 'estimatedMinutes: 45,\n      sections: [\n        {\n          type: "text",\n          content: $1\n        }\n      ]');
  fs.writeFileSync(p, c);
});
console.log('Fixed curriculum files.');
