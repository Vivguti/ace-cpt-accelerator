/**
 * fix-diagram-errors.js
 * Fixes two kinds of errors introduced by the conversion scripts:
 * 1. Missing `title:` key (bare string like `'Title Here',` inside a section object)
 * 2. HTML entities like &gt; &amp; &lt; in Mermaid content that TypeScript misparses
 */
const fs = require('fs');
const path = require('path');

const CURRICULUM_DIR = path.join(__dirname, 'src/data/curriculum');

function fixFile(filePath) {
  let src = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // Fix 1: bare string used as object property (missing `title:` key)
  // Pattern: `  'Some Title',\n  content:` → `  title: 'Some Title',\n  content:`
  const fixedTitles = src.replace(
    /({\s*\n\s*type:\s*'(?:diagram|table|text|tip|warning|mnemonic|example|quiz|checklist|reflection)'\s*,\s*\n\s*)('([^']+)'|"([^"]+)"|`([^`]+)`)(\s*,\s*\n\s*content:)/g,
    (match, prefix, rawTitle, _s1, _s2, _s3, suffix) => {
      // Only fix if there's no `title:` key already
      if (prefix.includes('title:')) return match;
      changed = true;
      return `${prefix}title: ${rawTitle}${suffix}`;
    }
  );
  if (fixedTitles !== src) { src = fixedTitles; changed = true; }

  // Fix 2: Replace &gt; &lt; &amp; HTML entities inside template literals
  // These cause TS to treat > as generic type brackets
  src = src.replace(/`([^`]*)`/gs, (templateLit) => {
    const fixed = templateLit
      .replace(/&gt;/g, '>')
      .replace(/&lt;/g, '<')
      .replace(/&amp;/g, '&');
    if (fixed !== templateLit) changed = true;
    return fixed;
  });

  if (changed) {
    fs.writeFileSync(filePath, src);
    console.log('✅ Fixed:', path.basename(filePath));
  } else {
    console.log('⬛ Clean:', path.basename(filePath));
  }
}

const files = fs.readdirSync(CURRICULUM_DIR)
  .filter(f => f.match(/^day\d+\.ts$/))
  .map(f => path.join(CURRICULUM_DIR, f));

console.log(`\nFixing ${files.length} files...\n`);
files.forEach(fixFile);
console.log('\nAll fixes applied.\n');
