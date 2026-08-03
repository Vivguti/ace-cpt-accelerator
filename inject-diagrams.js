/**
 * inject-diagrams.js
 * Finds curriculum days that have NO diagram sections and injects a
 * topic-relevant Mermaid diagram into the first lesson's sections array.
 */
const fs = require('fs');
const path = require('path');

const CURRICULUM_DIR = path.join(__dirname, 'src/data/curriculum');

// Map day numbers to their topic and relevant Mermaid diagrams
const DAY_DIAGRAMS = {
  8: {
    title: 'Cardiorespiratory Training Zones',
    content: `flowchart LR
    A["🫀 Cardiorespiratory\\nTraining"] --> B["Zone 1\\n50–65% HRmax\\nLight, conversational\\nFat oxidation dominant"]
    A --> C["Zone 2\\n65–75% HRmax\\nAerobic efficiency\\nFirst ventilatory threshold VT1"]
    A --> D["Zone 3\\n75–95% HRmax\\nHigh intensity\\nSecond ventilatory threshold VT2"]
    style B fill:#22c55e,color:#000
    style C fill:#f59e0b,color:#000
    style D fill:#ef4444,color:#fff`
  },
  9: {
    title: 'Energy System Continuum',
    content: `flowchart TD
    A["⚡ Exercise Intensity"] --> B{How long?}
    B -->|"0–10 sec"| C["ATP-PCr\\nPhosphagen System\\nSprints, Jumps, 1RM lifts"]
    B -->|"10 sec – 2 min"| D["Glycolytic System\\nFast glycolysis\\n200–800m run, Heavy sets"]
    B -->|"&gt; 2 min"| E["Oxidative System\\nAerobic / Fat + Carb\\nDistance running, cycling"]
    C --> F["Replenishes in 3–5 min rest"]
    D --> G["Lactate cleared 30–60 min"]
    E --> H["Sustained, limited by glycogen"]
    style C fill:#ef4444,color:#fff
    style D fill:#f59e0b,color:#000
    style E fill:#22c55e,color:#000`
  },
  10: {
    title: 'Overload & Progression Principles',
    content: `flowchart LR
    A["SAID Principle\\n(Specific Adaptation\\nto Imposed Demand)"] --> B["Body adapts\\nto training stress"]
    B --> C["Performance Plateau"]
    C --> D["Apply Progressive Overload"]
    D --> E{Method?}
    E --> E1["↑ Load / Weight"]
    E --> E2["↑ Reps / Sets"]
    E --> E3["↓ Rest Periods"]
    E --> E4["↑ Frequency"]
    E --> E5["↑ Range of Motion"]
    E1 & E2 & E3 & E4 & E5 --> F["New Adaptation &amp; Growth"]
    F --> C
    style A fill:#00d4aa,color:#000
    style F fill:#22c55e,color:#000`
  },
  11: {
    title: 'Resistance Training Phase Continuum',
    content: `flowchart LR
    P1["Phase 1\\nStability &amp;\\nMobility\\n12–20 reps\\nLight load"] --> P2["Phase 2\\nMovement\\n8–12 reps\\nModerate load"]
    P2 --> P3["Phase 3\\nLoad\\n6–12 reps\\nHeavy load"]
    P3 --> P4["Phase 4\\nPerformance\\n1–6 reps\\nMaximal / Power"]
    style P1 fill:#22c55e,color:#000
    style P2 fill:#f59e0b,color:#000
    style P3 fill:#ef4444,color:#fff
    style P4 fill:#7c3aed,color:#fff`
  },
  12: {
    title: 'Behavioral Change Stages (TTM)',
    content: `flowchart LR
    A["😴 Precontemplation\\n'I won't change'"] --> B["🤔 Contemplation\\n'I might change'"]
    B --> C["📋 Preparation\\n'I will change soon'"]
    C --> D["🏃 Action\\n'I am changing'"]
    D --> E["✅ Maintenance\\n'I have changed 6+ mo'"]
    E -->|Relapse| B
    style A fill:#6b7280,color:#fff
    style B fill:#f59e0b,color:#000
    style C fill:#6366f1,color:#fff
    style D fill:#00d4aa,color:#000
    style E fill:#22c55e,color:#000`
  },
  13: {
    title: 'Health Screening & Risk Stratification',
    content: `flowchart TD
    A["👤 Prospective Client"] --> B["PAR-Q+ Questionnaire"]
    B --> C{Any YES\\nanswers?}
    C -->|No| D["Low/Moderate Risk\\nCleared for exercise"]
    C -->|Yes| E["ePARmed-X+ Follow-up"]
    E --> F{Physician\\nReferral?}
    F -->|Required| G["Medical Clearance First"]
    F -->|Not Required| D
    D --> H["Assess Resting HR,\\nBP, BMI, Waist Circ."]
    H --> I["Design Program"]
    style A fill:#00d4aa,color:#000
    style D fill:#22c55e,color:#000
    style G fill:#ef4444,color:#fff`
  },
  14: {
    title: 'ACE Mover Method – 4 Es Framework',
    content: `flowchart TD
    A["🎯 ACE Mover Method"] --> B["EDUCATE\\nShare knowledge\\nwith compassion"]
    A --> C["EMPOWER\\nFoster independence\\nand self-efficacy"]
    A --> D["ENGAGE\\nBuild rapport and\\ntrust with client"]
    A --> E["EXAMINE\\nAssess and evaluate\\ngoals & progress"]
    B & C & D & E --> F["Client-Centered\\nBehavior Change"]
    style A fill:#00d4aa,color:#000
    style F fill:#22c55e,color:#000`
  },
  15: {
    title: 'Lower Body Anatomy Overview',
    content: `flowchart TD
    A["🦵 Lower Body Muscles"] --> B["Hip Extensors"]
    A --> C["Hip Flexors"]
    A --> D["Knee Extensors"]
    A --> E["Knee Flexors"]
    A --> F["Ankle Plantar Flexors"]
    B --> B1["Gluteus Maximus\\nBiceps Femoris\\nSemimembranosus\\nSemitendinosus"]
    C --> C1["Iliopsoas\\nRectus Femoris\\nTensor Fascia Latae"]
    D --> D1["Quadriceps Group\\n(4 muscles)"]
    E --> E1["Hamstrings Group\\n(3 muscles)"]
    F --> F1["Gastrocnemius\\nSoleus"]
    style A fill:#00d4aa,color:#000`
  },
  16: {
    title: 'Core Stability Training Progression',
    content: `flowchart LR
    S1["Stage 1\\nIsolation\\nBracing, Dead Bug\\nBird Dog"] --> S2["Stage 2\\nStatic Stability\\nPlank, Side Plank\\nGlute Bridge"]
    S2 --> S3["Stage 3\\nDynamic Stability\\nPallof Press\\nCable Chops"]
    S3 --> S4["Stage 4\\nFunctional Integration\\nDeadlift, Squat\\nCarry variations"]
    style S1 fill:#22c55e,color:#000
    style S2 fill:#f59e0b,color:#000
    style S3 fill:#ef4444,color:#fff
    style S4 fill:#7c3aed,color:#fff`
  },
  17: {
    title: 'Flexibility Training Types',
    content: `flowchart TD
    A["🧘 Flexibility Training"] --> B["Static Stretching\\nHold 20–30 sec\\nBest post-workout"]
    A --> C["Dynamic Stretching\\nControlled movement\\nBest pre-workout warm-up"]
    A --> D["PNF Stretching\\nContract-Relax\\nMost effective for ROM gains"]
    A --> E["Myofascial Release\\nFoam rolling\\nReduce trigger points"]
    B --> B1["Increases ROM\\nover time"]
    C --> C1["Increases neural\\npreparedness"]
    D --> D1["Reciprocal inhibition\\n+ autogenic inhibition"]
    style A fill:#00d4aa,color:#000`
  },
  18: {
    title: 'Balance & Proprioception Progression',
    content: `flowchart LR
    L1["Level 1\\nTwo-foot stable\\nDouble-leg squat\\nBasic balance"] --> L2["Level 2\\nSingle-leg stable\\nSingle-leg stance\\nSplit squat"]
    L2 --> L3["Level 3\\nTwo-foot unstable\\nBosu squat\\nBalance board"]
    L3 --> L4["Level 4\\nSingle-leg unstable\\nBosu single-leg\\nAdvanced sport-specific"]
    style L1 fill:#22c55e,color:#000
    style L2 fill:#f59e0b,color:#000
    style L3 fill:#ef4444,color:#fff
    style L4 fill:#7c3aed,color:#fff`
  },
  19: {
    title: 'SOAP Notes – Client Documentation',
    content: `flowchart LR
    A["📋 SOAP Note"] --> B["S — Subjective\\nClient's self-reported\\nfeelings, complaints, goals"]
    A --> C["O — Objective\\nMeasurable data:\\nHR, BP, weight, reps"]
    A --> D["A — Assessment\\nTrainer's professional\\nanalysis / evaluation"]
    A --> E["P — Plan\\nNext session strategy\\nProgram adjustments"]
    style A fill:#00d4aa,color:#000
    style B fill:#6366f1,color:#fff
    style C fill:#f59e0b,color:#000
    style D fill:#ec4899,color:#fff
    style E fill:#22c55e,color:#000`
  },
  20: {
    title: 'Special Populations Decision Tree',
    content: `flowchart TD
    A["Special Population Client?"] --> B["Older Adult 65+"]
    A --> C["Prenatal / Postnatal"]
    A --> D["Youth Under 18"]
    A --> E["Obesity BMI≥30"]
    A --> F["Chronic Disease"]
    B --> B1["↑ Balance, flexibility\\nFunctional strength\\nFall prevention priority"]
    C --> C1["Avoid supine post 1st tri\\nHR guideline: comfortable\\nPelvic floor focus"]
    D --> D1["FMS fundamentals\\nSkill + play based\\nAvoid heavy axial load"]
    E --> E1["Low-impact start\\nHR monitoring\\nJoint-friendly exercises"]
    F --> F1["Physician clearance\\nModified intensity\\nSymptom monitoring"]
    style A fill:#00d4aa,color:#000`
  },
  21: {
    title: 'Nutrition Fundamentals for Trainers',
    content: `pie title Macronutrient Calorie Distribution (Typical Active Client)
    "Carbohydrates (4 kcal/g)" : 50
    "Protein (4 kcal/g)" : 25
    "Fat (9 kcal/g)" : 25`
  },
  22: {
    title: 'Hydration Status Chart',
    content: `flowchart LR
    A["💧 Hydration Status"] --> B["Well Hydrated\\nPale yellow urine\\nBody weight stable"]
    A --> C["Mild Dehydration\\n1–2% body weight lost\\nThirst, dark urine"]
    A --> D["Moderate Dehydration\\n3–4% BW lost\\nDecreased performance"]
    A --> E["Severe Dehydration\\n≥5% BW lost\\nHeat illness risk"]
    style B fill:#22c55e,color:#000
    style C fill:#f59e0b,color:#000
    style D fill:#ef4444,color:#fff
    style E fill:#7c3aed,color:#fff`
  },
  23: {
    title: 'Speed, Agility & Quickness (SAQ) Progression',
    content: `flowchart LR
    F1["Foundation\\nLinear speed\\nBasic agility\\nLadder drills"] --> F2["Development\\nMulti-directional\\nCone drills\\nShuttle runs"]
    F2 --> F3["Sport-Specific\\nReaction training\\nChaotic drills\\nGame-based"]
    style F1 fill:#22c55e,color:#000
    style F2 fill:#f59e0b,color:#000
    style F3 fill:#ef4444,color:#fff`
  },
  24: {
    title: 'Plyometric Training Progression',
    content: `flowchart LR
    P1["Phase 1\\nStabilization\\nBox step-up\\nStuck landing drill"] --> P2["Phase 2\\nStrength Jumps\\nBox jump\\nDepth jump"]
    P2 --> P3["Phase 3\\nPower\\nBound sequences\\nDepth jump variations"]
    P3 --> P4["Phase 4\\nMaximal Power\\nOlympic lift assists\\nSport-specific jumps"]
    style P1 fill:#22c55e,color:#000
    style P2 fill:#f59e0b,color:#000
    style P3 fill:#ef4444,color:#fff
    style P4 fill:#7c3aed,color:#fff`
  },
  25: {
    title: 'Group Fitness & Communication Skills',
    content: `mindmap
  root((Effective\\nCoaching))
    Verbal Cues
      Movement cues
      Safety cues
      Motivational cues
    Non-Verbal
      Demonstration
      Eye contact
      Proximity
    Feedback Types
      Augmented feedback
      Intrinsic feedback
      Knowledge of results
    Cueing Hierarchy
      Visual first
      Verbal second
      Tactile last`
  },
  27: {
    title: 'ACE-CPT Exam Domain Breakdown',
    content: `pie title ACE-CPT Exam Blueprint (% of Questions)
    "Client Interviews & Assessments (20%)" : 20
    "Program Design & Implementation (30%)" : 30
    "Coaching Techniques (20%)" : 20
    "Professional Conduct & Business (10%)" : 10
    "Anatomy & Physiology (20%)" : 20`
  },
  28: {
    title: 'Exam Day Strategy',
    content: `flowchart TD
    A["📝 Exam Question Received"] --> B["Read FULLY\\n(All options)"]
    B --> C{Eliminate\\nWrong Answers}
    C --> D["Remove 'always'\\n'never' absolutes"]
    D --> E["Remove obviously wrong\\nor extreme options"]
    E --> F{"2 options\\nleft?"}
    F -->|Yes| G["Pick the most\\n'client-centered'\\nsafe, conservative answer"]
    F -->|No| H["Apply ACE principles\\nIFT Model logic"]
    G & H --> I["✅ Mark Answer &amp; Move On"]
    style A fill:#00d4aa,color:#000
    style I fill:#22c55e,color:#000`
  },
  29: {
    title: 'Final Review – High-Yield Formula Sheet',
    content: `flowchart TD
    A["📐 Key Formulas"] --> B["Max Heart Rate\\n220 − Age"]
    A --> C["Target HR (Karvonen)\\nHRR × Intensity% + HRrest"]
    A --> D["BMI\\nWeight kg ÷ Height m²"]
    A --> E["1RM Epley Formula\\nLoad × (1 + Reps ÷ 30)"]
    A --> F["VO₂max Estimate\\nMiles × 1609 ÷ Time + 3.5"]
    A --> G["Calorie Deficit\\n3,500 kcal = 1 lb fat"]
    style A fill:#00d4aa,color:#000
    style B fill:#fef3c7,color:#000
    style C fill:#fef3c7,color:#000
    style D fill:#fef3c7,color:#000
    style E fill:#fef3c7,color:#000
    style F fill:#fef3c7,color:#000
    style G fill:#fef3c7,color:#000`
  }
};

