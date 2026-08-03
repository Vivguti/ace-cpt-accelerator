import type { StudyDay } from '@/types';

const day04: StudyDay = {
  dayNumber: 4,
  title: 'Lower Body & Core Muscular Anatomy',
  week: 1,
  subtitle: 'The powerhouse muscles for stability and locomotion',
  estimatedMinutes: 150,
  topics: ['Gluteal Muscles', 'Hip Flexors', 'Hamstrings', 'Quadriceps', 'Calf Complex', 'Core Musculature'],
  objectives: [
    'Identify major muscles of the lower body and core, and their primary actions',
    'Understand the biarticular nature of certain leg muscles',
    'Differentiate between local and global core stabilizers',
    'Analyze common lower body movement compensations'
  ],
  keyTerms: [
    {
      term: 'Iliopsoas',
      definition: 'The iliopsoas is a composite muscle made up of the iliacus and the psoas major. It is the primary, most powerful hip flexor in the body. Because the psoas major originates on the lumbar spine and inserts on the femur, tightness in this muscle can pull the pelvis into an anterior tilt and cause excessive lumbar lordosis (swayback), leading to lower back pain. It is heavily involved in sprinting, kicking, and sitting.'
    },
    {
      term: 'Biarticular muscle',
      definition: 'A biarticular muscle is one that crosses and acts upon two different joints. Examples include the rectus femoris (crosses hip and knee), the hamstrings (cross hip and knee), and the gastrocnemius (crosses knee and ankle). This dual-action capability makes them functionally complex; for instance, the hamstrings can extend the hip OR flex the knee, but they cannot do both maximally at the same time.'
    },
    {
      term: 'Local stabilizers',
      definition: 'Local core stabilizers are the deep muscles that attach directly to the vertebrae. They primarily consist of type I (slow-twitch) muscle fibers, designed for endurance and sustained isometric contractions. Examples include the transverse abdominis (TVA) and the multifidus. Their main role is not to produce gross movement, but to provide segmental stability to the spine, protecting it from shear forces during activity.'
    },
    {
      term: 'Global stabilizers',
      definition: 'Global core stabilizers are the larger, more superficial muscles that span across multiple vertebrae or connect the pelvis to the rib cage. Examples include the rectus abdominis, external obliques, and erector spinae. They are primarily responsible for producing observable movements of the trunk (like flexion or rotation) and transferring loads between the upper and lower extremities.'
    },
    {
      term: 'Transverse Abdominis (TVA)',
      definition: 'The TVA is the deepest layer of abdominal musculature. Its fibers run horizontally around the abdomen, acting like a natural corset or weightlifting belt. When contracted, it increases intra-abdominal pressure, which stiffens the spine and provides a stable base for the limbs to move from. Activating the TVA (often cued by "drawing the navel toward the spine") is a crucial first step in core conditioning.'
    },
    {
      term: 'Vastus Medialis Oblique (VMO)',
      definition: 'The VMO is the teardrop-shaped portion of the vastus medialis muscle (part of the quadriceps) located just above the inside of the knee. Its primary function is to stabilize the patella (kneecap) and prevent it from tracking too far laterally during knee extension. Weakness in the VMO relative to the vastus lateralis is a common cause of patellofemoral pain syndrome (runner\'s knee).'
    }
  ],
  lessons: [
    {
      id: 'day04-lesson01',
      title: 'Lower Body & Core Anatomy',
      estimatedMinutes: 90,
      sections: [
        {
          type: 'table',
          title: 'Gluteal Muscles Anatomy',
          content: `| GLUTEAL MUSCLE COMPLEX |  |  |
| --- | --- | --- |
| /----------\\ |  |  |
| /            \\  <- Iliac Crest |  |  |
| Gluteus | Gluteus | Gluteus |
| Medius | Maximus | Minimus |
| (Underneath) | (Top layer) | (Deepest) |
| Action: | Action: | Action: |
| Hip Abd, | Hip Ext, | Hip Abd, |
| Int Rot, | Ext Rot | Int Rot, |
| Stability | Stability |  |
| \\              / |  |  |
| \\------------/ |  |  |
| Femur |  |  |`
        },
        {
          type: 'text',
          title: 'The Gluteal Muscles',
          content: 'The glutes are composed of three muscles: the maximus, medius, and minimus. \n\nThe Gluteus Maximus is the largest and most superficial. It is the primary hip extensor and external rotator. It is the powerhouse for movements like sprinting, jumping, and the lockout phase of a deadlift. However, prolonged sitting often leads to "glute amnesia," where the max becomes underactive, forcing the hamstrings and lower back to compensate during hip extension.\n\nThe Gluteus Medius and Minimus sit laterally and deeper. Their primary role is hip abduction (moving the leg away from the midline) and internal rotation. More importantly, in closed-chain movements (like walking or running), they stabilize the pelvis in the frontal plane. If the glute medius is weak, the opposite hip will drop during single-leg stance (Trendelenburg sign), leading to knee and back issues.'
        },
        {
          type: 'text',
          title: 'Hip Flexors and Hamstrings',
          content: 'The primary hip flexors are the Iliopsoas, Rectus Femoris (part of the quads), and the Tensor Fasciae Latae (TFL). Because they are frequently maintained in a shortened position during sitting, they are notoriously tight in most clients. A tight iliopsoas pulls the pelvis forward (anterior tilt). The TFL is unique; it assists in hip flexion, abduction, and internal rotation, and attaches to the IT band.\n\nThe Hamstrings consist of three muscles on the back of the thigh: Biceps Femoris (lateral side), Semimembranosus, and Semitendinosus (medial side). They are biarticular, meaning they cross both the hip (causing extension) and the knee (causing flexion). \n\nFunctional Implication: During a squat, as you descend (hip flexion and knee flexion), the hamstrings are stretched at the hip but shortened at the knee, maintaining a relatively constant length. During a stiff-leg deadlift (hip flexion, knee extended), they are stretched forcefully at both ends, making it a much better hamstring isolation exercise.'
        },
        {
          type: 'text',
          title: 'Quadriceps and Calf Complex',
          content: 'The Quadriceps consist of four muscles on the front of the thigh: Rectus Femoris, Vastus Lateralis, Vastus Medialis, and Vastus Intermedius. All four extend the knee, but only the rectus femoris crosses the hip (assisting in hip flexion). A common imbalance is an overactive vastus lateralis (outer quad) and a weak vastus medialis oblique (VMO/inner quad), which pulls the kneecap out of alignment.\n\nThe Calf Complex primarily includes the Gastrocnemius and the Soleus. Both cause plantarflexion (pointing the toes). However, the gastroc is biarticular (crosses the knee) and has more fast-twitch fibers, while the soleus only crosses the ankle and is predominantly slow-twitch for postural endurance.\n\nStretching Implication: To stretch the gastroc, the leg must be straight (knee extended). To isolate and stretch the soleus, the knee must be bent, which puts the gastroc on slack.'
        },
        {
          type: 'table',
          title: 'Core Musculature Layers',
          content: `| CORE MUSCULATURE LAYERS |
| --- |
| SUPERFICIAL (Global Stabilizers) |
| - Rectus Abdominis (Trunk flexion) |
| - External Obliques (Rotation, lateral flex) |
| - Erector Spinae (Trunk extension) |
| ^ |
| v |
| DEEP (Local Stabilizers) |
| - Transverse Abdominis (TVA) (Intra-abd press.) |
| - Internal Obliques (Rotation, lateral flex) |
| - Multifidus (Spinal segmental stability) |`
        },
        {
          type: 'text',
          title: 'Core Musculature: Local vs Global',
          content: 'The "core" is much more than the "six-pack" (Rectus Abdominis). It functions as a cylinder that protects the spine and transfers force.\n\nLocal Stabilizers are deep muscles that attach directly to the spine (e.g., TVA, multifidus). They provide segmental stability. The TVA acts like a corset; when it contracts, it increases pressure inside the abdomen, stiffening the spine. These muscles must fire *before* any limb movement occurs.\n\nGlobal Stabilizers are superficial muscles (e.g., rectus abdominis, external obliques, erector spinae). They generate large movements (flexion, extension, rotation) and stabilize the trunk against heavy external loads. A common training error is focusing only on the global muscles (doing hundreds of crunches) while the deep local stabilizers remain weak, leaving the spine vulnerable to shear forces.'
        },
        {
          type: 'table',
          title: 'Lower Body Muscle Summary',
          content: `| Muscle Group | Primary Actions | Key Exercises |
| --- | --- | --- |
| Gluteus Max | Hip extension | Squat, Deadlift, |
| Hip ext. rotation | Hip Thrust |  |
| Hamstrings | Hip extension | Leg Curl, RDL, |
| Knee flexion | Glute-Ham Raise |  |
| Quadriceps | Knee extension | Leg Ext, Squat, |
| (Rectus: Hip flex) | Lunge, Leg Press |  |
| Calves | Plantarflexion | Calf Raise |
| (Gastroc/Sole) | (Gastroc: Knee flex) | (Seated vs Stdg) |`
        },
        {
          type: 'text',
          title: 'Mnemonic & Client Example',
          content: 'Mnemonic for the Hamstrings: "BSS" -> Biceps femoris (lateral), Semimembranosus, Semitendinosus (medial).\n\nClient Example: Overhead Squat Compensation\nClient: John performs an overhead squat assessment.\nObservation: As he descends, his torso leans excessively forward, and his arms fall forward.\nTrainer\'s Thought Process: \n1. Forward Lean: The muscles on the front of his hips (hip flexors/iliopsoas) and his calves (gastrocnemius/soleus) are likely tight and overactive, pulling him forward and restricting ankle mobility.\n2. Weakness: His gluteus maximus and erector spinae are likely weak and underactive, failing to hold his torso upright.\n3. Arms Falling: His lats and pectorals are tight, restricting shoulder flexion, while his upper back muscles (traps, rhomboids) are weak.'
        }
      ]
    }
  ],
  flashcardIds: ['fc_day04_001', 'fc_day04_002', 'fc_day04_003'],
  questionIds: ['q_day04_001', 'q_day04_002'],
  reflectionPrompt: 'Try performing a squat while consciously engaging your glutes versus not engaging them. Can you feel the difference in pelvic stability?',
  checklist: [
    'Read lesson content',
    'Review key terms',
    'Memorize the muscles of the quadriceps and hamstrings',
    'Understand the TVA corset function'
  ],
  confidenceAreas: [
    'Lower body muscle actions',
    'Biarticular muscle mechanics',
    'Core anatomy'
  ]
};

export default day04;
export { day04 };
