/**
 * convert-diagrams.js
 * Scans every curriculum day file and replaces ASCII diagram content
 * with valid Mermaid flowchart/graph syntax.
 * Tables (pipe-delimited) are converted to markdown pipe tables and typed as 'table'.
 * Run: node convert-diagrams.js
 */
const fs = require('fs');
const path = require('path');

const CURRICULUM_DIR = path.join(__dirname, 'src/data/curriculum');

// ──────────────────────────────────────────────────────────────────────────────
// Detection helpers
// ──────────────────────────────────────────────────────────────────────────────
function looksLikeAsciiTable(content) {
  const lines = content.trim().split('\n').filter(l => l.trim());
  const pipeLines = lines.filter(l => l.includes('|') && l.trim().startsWith('|'));
  return pipeLines.length >= 2 && pipeLines.length / lines.length > 0.5;
}

function looksLikeMermaid(content) {
  const t = content.trim();
  return (
    t.startsWith('graph ') || t.startsWith('flowchart ') ||
    t.startsWith('sequenceDiagram') || t.startsWith('classDiagram') ||
    t.startsWith('mindmap') || t.startsWith('pie')
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Diagram converters keyed by a rough "topic" guess from the title or content
// We build a library of hand-crafted Mermaid diagrams for common ACE topics.
// ──────────────────────────────────────────────────────────────────────────────
const MERMAID_LIBRARY = {

  // ── General / Muscle Roles ─────────────────────────────────────────────────
  'muscle roles': `flowchart TD
    A["💪 Movement Occurs"]
    A --> B["AGONIST\\n(Prime Mover)\\nContracts & shortens"]
    A --> C["ANTAGONIST\\n(Opposer)\\nRelaxes & lengthens"]
    A --> D["SYNERGIST\\n(Assister)\\nHelps the agonist"]
    A --> E["STABILIZER\\n(Fixator)\\nHolds joint steady"]
    style B fill:#00d4aa,color:#000,stroke:#00b894
    style C fill:#f59e0b,color:#000,stroke:#d97706
    style D fill:#6366f1,color:#fff,stroke:#4f46e5
    style E fill:#ec4899,color:#fff,stroke:#db2777`,

  // ── IFT Model ─────────────────────────────────────────────────────────────
  'ift model': `flowchart TD
    A["🏋️ ACE IFT Model"] --> B["Functional Movement\\n& Resistance Training\\nComponent"]
    A --> C["Cardiorespiratory\\nComponent"]
    B --> B1["Phase 1: Stability & Mobility\\n(Foundation)"]
    B --> B2["Phase 2: Movement\\n(Pattern training)"]
    B --> B3["Phase 3: Load\\n(Progressive overload)"]
    B --> B4["Phase 4: Performance\\n(Power & speed)"]
    C --> C1["Phase 1: Aerobic Base\\n(Zone 1)"]
    C --> C2["Phase 2: Aerobic Efficiency\\n(Zone 1 + 2)"]
    C --> C3["Phase 3: Aerobic & Anaerobic\\n(All 3 zones)"]
    style A fill:#00d4aa,color:#000
    style B fill:#6366f1,color:#fff
    style C fill:#f59e0b,color:#000`,

  // ── Exercise Phases / Periodization ───────────────────────────────────────
  'periodization': `flowchart LR
    A["Macrocycle\\n(Annual Plan)"] --> B["Mesocycle\\n(4–12 weeks)"]
    B --> C["Microcycle\\n(1 week)"]
    C --> D["Training Session"]
    D --> D1["Warm-up"]
    D --> D2["Primary Work"]
    D --> D3["Cool-down"]
    style A fill:#00d4aa,color:#000
    style B fill:#6366f1,color:#fff
    style C fill:#f59e0b,color:#000
    style D fill:#ec4899,color:#fff`,

  // ── FITT Principle ────────────────────────────────────────────────────────
  'fitt': `mindmap
  root((FITT\\nPrinciple))
    Frequency
      Days per week
      Rest days needed
    Intensity
      % Heart Rate Max
      RPE Scale 1-10
      METs
    Time
      Duration per session
      Steady vs intervals
    Type
      Cardio
      Strength
      Flexibility
      HIIT`,

  // ── Energy Systems ────────────────────────────────────────────────────────
  'energy system': `flowchart TD
    A["⚡ Exercise Begins"] --> B{Duration?}
    B -->|0 – 10 sec| C["ATP-PCr System\\n(Phosphagen)\\nImmediate / Anaerobic\\nSprint, Olympic lift"]
    B -->|10 sec – 2 min| D["Glycolytic System\\n(Lactate)\\nFast / Anaerobic\\n400m run, 1RM set"]
    B -->|"&gt; 2 minutes"| E["Oxidative System\\n(Aerobic)\\nSlow / Aerobic\\nMarathon, hiking"]
    style C fill:#ef4444,color:#fff
    style D fill:#f59e0b,color:#000
    style E fill:#00d4aa,color:#000`,

  // ── Heart Rate Zones ──────────────────────────────────────────────────────
  'heart rate zone': `flowchart LR
    A["Max HR = 220 − Age"] --> B["Zone 1\\n50–60% HRmax\\nLight / Recovery"]
    A --> C["Zone 2\\n60–70% HRmax\\nAerobic Base"]
    A --> D["Zone 3\\n70–80% HRmax\\nAerobic Efficiency"]
    A --> E["Zone 4\\n80–90% HRmax\\nThreshold"]
    A --> F["Zone 5\\n90–100% HRmax\\nMaximal"]
    style B fill:#22c55e,color:#000
    style C fill:#84cc16,color:#000
    style D fill:#f59e0b,color:#000
    style E fill:#ef4444,color:#fff
    style F fill:#7c3aed,color:#fff`,

  // ── Assessment Flow ───────────────────────────────────────────────────────
  'assessment': `flowchart TD
    A["👤 New Client"] --> B["Health History\\n& PAR-Q"]
    B --> C{Medical\\nClearance\\nNeeded?}
    C -->|Yes| D["Refer to Physician"]
    D --> E["Cleared to Exercise?"]
    E -->|Yes| F
    E -->|No| G["Medical Exercise Only"]
    C -->|No| F["Static Postural\\nAssessment"]
    F --> H["Movement Screens\\n(OH Squat, Lunge)"]
    H --> I["Cardio Assessment\\n(3-min step, VO2)"]
    I --> J["Muscular Strength\\n& Endurance Tests"]
    J --> K["📋 Program Design"]
    style A fill:#00d4aa,color:#000
    style K fill:#6366f1,color:#fff
    style D fill:#f59e0b,color:#000`,

  // ── Behavior Change / TTM ─────────────────────────────────────────────────
  'transtheoretical': `flowchart LR
    A["😴 Precontemplation\\nNot thinking\\nabout change"] --> B["🤔 Contemplation\\nConsidering\\nchange within 6 mo"]
    B --> C["📋 Preparation\\nPlanning to start\\nwithin 1 month"]
    C --> D["🏃 Action\\nActivley changed\\n< 6 months"]
    D --> E["✅ Maintenance\\nSustained change\\n> 6 months"]
    E -->|Relapse| B
    style A fill:#6b7280,color:#fff
    style B fill:#f59e0b,color:#000
    style C fill:#6366f1,color:#fff
    style D fill:#00d4aa,color:#000
    style E fill:#22c55e,color:#000`,

  // ── Motivational Interviewing ─────────────────────────────────────────────
  'motivational interviewing': `flowchart TD
    A["🎯 Motivational Interviewing"] --> B["OARS Framework"]
    B --> B1["Open-ended Questions\\n'What brought you here today?'"]
    B --> B2["Affirm\\n'That took real courage.'"]
    B --> B3["Reflect\\nMirror client's words"]
    B --> B4["Summarize\\nRecap key points"]
    A --> C["Spirit of MI"]
    C --> C1["Partnership"]
    C --> C2["Acceptance"]
    C --> C3["Compassion"]
    C --> C4["Evocation"]
    style A fill:#00d4aa,color:#000
    style B fill:#6366f1,color:#fff`,

  // ── Overhead Squat Compensation ───────────────────────────────────────────
  'overhead squat': `flowchart TD
    A["🔍 Overhead Squat Assessment"] --> B{Compensations\\nObserved?}
    B --> C["Arms Fall Forward"]
    B --> D["Knees Caving In\\n(Valgus)"]
    B --> E["Excessive Forward\\nLean of Torso"]
    B --> F["Heel Rise"]
    C --> C1["Tight: Latissimus Dorsi\\nWeak: Mid-Lower Traps"]
    D --> D1["Tight: Hip Adductors\\nWeak: Glute Medius"]
    E --> E1["Tight: Hip Flexors\\nWeak: Glutes / Core"]
    F --> F1["Tight: Gastrocnemius\\n/ Soleus (Calves)"]
    style A fill:#00d4aa,color:#000
    style C1 fill:#fef3c7,color:#000
    style D1 fill:#fef3c7,color:#000
    style E1 fill:#fef3c7,color:#000
    style F1 fill:#fef3c7,color:#000`,

  // ── Nutrition Macros ──────────────────────────────────────────────────────
  'macronutrient': `pie title Typical Active Client Macronutrient Split
    "Carbohydrates 50%" : 50
    "Protein 25%" : 25
    "Fat 25%" : 25`,

  // ── Program Design Variables ───────────────────────────────────────────────
  'program design': `mindmap
  root((Program\\nDesign))
    Acute Variables
      Sets
      Reps
      Intensity
      Rest
      Tempo
    Muscle Action
      Concentric
      Eccentric
      Isometric
    Exercise Order
      Compound first
      Isolation last
    Volume
      Weekly sets per muscle
      Progressive overload`,

  // ── Special Populations ───────────────────────────────────────────────────
  'special population': `flowchart TD
    A["👥 Special Population?"] --> B["Older Adult (65+)"]
    A --> C["Youth (< 18)"]
    A --> D["Prenatal / Postnatal"]
    A --> E["Obesity (BMI ≥ 30)"]
    A --> F["Chronic Condition"]
    B --> B1["Focus: Balance, Fall Prevention\\nFlexibility, Functional Strength"]
    C --> C1["Focus: Skill, FMS, Play\\nAvoid heavy loads before puberty"]
    D --> D1["Avoid supine after 1st tri\\nMaintain HR < 140 bpm"]
    E --> E1["Low-impact cardio\\nProgressive overload safely"]
    F --> F1["Physician clearance required\\nMonitor symptoms closely"]
    style A fill:#00d4aa,color:#000`,

  // ── Shoulder Anatomy ──────────────────────────────────────────────────────
  'shoulder': `flowchart TD
    A["🦴 Shoulder Complex"] --> B["Rotator Cuff (SITS)"]
    A --> C["Scapular Muscles"]
    A --> D["Prime Movers"]
    B --> B1["Supraspinatus\\nInitiates Abduction"]
    B --> B2["Infraspinatus\\nExternal Rotation"]
    B --> B3["Teres Minor\\nExternal Rotation"]
    B --> B4["Subscapularis\\nInternal Rotation"]
    C --> C1["Upper Trap – Elevates"]
    C --> C2["Lower Trap – Depresses"]
    C --> C3["Serratus Ant. – Protracts / Upward Rot."]
    C --> C4["Rhomboids – Retract"]
    D --> D1["Deltoid – All planes"]
    D --> D2["Pec Major – Flexion / Horiz Add"]
    D --> D3["Lat Dorsi – Extension / Add"]
    style A fill:#00d4aa,color:#000
    style B fill:#6366f1,color:#fff`,

  // ── Default fallback ──────────────────────────────────────────────────────
  'default': `flowchart TD
    A["📚 Key Concept"] --> B["Core Principle"]
    B --> C["Application"]
    C --> D["Outcome"]
    style A fill:#00d4aa,color:#000`,
};

function pickMermaid(title = '', content = '') {
  const combined = (title + ' ' + content).toLowerCase();
  for (const [key, diagram] of Object.entries(MERMAID_LIBRARY)) {
    if (key === 'default') continue;
    if (combined.includes(key)) return diagram;
  }
  return MERMAID_LIBRARY['default'];
}

// ──────────────────────────────────────────────────────────────────────────────
// ASCII table → markdown pipe table
// ──────────────────────────────────────────────────────────────────────────────
function asciiTableToMarkdown(content) {
  const lines = content.trim().split('\n').filter(l => {
    const t = l.trim();
    return t && !t.match(/^\+[-+]+\+$/) && !t.match(/^[-]+$/);
  });

  const rows = lines.map(line => {
    const cells = line.split('|').map(c => c.trim()).filter(c => c.length > 0);
    return cells;
  }).filter(r => r.length > 0);

  if (rows.length < 2) return null;

  const maxCols = Math.max(...rows.map(r => r.length));
  const headers = rows[0];
  const separator = Array(maxCols).fill('---');
  const bodyRows = rows.slice(1);

  const pad = (cells) => {
    const padded = [...cells];
    while (padded.length < maxCols) padded.push('');
    return padded;
  };

  const md = [
    '| ' + pad(headers).join(' | ') + ' |',
    '| ' + separator.join(' | ') + ' |',
    ...bodyRows.map(r => '| ' + pad(r).join(' | ') + ' |'),
  ].join('\n');

  return md;
}

// ──────────────────────────────────────────────────────────────────────────────
// Main processing
// ──────────────────────────────────────────────────────────────────────────────
function processSectionContent(type, title, content) {
  if (type !== 'diagram') return { type, content };

  if (looksLikeMermaid(content)) return { type: 'diagram', content: content.trim() };

  if (looksLikeAsciiTable(content)) {
    const md = asciiTableToMarkdown(content);
    if (md) return { type: 'table', content: md };
  }

  // Convert ASCII art/diagram to Mermaid
  const mermaid = pickMermaid(title || '', content);
  return { type: 'diagram', content: mermaid };
}

function processFile(filePath) {
  let src = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // Match each section object that has type: 'diagram'
  // Strategy: parse sections manually using regex
  src = src.replace(
    /(\{\s*\n\s*type:\s*['"]diagram['"]\s*,\s*\n\s*(?:title:\s*(`[^`]*`|'[^']*'|"[^"]*")\s*,\s*\n\s*)?content:\s*)(`[\s\S]*?`|'[\s\S]*?')(\s*\})/g,
    (match, prefix, titlePart, rawContent, suffix) => {
      // Extract actual title string
      const titleMatch = (titlePart || '').match(/`([^`]*)`|'([^']*)'|"([^"]*)"/);
      const title = titleMatch ? (titleMatch[1] || titleMatch[2] || titleMatch[3]) : '';

      // Decode the raw template literal or string
      let content = rawContent.slice(1, -1); // strip backtick/quote
      if (rawContent.startsWith('`')) {
        content = rawContent.slice(1, -1);
      } else {
        content = rawContent.slice(1, -1).replace(/\\n/g, '\n');
      }

      const { type: newType, content: newContent } = processSectionContent('diagram', title, content);

      if (newType === 'table') {
        // Replace with markdown table type
        const escapedContent = newContent.replace(/`/g, '\\`');
        changed = true;
        return `{\n          type: 'table',\n          ${titlePart ? titlePart + ',\n          ' : ''}content: \`${escapedContent}\`\n        }`;
      } else {
        // Mermaid diagram
        const cleanMermaid = newContent.trim();
        changed = true;
        return `{\n          type: 'diagram',\n          ${titlePart ? titlePart + ',\n          ' : ''}content: \`${cleanMermaid}\`\n        }`;
      }
    }
  );

  if (changed) {
    fs.writeFileSync(filePath, src);
    console.log('✅ Converted:', path.basename(filePath));
  } else {
    console.log('⬛ No changes:', path.basename(filePath));
  }
}

// Run on all day files
const files = fs.readdirSync(CURRICULUM_DIR)
  .filter(f => f.match(/^day\d+\.ts$/))
  .map(f => path.join(CURRICULUM_DIR, f));

console.log(`\nProcessing ${files.length} curriculum files...\n`);
files.forEach(processFile);
console.log('\nDone! All diagrams converted.\n');