function injectDiagram(filePath, dayNum) {
  const info = DAY_DIAGRAMS[dayNum];
  if (!info) return;

  let src = fs.readFileSync(filePath, 'utf8');
  if (src.includes("type: 'diagram'") || src.includes('type: "diagram"')) {
    console.log(`⬛ Already has diagram: ${path.basename(filePath)}`);
    return;
  }

  // Find the first sections array and inject a diagram as the first section
  const diagramSection = `{
          type: 'diagram',
          title: '${info.title}',
          content: \`${info.content.trim()}\`
        },`;

  // Find "sections: [" and insert after it
  const marker = 'sections: [';
  const idx = src.indexOf(marker);
  if (idx === -1) {
    console.log(`⚠️  Could not find sections array: ${path.basename(filePath)}`);
    return;
  }

  const insertPos = idx + marker.length;
  src = src.slice(0, insertPos) + '\n        ' + diagramSection + src.slice(insertPos);

  fs.writeFileSync(filePath, src);
  console.log(`✅ Injected diagram: ${path.basename(filePath)}`);
}

const DAYS_DIR = path.join(__dirname, 'src/data/curriculum');
Object.keys(DAY_DIAGRAMS).forEach(dayNum => {
  const file = path.join(DAYS_DIR, `day${String(dayNum).padStart(2,'0')}.ts`);
  if (fs.existsSync(file)) {
    injectDiagram(file, parseInt(dayNum));
  }
});
console.log('\nDone injecting diagrams!\n');
