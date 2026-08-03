const fs = require('fs');

function fixDays(start, end) {
  for (let d = start; d <= end; d++) {
    const file = `day${d.toString().padStart(2, '0')}.ts`;
    let c = fs.readFileSync(`src/data/curriculum/${file}`, 'utf8');
    
    c = c.replace(/content:\s*(`[^]*?`|'[^]*?')(?=\n\s*\}(?:,|\s*\]))/g, 'estimatedMinutes: 45,\n      sections: [\n        {\n          type: "text",\n          content: $1\n        }\n      ]');
    
    // Now inject missing ids
    let id = 1;
    let parts = c.split('\n      title:');
    for (let i = 1; i < parts.length; i++) {
      let prevLine = parts[i-1].split('\n').pop();
      if (!prevLine.includes('id:')) {
        parts[i] = `id: 'd${d}_l${id++}',\n      title:` + parts[i];
      } else {
        parts[i] = `\n      title:` + parts[i];
      }
    }
    c = parts.join('');
    
    fs.writeFileSync(`src/data/curriculum/${file}`, c);
    console.log('Fixed', file);
  }
}

fixDays(9, 16);
