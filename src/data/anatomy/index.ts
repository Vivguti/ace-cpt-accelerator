export interface AnatomyEntry {
  id: string;
  name: string;
  system: 'Muscular' | 'Skeletal' | 'Cardiovascular' | 'Nervous' | 'Respiratory';
  region: string;
  function: string;
  origin?: string;
  insertion?: string;
  mermaidDiagram?: string;
  examTip?: string;
  commonExercises?: string[];
}

export const anatomyData: AnatomyEntry[] = [
  {
    id: 'm1',
    name: 'Pectoralis Major',
    system: 'Muscular',
    region: 'Chest',
    function: 'Adduction, horizontal adduction, and internal rotation of the humerus.',
    origin: 'Clavicle (clavicular head) and sternum / upper ribs (sternal head).',
    insertion: 'Greater tubercle (intertubercular groove) of the humerus.',
    examTip: 'Pec Major is often OVERACTIVE in clients with rounded shoulders. It must be lengthened before strengthening the opposing upper back muscles.',
    commonExercises: ['Bench Press', 'Push-Up', 'Dumbbell Fly', 'Cable Crossover'],
    mermaidDiagram: `flowchart TD
    A["💪 Pectoralis Major"] --> B["Clavicular Head\\n(Upper Pec)\\nOrigin: Clavicle"]
    A --> C["Sternal Head\\n(Lower Pec)\\nOrigin: Sternum / Ribs"]
    B --> D["Insertion:\\nIntertubercular groove\\nof Humerus"]
    C --> D
    D --> E["Primary Actions"]
    E --> E1["Horizontal Adduction\\n(Chest Fly motion)"]
    E --> E2["Shoulder Flexion\\n(Clavicular head)"]
    E --> E3["Internal Rotation"]
    style A fill:#00d4aa,color:#000
    style D fill:#f59e0b,color:#000
    style E fill:#6366f1,color:#fff`
  },
  {
    id: 'm2',
    name: 'Latissimus Dorsi',
    system: 'Muscular',
    region: 'Back',
    function: 'Extension, adduction, and internal rotation of the humerus.',
    origin: 'Spinous processes T7–L5, iliac crest, and lower ribs via thoracolumbar fascia.',
    insertion: 'Intertubercular groove of the humerus (anterior surface).',
    examTip: 'Tight lats RESTRICT shoulder flexion (overhead mobility). They are a common cause of a client\'s arms falling forward in the Overhead Squat Assessment.',
    commonExercises: ['Pull-Up / Chin-Up', 'Lat Pulldown', 'Seated Row', 'Single-Arm Row'],
    mermaidDiagram: `flowchart TD
    A["🏋️ Latissimus Dorsi"] --> B["Origin:\\nSpinous processes T7–L5\\nIliac crest, lower ribs"]
    A --> C["Insertion:\\nHumerus (intertubercular groove)"]
    B & C --> D["Primary Actions"]
    D --> D1["Shoulder Extension\\n(Pull arm down/back)"]
    D --> D2["Shoulder Adduction\\n(Pull arm to side)"]
    D --> D3["Internal Rotation"]
    D --> D4["Assists Trunk Lateral Flexion"]
    D --> E["⚠️ Exam Tip: Tight Lats\\nlimit overhead mobility\\n(Arms fall forward in OHS test)"]
    style A fill:#00d4aa,color:#000
    style E fill:#f59e0b,color:#000`
  },
  {
    id: 'm3',
    name: 'Deltoid',
    system: 'Muscular',
    region: 'Shoulder',
    function: 'Shoulder abduction (middle), flexion (anterior), and extension (posterior).',
    origin: 'Clavicle (anterior), acromion (middle), and spine of the scapula (posterior).',
    insertion: 'Deltoid tuberosity of the humerus.',
    examTip: 'The ANTERIOR deltoid is often OVERACTIVE in people who bench press heavily, contributing to rounded shoulders. Balance with posterior deltoid work.',
    commonExercises: ['Overhead Press', 'Lateral Raise', 'Front Raise', 'Reverse Fly'],
    mermaidDiagram: `flowchart LR
    A["🦾 Deltoid\\n3 Heads"] --> B["Anterior Head\\nOrigin: Clavicle\\nAction: Flexion / Internal Rotation\\nOften OVERACTIVE"]
    A --> C["Middle Head\\nOrigin: Acromion\\nAction: ABDUCTION\\nPrimary abductor"]
    A --> D["Posterior Head\\nOrigin: Scapular spine\\nAction: Extension / External Rotation\\nOften WEAK"]
    B & C & D --> E["Insertion:\\nDeltoid Tuberosity\\nof Humerus"]
    style A fill:#00d4aa,color:#000
    style B fill:#ef4444,color:#fff
    style C fill:#22c55e,color:#000
    style D fill:#6366f1,color:#fff`
  },
  {
    id: 'm4',
    name: 'Rotator Cuff (SITS)',
    system: 'Muscular',
    region: 'Shoulder',
    function: 'Dynamic stabilization of the glenohumeral joint; rotation of the humerus.',
    origin: 'Scapula (various points for each muscle).',
    insertion: 'Greater and lesser tubercles of the humerus.',
    examTip: 'SITS = Supraspinatus (abduction initiation), Infraspinatus (ext. rot.), Teres Minor (ext. rot.), Subscapularis (int. rot.). The rotator cuff STABILIZES, the deltoid MOVES.',
    commonExercises: ['External Rotation Cable', 'Band Pull-Apart', 'Face Pull', 'Side-Lying ER'],
    mermaidDiagram: `flowchart TD
    A["🎯 Rotator Cuff - SITS"] --> B["S — Supraspinatus\\nInitiates first 15° abduction\\nMost commonly injured"]
    A --> C["I — Infraspinatus\\nExternal Rotation\\nStrongest ER muscle"]
    A --> D["T — Teres Minor\\nExternal Rotation\\nAssists Infraspinatus"]
    A --> E["S — Subscapularis\\nInternal Rotation\\nOnly anterior RC muscle"]
    B & C & D & E --> F["Function: STABILIZE\\nGlenohumeral Joint\\nHold humerus in socket"]
    style A fill:#00d4aa,color:#000
    style F fill:#f59e0b,color:#000
    style B fill:#ef4444,color:#fff`
  },
  {
    id: 'm5',
    name: 'Biceps Brachii',
    system: 'Muscular',
    region: 'Arm',
    function: 'Elbow flexion and forearm supination; weak shoulder flexion (long head).',
    origin: 'Short head: coracoid process. Long head: supraglenoid tubercle of scapula.',
    insertion: 'Radial tuberosity and bicipital aponeurosis.',
    examTip: 'The SUPINATION function is a key differentiator. A curl with a neutral grip (hammer curl) minimizes biceps supination and emphasizes the brachialis.',
    commonExercises: ['Bicep Curl', 'Hammer Curl', 'Chin-Up', 'Incline Dumbbell Curl'],
    mermaidDiagram: `flowchart TD
    A["💪 Biceps Brachii"] --> B["Long Head\\nOrigin: Supraglenoid tubercle\\nRuns through shoulder joint"]
    A --> C["Short Head\\nOrigin: Coracoid process\\nMore medial, bulky"]
    B & C --> D["Insertion:\\nRadial tuberosity"]
    D --> E["Primary Actions"]
    E --> E1["Elbow FLEXION\\n(Main function)"]
    E --> E2["Forearm SUPINATION\\n(Turning palm up)"]
    E --> E3["Weak shoulder flexion\\n(Long head only)"]
    style A fill:#00d4aa,color:#000
    style E1 fill:#22c55e,color:#000
    style E2 fill:#6366f1,color:#fff`
  },
  {
    id: 'm6',
    name: 'Triceps Brachii',
    system: 'Muscular',
    region: 'Arm',
    function: 'Elbow extension (primary); shoulder extension (long head).',
    origin: 'Long: infraglenoid tubercle. Lateral + Medial: posterior humerus.',
    insertion: 'Olecranon process of the ulna.',
    examTip: 'The long head crosses the shoulder joint, making shoulder position important. Overhead tricep extension stretches the long head for greater activation.',
    commonExercises: ['Tricep Pushdown', 'Skull Crusher', 'Close-Grip Bench', 'Overhead Extension'],
    mermaidDiagram: `flowchart TD
    A["💪 Triceps Brachii\\n3 Heads"] --> B["Long Head\\nOrigin: Infraglenoid tubercle\\nCrosses shoulder joint"]
    A --> C["Lateral Head\\nOrigin: Posterior humerus (superior)\\nVisible horseshoe shape"]
    A --> D["Medial Head\\nOrigin: Posterior humerus (inferior)\\nDeep, always active"]
    B & C & D --> E["Insertion:\\nOlecranon process (Ulna)"]
    E --> F["Primary Action:\\nElbow EXTENSION"]
    B --> G["Also: Shoulder extension\\n(Long head only)"]
    style A fill:#00d4aa,color:#000
    style F fill:#22c55e,color:#000`
  },
  {
    id: 'm7',
    name: 'Gluteus Maximus',
    system: 'Muscular',
    region: 'Hip',
    function: 'Hip extension and external rotation; lower fiber assists hip abduction.',
    origin: 'Posterior ilium, sacrum, and coccyx.',
    insertion: 'Gluteal tuberosity of femur and iliotibial (IT) band.',
    examTip: 'Glute Max is the MOST POWERFUL muscle in the body and the primary hip extensor. Weak glutes cause knees to cave (valgus) during squatting — a key OHS finding.',
    commonExercises: ['Squat', 'Deadlift', 'Hip Thrust', 'Lunge', 'Cable Pull-Through'],
    mermaidDiagram: `flowchart TD
    A["🍑 Gluteus Maximus\\nLargest / Most Powerful Muscle"] --> B["Origin:\\nPosterior Ilium\\nSacrum + Coccyx"]
    A --> C["Insertion:\\nGluteal tuberosity\\n+ IT Band"]
    B & C --> D["Primary Actions"]
    D --> D1["Hip EXTENSION\\nSquat, Deadlift, Sprint"]
    D --> D2["Hip External ROTATION"]
    D --> D3["Lower fibers:\\nHip ABDUCTION"]
    D --> E["⚠️ Often INHIBITED by\\nprolonged sitting — activate first!"]
    style A fill:#00d4aa,color:#000
    style E fill:#f59e0b,color:#000
    style D1 fill:#22c55e,color:#000`
  },
  {
    id: 'm8',
    name: 'Gluteus Medius',
    system: 'Muscular',
    region: 'Hip',
    function: 'Hip abduction and internal rotation; pelvic stabilization during single-leg stance.',
    origin: 'Outer surface of ilium (between iliac crests).',
    insertion: 'Greater trochanter of femur.',
    examTip: 'Weak Glute Medius = knee valgus (caving) during squats and single-leg activities. THE most important hip stabilizer for running and cutting mechanics.',
    commonExercises: ['Clamshell', 'Side-Lying Abduction', 'Lateral Band Walk', 'Single-Leg Squat'],
    mermaidDiagram: `flowchart TD
    A["🦵 Gluteus Medius\\nHip Stabilizer"] --> B["Origin: Outer surface of Ilium"]
    A --> C["Insertion: Greater Trochanter of Femur"]
    B & C --> D["Primary Actions"]
    D --> D1["Hip ABDUCTION\\n(Lift leg to the side)"]
    D --> D2["Anterior fibers:\\nInternal Rotation"]
    D --> D3["Pelvic Stabilization\\nduring single-leg stance"]
    D --> E["⚠️ WEAK Glute Med =\\nKnee Valgus (Knee Cave)\\nTrendelenburg sign"]
    style A fill:#00d4aa,color:#000
    style E fill:#ef4444,color:#fff`
  },
  {
    id: 'm9',
    name: 'Quadriceps Group',
    system: 'Muscular',
    region: 'Thigh',
    function: 'Knee extension (all 4); Rectus Femoris also flexes the hip.',
    origin: 'Rectus Femoris: AIIS. Vasti group: femur (various).',
    insertion: 'Tibial tuberosity via the patellar tendon.',
    examTip: 'The quadriceps group is 4 muscles: Rectus Femoris, Vastus Lateralis, Vastus Medialis (VMO), Vastus Intermedius. Only RF crosses the hip.',
    commonExercises: ['Squat', 'Leg Press', 'Leg Extension', 'Lunge', 'Step-Up'],
    mermaidDiagram: `flowchart TD
    A["🦵 Quadriceps Group\\n4 Muscles"] --> B["Rectus Femoris\\nOrigin: AIIS\\nCrosses HIP + KNEE"]
    A --> C["Vastus Lateralis\\nOrigin: Lateral femur\\nKnee only"]
    A --> D["Vastus Medialis (VMO)\\nOrigin: Medial femur\\nStabilizes patella"]
    A --> E["Vastus Intermedius\\nOrigin: Anterior femur\\nDeep / hidden"]
    B & C & D & E --> F["Insertion:\\nTibial tuberosity\\nvia patellar tendon"]
    F --> G["All 4: Knee EXTENSION"]
    B --> H["Also: Hip FLEXION\\n(Only Rectus Femoris)"]
    style A fill:#00d4aa,color:#000
    style G fill:#22c55e,color:#000`
  },
  {
    id: 'm10',
    name: 'Hamstrings Group',
    system: 'Muscular',
    region: 'Thigh',
    function: 'Knee flexion and hip extension; each muscle has unique characteristics.',
    origin: 'Ischial tuberosity (all 3); biceps femoris long head only.',
    insertion: 'Tibia (medial) and fibula (lateral / head).',
    examTip: 'Hamstrings are the primary ANTAGONIST to the quadriceps at the knee and SYNERGIST to the glutes for hip extension. Tight hamstrings limit pelvic tilt in deadlifts.',
    commonExercises: ['Romanian Deadlift', 'Hamstring Curl', 'Good Morning', 'Nordic Hamstring Curl'],
    mermaidDiagram: `flowchart TD
    A["🦵 Hamstrings Group\\n3 Muscles"] --> B["Biceps Femoris\\nLong + Short head\\nLateral (outer) hamstring\\nInserts: Fibula head"]
    A --> C["Semitendinosus\\nMedial (inner) hamstring\\nRound tendon behind knee"]
    A --> D["Semimembranosus\\nMedial (inner) hamstring\\nFlat / membranous tendon"]
    B & C & D --> E["Primary Actions"]
    E --> E1["Knee FLEXION\\n(All 3)"]
    E --> E2["Hip EXTENSION\\n(All except BF short head)"]
    style A fill:#00d4aa,color:#000
    style E1 fill:#22c55e,color:#000
    style E2 fill:#6366f1,color:#fff`
  },
  {
    id: 'm11',
    name: 'Gastrocnemius',
    system: 'Muscular',
    region: 'Lower Leg',
    function: 'Plantar flexion of the ankle; assists knee flexion.',
    origin: 'Medial and lateral condyles of the femur (posterior surface).',
    insertion: 'Calcaneus (heel bone) via the Achilles tendon.',
    examTip: 'Gastrocnemius crosses TWO joints (knee and ankle). It is stretched with a straight-leg calf stretch. A BENT knee stretch targets the Soleus instead.',
    commonExercises: ['Standing Calf Raise', 'Seated Calf Raise (both)', 'Jump Rope'],
    mermaidDiagram: `flowchart TD
    A["🦵 Gastrocnemius\\nTwo-Joint Muscle"] --> B["Origin:\\nFemoral Condyles\\n(Crosses knee joint)"]
    A --> C["Insertion:\\nCalcaneus via\\nAchilles tendon"]
    B & C --> D["Actions"]
    D --> D1["Ankle PLANTAR FLEXION\\n(Point toes)"]
    D --> D2["Assists knee FLEXION\\n(Crosses knee)"]
    D --> E["Stretch: Straight-leg\\ncalf stretch\\n(vs Soleus = bent knee)"]
    style A fill:#00d4aa,color:#000
    style E fill:#f59e0b,color:#000`
  },
  {
    id: 'm12',
    name: 'Trapezius',
    system: 'Muscular',
    region: 'Neck and Back',
    function: 'Elevation (upper), retraction (middle), depression and upward rotation (lower) of scapula.',
    origin: 'Occipital bone, nuchal ligament, and spinous processes C7–T12.',
    insertion: 'Clavicle, acromion, and spine of the scapula.',
    examTip: 'Upper trap is often OVERACTIVE (tight) causing elevated/elevated shoulders. Lower trap is often UNDERACTIVE — a major cause of impingement syndrome.',
    commonExercises: ['Shrug (Upper)', 'Face Pull (Lower)', 'Y Raise (Lower)', 'Seated Row (Middle)'],
    mermaidDiagram: `flowchart TD
    A["🦴 Trapezius\\n3 Regions"] --> B["Upper Trap\\nELEVATES scapula\\nOften TIGHT / Overactive"]
    A --> C["Middle Trap\\nRETRACTS scapula\\nSqueezes blades together"]
    A --> D["Lower Trap\\nDEPRESSES + Upward Rotates\\nOften WEAK / Underactive"]
    B & C & D --> E["Scapular Force Couple\\n(with Serratus Anterior)\\nFor overhead movement"]
    style A fill:#00d4aa,color:#000
    style B fill:#ef4444,color:#fff
    style D fill:#22c55e,color:#000
    style E fill:#6366f1,color:#fff`
  },
  {
    id: 'm13',
    name: 'Rectus Abdominis',
    system: 'Muscular',
    region: 'Core',
    function: 'Spinal flexion; compresses abdominal contents; posterior pelvic tilt.',
    origin: 'Pubic crest and pubic symphysis.',
    insertion: 'Xiphoid process and costal cartilages of ribs 5–7.',
    examTip: 'The "six-pack" muscle. ACE emphasizes deep core stability (TVA, multifidus) BEFORE training the rectus abdominis with crunches.',
    commonExercises: ['Crunch', 'Sit-Up', 'Reverse Crunch', 'Ab Rollout'],
    mermaidDiagram: `flowchart TD
    A["🏋️ Rectus Abdominis\\nThe Six-Pack"] --> B["Origin: Pubic crest"]
    A --> C["Insertion: Ribs 5-7 + Xiphoid"]
    B & C --> D["Primary Actions"]
    D --> D1["Spinal FLEXION\\n(Trunk curl)"]
    D --> D2["Posterior pelvic tilt"]
    D --> D3["Compress abdominal viscera"]
    D --> E["ACE Note: Train DEEP CORE\\n(TVA) FIRST before\\nheavy rectus work"]
    style A fill:#00d4aa,color:#000
    style E fill:#f59e0b,color:#000`
  },
  {
    id: 'm14',
    name: 'Transverse Abdominis (TVA)',
    system: 'Muscular',
    region: 'Core',
    function: 'Deep core stabilization; increases intra-abdominal pressure; the body\'s natural weightlifting belt.',
    origin: 'Iliac crest, inguinal ligament, thoracolumbar fascia, inner ribs 7–12.',
    insertion: 'Linea alba and pubic crest via abdominal aponeurosis.',
    examTip: 'TVA is the FIRST muscle to activate before any limb movement (feedforward mechanism). Weakness = poor spinal stability. Train with abdominal bracing, not sucking in.',
    commonExercises: ['Dead Bug', 'Bird Dog', 'Plank', 'Abdominal Bracing', 'Pallof Press'],
    mermaidDiagram: `flowchart TD
    A["🛡️ Transverse Abdominis (TVA)\\nDeepest Abdominal Muscle"] --> B["Wraps around\\nthe abdomen like\\na corset / belt"]
    B --> C["Increases intra-abdominal pressure\\n(Natural weightlifting belt)"]
    C --> D["Activates FIRST before\\nlimb movement (feedforward)"]
    D --> E["Provides spinal stability\\nfor ALL movements"]
    E --> F["Train with BRACING\\nnot sucking in\\n(Drawing-in vs bracing debate)"]
    style A fill:#00d4aa,color:#000
    style F fill:#f59e0b,color:#000
    style D fill:#22c55e,color:#000`
  },
  {
    id: 'm15',
    name: 'Iliopsoas (Hip Flexors)',
    system: 'Muscular',
    region: 'Hip',
    function: 'Hip flexion (primary); assists lumbar flexion (psoas major).',
    origin: 'Iliacus: inner ilium. Psoas Major: T12–L5 vertebral bodies.',
    insertion: 'Lesser trochanter of the femur.',
    examTip: 'Tight hip flexors cause ANTERIOR PELVIC TILT (lower crossed syndrome). They are OVERACTIVE in sedentary people who sit all day. Must be stretched before strengthening the opposing glutes.',
    commonExercises: ['Kneeling Hip Flexor Stretch', 'Step-Up', 'March', 'Reverse Crunch'],
    mermaidDiagram: `flowchart TD
    A["🦵 Iliopsoas\\nIliacus + Psoas Major"] --> B["Iliacus\\nOrigin: Inner Ilium\\n(Hip bone)"]
    A --> C["Psoas Major\\nOrigin: T12-L5 vertebrae\\n(Also affects spine)"]
    B & C --> D["Insertion: Lesser Trochanter of Femur"]
    D --> E["Primary Action:\\nHip FLEXION"]
    D --> F["⚠️ When TIGHT:\\nAnterior Pelvic Tilt\\nLower Crossed Syndrome\\nLow back pain risk"]
    style A fill:#00d4aa,color:#000
    style F fill:#ef4444,color:#fff`
  },
  {
    id: 'm16',
    name: 'Erector Spinae',
    system: 'Muscular',
    region: 'Back',
    function: 'Spinal extension and lateral flexion; maintains upright posture.',
    origin: 'Sacrum, iliac crest, and spinous processes (forms 3 columns: iliocostalis, longissimus, spinalis).',
    insertion: 'Ribs and transverse/spinous processes of vertebrae above.',
    examTip: 'The erector spinae acts as an ANTAGONIST to the rectus abdominis in spinal flexion. They must be balanced. Hyperactive erectors with weak core = excessive lordosis.',
    commonExercises: ['Deadlift', 'Back Extension', 'Superman', 'Romanian Deadlift'],
    mermaidDiagram: `flowchart LR
    A["🦴 Erector Spinae\\n3 Columns"] --> B["Iliocostalis\\nMost Lateral\\nRibs to Ribs"]
    A --> C["Longissimus\\nMiddle Column\\nLongest ES muscle"]
    A --> D["Spinalis\\nMost Medial\\nSpinous process to spinous process"]
    B & C & D --> E["Collective Actions"]
    E --> E1["Spinal EXTENSION\\n(Stand up straight)"]
    E --> E2["Lateral Flexion\\n(Side bend)"]
    E --> E3["Maintain upright posture"]
    style A fill:#00d4aa,color:#000`
  },
  {
    id: 'c1',
    name: 'Heart',
    system: 'Cardiovascular',
    region: 'Chest',
    function: 'Pumps oxygenated blood to the body; returns deoxygenated blood to the lungs.',
    examTip: 'Key formula: Cardiac Output (Q) = Heart Rate (HR) × Stroke Volume (SV). Aerobic training increases SV, which is why trained athletes have lower resting heart rates.',
    mermaidDiagram: `flowchart LR
    A["🫀 Heart Function"] --> B["Right Side\\nReceives deoxygenated\\nblood from body"]
    B --> C["Pulmonary Circuit\\nBlood → Lungs\\nGets oxygenated"]
    C --> D["Left Side\\nReceives oxygenated\\nblood from lungs"]
    D --> E["Systemic Circuit\\nBlood → Body tissues\\nDelivers O2"]
    E --> B
    D --> F["Key Formula:\\nQ = HR × SV\\nCardiac Output"]
    style A fill:#ef4444,color:#fff
    style F fill:#f59e0b,color:#000`
  },
  {
    id: 'n1',
    name: 'Neuromuscular System',
    system: 'Nervous',
    region: 'Whole Body',
    function: 'Controls muscle contraction; mediates proprioception and motor learning.',
    examTip: 'Motor unit recruitment order: slow-twitch (Type I) → fast-twitch (Type IIa) → fast-twitch (Type IIx). Higher intensity recruits more motor units (Henneman\'s size principle).',
    mermaidDiagram: `flowchart TD
    A["🧠 Neuromuscular System"] --> B["Motor Unit = \\n1 Motor Neuron + \\nAll the muscle fibers it controls"]
    B --> C{Intensity?}
    C -->|Low| D["Type I Fibers\\nSlow Twitch\\nFatigue resistant\\nEndurance work"]
    C -->|Moderate| E["Type IIa Fibers\\nFast Twitch (Oxidative)\\nMixed fatigue resistance\\nStrength + endurance"]
    C -->|High| F["Type IIx Fibers\\nFast Twitch (Glycolytic)\\nFatigue quickly\\nPower / Sprint"]
    style A fill:#00d4aa,color:#000
    style D fill:#22c55e,color:#000
    style E fill:#f59e0b,color:#000
    style F fill:#ef4444,color:#fff`
  },
  {
    id: 'r1',
    name: 'Respiratory System',
    system: 'Respiratory',
    region: 'Chest',
    function: 'Gas exchange (O2 in, CO2 out); ventilation; acid-base balance during exercise.',
    examTip: 'VT1 (First Ventilatory Threshold) = point where ventilation increases disproportionately to workload (can\'t pass the Talk Test). VT2 = point of hyperventilation (cannot speak at all).',
    mermaidDiagram: `flowchart TD
    A["🫁 Respiratory System\\nDuring Exercise"] --> B["Low Intensity\\nBelow VT1\\nBreathing comfortable\\nCan hold a conversation"]
    B --> C["Moderate Intensity\\nAt VT1\\nBreathing quickens\\nCan speak in short sentences\\n(Talk Test limit)"]
    C --> D["High Intensity\\nBetween VT1 and VT2\\nHeavy breathing\\nCan only say a few words"]
    D --> E["Maximal Intensity\\nAbove VT2\\nHyperventilation\\nCannot speak at all"]
    style B fill:#22c55e,color:#000
    style C fill:#f59e0b,color:#000
    style D fill:#ef4444,color:#fff
    style E fill:#7c3aed,color:#fff`
  },
];

export default anatomyData;
