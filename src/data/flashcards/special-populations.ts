import { Flashcard } from '../../types'; // Re-use the types defined in the prompt or in a common types file.
// Assuming the types are available in the project, we'll redefine them here for self-contained validity if types file isn't created yet.

export type Difficulty = 'easy' | 'medium' | 'hard';
export type Competency = 'exercise-science' | 'anatomy-biomechanics' | 'fitness-assessment' | 'program-design' | 'behavior-change' | 'special-populations' | 'professional-responsibilities';



export const specialPopulationsFlashcards: Flashcard[] = [
  {
    id: "fc_special_001",
    front: "What is the recommended aerobic exercise frequency for pregnant women?",
    back: "3 to 5 days per week of moderate-intensity aerobic exercise.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Pregnancy", "Aerobic"]
  },
  {
    id: "fc_special_002",
    front: "After what trimester should pregnant women avoid exercising in the supine position?",
    back: "After the first trimester.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Pregnancy", "Contraindications"]
  },
  {
    id: "fc_special_003",
    front: "Why should pregnant women avoid the supine position after the first trimester?",
    back: "To avoid reducing cardiac output and restricting blood flow to the fetus caused by the uterus pressing on the inferior vena cava.",
    competency: "special-populations",
    difficulty: "hard",
    tags: ["Pregnancy", "Physiology"]
  },
  {
    id: "fc_special_004",
    front: "What scale is recommended to monitor exercise intensity in pregnant women?",
    back: "Ratings of Perceived Exertion (RPE) scale or the Talk Test.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Pregnancy", "Intensity"]
  },
  {
    id: "fc_special_005",
    front: "What is the recommended physical activity duration for youth/children?",
    back: "60 minutes or more of moderate-to-vigorous physical activity daily.",
    competency: "special-populations",
    difficulty: "easy",
    tags: ["Youth", "Guidelines"]
  },
  {
    id: "fc_special_006",
    front: "How many days per week should children engage in muscle-strengthening and bone-strengthening activities?",
    back: "At least 3 days per week (as part of their 60 minutes).",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Youth", "Resistance Training"]
  },
  {
    id: "fc_special_007",
    front: "What is the primary focus of exercise programs for older adults?",
    back: "Improving muscular strength, maintaining bone density, improving balance, and enhancing ability to perform activities of daily living (ADLs).",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Older Adults", "Goals"]
  },
  {
    id: "fc_special_008",
    front: "What type of exercise is especially important for older adults to prevent falls?",
    back: "Neuromotor exercise (balance, agility, proprioceptive training).",
    competency: "special-populations",
    difficulty: "easy",
    tags: ["Older Adults", "Balance"]
  },
  {
    id: "fc_special_009",
    front: "What is a major precaution for clients with cardiovascular disease?",
    back: "Avoiding the Valsalva maneuver, avoiding isometric exercises, and stopping exercise if angina occurs.",
    competency: "special-populations",
    difficulty: "hard",
    tags: ["Cardiovascular Disease", "Precautions"]
  },
  {
    id: "fc_special_010",
    front: "What is the Valsalva maneuver?",
    back: "Holding one's breath while bearing down or straining, which can cause a rapid increase and decrease in blood pressure.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Physiology", "Precautions"]
  },
  {
    id: "fc_special_011",
    front: "What resting blood pressure is considered a contraindication to exercise?",
    back: "Resting systolic > 200 mmHg or diastolic > 110 mmHg.",
    competency: "special-populations",
    difficulty: "hard",
    tags: ["Hypertension", "Contraindications"]
  },
  {
    id: "fc_special_012",
    front: "What is the standard diagnostic criteria for hypertension?",
    back: "Systolic blood pressure >= 130 mmHg OR diastolic >= 80 mmHg.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Hypertension", "Diagnostic"]
  },
  {
    id: "fc_special_013",
    front: "For clients with hypertension, what is the recommended frequency for aerobic exercise?",
    back: "Most, preferably all, days of the week (5-7 days).",
    competency: "special-populations",
    difficulty: "hard",
    tags: ["Hypertension", "Aerobic"]
  },
  {
    id: "fc_special_014",
    front: "What is a common side effect of beta-blockers regarding exercise?",
    back: "They lower resting heart rate and exercise heart rate, making target heart rate calculations inaccurate.",
    competency: "special-populations",
    difficulty: "hard",
    tags: ["Medications", "Hypertension"],
    hint: "How does it affect the heart's response to work?"
  },
  {
    id: "fc_special_015",
    front: "How should a trainer monitor intensity for a client on beta-blockers?",
    back: "Using Ratings of Perceived Exertion (RPE) or the Talk Test.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Medications", "Intensity"]
  },
  {
    id: "fc_special_016",
    front: "What is Type 1 Diabetes?",
    back: "An autoimmune disease where the pancreas produces little to no insulin.",
    competency: "special-populations",
    difficulty: "easy",
    tags: ["Diabetes", "Pathology"]
  },
  {
    id: "fc_special_017",
    front: "What is Type 2 Diabetes?",
    back: "A metabolic disorder characterized by insulin resistance and relative insulin deficiency.",
    competency: "special-populations",
    difficulty: "easy",
    tags: ["Diabetes", "Pathology"]
  },
  {
    id: "fc_special_018",
    front: "What is the primary risk during exercise for a client with diabetes taking insulin?",
    back: "Hypoglycemia (low blood sugar).",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Diabetes", "Risks"]
  },
  {
    id: "fc_special_019",
    front: "What blood glucose level before exercise typically requires a carbohydrate snack?",
    back: "Below 100 mg/dL.",
    competency: "special-populations",
    difficulty: "hard",
    tags: ["Diabetes", "Precautions"]
  },
  {
    id: "fc_special_020",
    front: "What should a trainer do if a client with diabetes experiences hypoglycemia during a session?",
    back: "Stop exercise immediately and have the client consume a rapidly absorbing carbohydrate (e.g., juice, glucose tablets).",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Diabetes", "Emergency"]
  },
  {
    id: "fc_special_021",
    front: "What is osteoporosis?",
    back: "A disease characterized by low bone mass and deterioration of bone tissue, leading to bone fragility and increased risk of fractures.",
    competency: "special-populations",
    difficulty: "easy",
    tags: ["Osteoporosis", "Pathology"]
  },
  {
    id: "fc_special_022",
    front: "What type of exercise is most beneficial for increasing bone mineral density in clients with osteoporosis?",
    back: "Weight-bearing aerobic exercise and high-intensity resistance training.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Osteoporosis", "Programming"]
  },
  {
    id: "fc_special_023",
    front: "What movements should be avoided by clients with osteoporosis?",
    back: "Spinal flexion, twisting (torsion), and high-impact activities.",
    competency: "special-populations",
    difficulty: "hard",
    tags: ["Osteoporosis", "Contraindications"]
  },
  {
    id: "fc_special_024",
    front: "What is osteoarthritis?",
    back: "A degenerative joint disease characterized by the breakdown of joint cartilage.",
    competency: "special-populations",
    difficulty: "easy",
    tags: ["Arthritis", "Pathology"]
  },
  {
    id: "fc_special_025",
    front: "What is rheumatoid arthritis?",
    back: "An autoimmune, inflammatory disease that causes joint pain, swelling, and damage.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Arthritis", "Pathology"]
  },
  {
    id: "fc_special_026",
    front: "When should exercise be avoided for clients with rheumatoid arthritis?",
    back: "During periods of acute joint inflammation (flare-ups).",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Arthritis", "Precautions"]
  },
  {
    id: "fc_special_027",
    front: "What time of day is often best for clients with arthritis to exercise?",
    back: "Later in the morning or midday, to reduce morning stiffness.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Arthritis", "Programming"]
  },
  {
    id: "fc_special_028",
    front: "What is asthma?",
    back: "A chronic inflammatory disorder of the airways that causes wheezing, breathlessness, chest tightness, and coughing.",
    competency: "special-populations",
    difficulty: "easy",
    tags: ["Asthma", "Pathology"]
  },
  {
    id: "fc_special_029",
    front: "What is Exercise-Induced Bronchoconstriction (EIB)?",
    back: "A narrowing of the airways triggered by vigorous physical activity.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Asthma", "Pathology"]
  },
  {
    id: "fc_special_030",
    front: "How long should the warm-up be for a client with asthma to reduce the risk of EIB?",
    back: "An extended warm-up of at least 10 to 15 minutes.",
    competency: "special-populations",
    difficulty: "hard",
    tags: ["Asthma", "Programming"]
  },
  {
    id: "fc_special_031",
    front: "What environmental factors can trigger asthma symptoms?",
    back: "Cold air, dry air, high pollen, and pollution.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Asthma", "Environment"]
  },
  {
    id: "fc_special_032",
    front: "What BMI is considered obese?",
    back: "A BMI of 30 kg/m^2 or higher.",
    competency: "special-populations",
    difficulty: "easy",
    tags: ["Obesity", "Diagnostic"]
  },
  {
    id: "fc_special_033",
    front: "What is the recommended weight loss goal for overweight and obese individuals?",
    back: "An initial weight loss of 5% to 10% of body weight over 3 to 6 months.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Obesity", "Goals"]
  },
  {
    id: "fc_special_034",
    front: "How many minutes of physical activity per week are typically required for long-term weight loss maintenance?",
    back: "250 to 300 minutes per week.",
    competency: "special-populations",
    difficulty: "hard",
    tags: ["Obesity", "Programming"]
  },
  {
    id: "fc_special_035",
    front: "What is Metabolic Syndrome?",
    back: "A cluster of conditions that occur together, increasing the risk of heart disease, stroke, and type 2 diabetes.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Metabolic Syndrome", "Pathology"]
  },
  {
    id: "fc_special_036",
    front: "List the components of Metabolic Syndrome.",
    back: "Abdominal obesity, high triglycerides, low HDL cholesterol, elevated blood pressure, and elevated fasting blood glucose.",
    competency: "special-populations",
    difficulty: "hard",
    tags: ["Metabolic Syndrome", "Diagnostic"]
  },
  {
    id: "fc_special_037",
    front: "What is non-specific low back pain?",
    back: "Back pain without a known specific underlying pathology (e.g., infection, tumor, osteoporosis, fracture, or inflammatory disorder).",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Low Back Pain", "Pathology"]
  },
  {
    id: "fc_special_038",
    front: "What is a general guideline for exercising with low back pain?",
    back: "Avoid exercise during acute flare-ups and avoid movements that reproduce or worsen the pain (centralization is good, peripheralization is bad).",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Low Back Pain", "Guidelines"]
  },
  {
    id: "fc_special_039",
    front: "In clients with low back pain, what muscle groups are often targeted for endurance training?",
    back: "The core muscles, including the transversus abdominis, multifidus, and erector spinae.",
    competency: "special-populations",
    difficulty: "medium",
    tags: ["Low Back Pain", "Programming"]
  },
  {
    id: "fc_special_040",
    front: "Why is muscular endurance often prioritized over muscular strength for the core in clients with low back pain?",
    back: "Core muscles need to fire continuously throughout the day to stabilize the spine, making endurance more critical than maximal strength for injury prevention.",
    competency: "special-populations",
    difficulty: "hard",
    tags: ["Low Back Pain", "Programming"]
  }
];
