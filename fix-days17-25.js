const fs = require('fs');

function fixDays() {
  for (let d = 17; d <= 25; d++) {
    const file = `day${d}.ts`;
    let c = fs.readFileSync(`src/data/curriculum/${file}`, 'utf8');
    
    // The issue is `content: \`...\`` instead of `sections: [{ type: "text", content: \`...\` }]`
    // Since backticks can contain other backticks if they are escaped, we can use a clever trick:
    // We look for `\n    },` or `\n    }` which denotes the end of the lesson object.
    
    // Actually, a simpler regex that matches non-greedily up to the next `    }` or `    },` is:
    // /content:\s*(`[\s\S]*?`)\n\s*\}/g
    
    // Wait, replacing everything is tricky. Let's just use `eval` to parse it if we could, but it has imports.
    // Let's do a simple replace: we know it's always `content: ` followed by a backtick string or single quote string.
    // If we use: /content:\s*(`[^]*?`|'[^]*?')(?=\n\s*\},|\n\s*\})/g
    // This will match `content:` up to the closing `},` or `}`.
    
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

fixDays();
