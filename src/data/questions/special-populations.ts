export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  distractorExplanations: { optionIndex: number; text: string; }[];
  competency: 'special-populations';
  difficulty: 'easy' | 'medium' | 'hard';
  type: 'conceptual' | 'application' | 'scenario';
  tags: string[];
}

export const specialPopulationsQuestions: Question[] = [
  // CONCEPTUAL (1-10)
  {
    id: "q_special_001",
    text: "Which of the following physiological changes is most commonly associated with aging and impacts exercise programming?",
    options: ["Increased maximum heart rate", "Loss of muscle mass and strength", "Decreased resting blood pressure", "Increased bone mineral density"],
    correctIndex: 1,
    explanation: "Aging is commonly associated with sarcopenia, which is the age-related loss of muscle mass and strength. This decline can begin as early as age 30 but accelerates significantly after age 60. Resistance training is highly recommended to counteract these effects and preserve functional independence.",
    distractorExplanations: [
      { optionIndex: 0, text: "Maximum heart rate typically decreases with age due to changes in the sinoatrial node." },
      { optionIndex: 2, text: "Resting blood pressure often increases with age due to stiffening of the arterial walls." },
      { optionIndex: 3, text: "Bone mineral density generally decreases with age, increasing the risk of osteoporosis." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "conceptual",
    tags: ["older-adults", "physiology"]
  },
  {
    id: "q_special_002",
    text: "What is the primary safety concern when designing a resistance training program for youth?",
    options: ["Epiphyseal plate damage from improper form", "Stunted growth from lifting heavy weights", "Excessive muscle hypertrophy", "Decreased cardiovascular endurance"],
    correctIndex: 0,
    explanation: "The primary safety concern for youth resistance training is the potential for injury to the epiphyseal (growth) plates due to improper form or lifting maximal weights. However, supervised and technically sound resistance training is safe and does not stunt growth. The focus should always be on technique before adding resistance.",
    distractorExplanations: [
      { optionIndex: 1, text: "Research has debunked the myth that appropriate resistance training stunts growth in youth." },
      { optionIndex: 2, text: "Youth, especially before puberty, lack the testosterone levels required for excessive muscle hypertrophy." },
      { optionIndex: 3, text: "Resistance training does not decrease cardiovascular endurance; it can improve overall fitness." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "conceptual",
    tags: ["youth", "safety"]
  },
  {
    id: "q_special_003",
    text: "During the second and third trimesters of pregnancy, which exercise position should be avoided?",
    options: ["Seated", "Standing", "Supine", "Side-lying"],
    correctIndex: 2,
    explanation: "After the first trimester, pregnant women should avoid exercising in the supine position (lying flat on the back). The weight of the growing fetus can compress the inferior vena cava, reducing venous return and cardiac output. This can lead to supine hypotensive syndrome, causing dizziness and reduced blood flow to the fetus.",
    distractorExplanations: [
      { optionIndex: 0, text: "Seated exercises are generally safe and can help maintain balance." },
      { optionIndex: 1, text: "Standing exercises are appropriate but should be monitored for balance issues as the center of gravity shifts." },
      { optionIndex: 3, text: "Side-lying is a recommended alternative to supine positioning during pregnancy." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "conceptual",
    tags: ["pregnancy", "positioning"]
  },
  {
    id: "q_special_004",
    text: "According to guidelines for clients with obesity, what is the primary goal of an exercise program?",
    options: ["Rapid weight loss through high-intensity interval training", "Increasing caloric expenditure through aerobic activity", "Maximal strength development", "Improving flexibility to prevent joint pain"],
    correctIndex: 1,
    explanation: "For clients with obesity, the primary initial goal of an exercise program is to increase daily caloric expenditure to create a caloric deficit, mostly through moderate-intensity aerobic activity. This approach favors long-term adherence and gradual, sustainable weight loss. Resistance training is also important but secondary to increasing overall daily activity.",
    distractorExplanations: [
      { optionIndex: 0, text: "Rapid weight loss is often unsustainable, and high-intensity interval training may not be appropriate or safe initially for deconditioned clients with obesity." },
      { optionIndex: 2, text: "While improving strength is beneficial, maximal strength is not the primary goal for weight management." },
      { optionIndex: 3, text: "Flexibility is a component of fitness but does not significantly contribute to the primary goal of caloric expenditure." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "conceptual",
    tags: ["obesity", "programming"]
  },
  {
    id: "q_special_005",
    text: "Which of the following blood pressure readings is considered stage 1 hypertension?",
    options: ["118/78 mmHg", "125/79 mmHg", "132/85 mmHg", "145/95 mmHg"],
    correctIndex: 2,
    explanation: "According to the American Heart Association, Stage 1 hypertension is defined as a systolic blood pressure of 130-139 mmHg or a diastolic blood pressure of 80-89 mmHg. A reading of 132/85 mmHg falls into this category. Lifestyle modifications, including exercise, are highly recommended for this stage.",
    distractorExplanations: [
      { optionIndex: 0, text: "118/78 mmHg is considered normal blood pressure." },
      { optionIndex: 1, text: "125/79 mmHg is considered elevated blood pressure (systolic 120-129 and diastolic <80)." },
      { optionIndex: 3, text: "145/95 mmHg is considered Stage 2 hypertension (systolic 140 or higher, or diastolic 90 or higher)." }
    ],
    competency: "special-populations",
    difficulty: "hard",
    type: "conceptual",
    tags: ["hypertension", "assessment"]
  },
  {
    id: "q_special_006",
    text: "What is a critical consideration before a client with type 1 diabetes begins an exercise session?",
    options: ["Ensure their blood glucose is above 250 mg/dL", "Check their blood glucose to ensure it is between 100 and 250 mg/dL", "Administer a rapid-acting insulin dose immediately before", "Restrict fluid intake to prevent hyponatremia"],
    correctIndex: 1,
    explanation: "Before exercising, a client with type 1 diabetes should have a blood glucose level between 100 and 250 mg/dL. If it is below 100 mg/dL, they should consume a carbohydrate snack to prevent hypoglycemia. If it is above 250 mg/dL with ketones present, exercise should be avoided.",
    distractorExplanations: [
      { optionIndex: 0, text: "Exercising with a blood glucose above 250 mg/dL, especially if ketones are present, can lead to diabetic ketoacidosis." },
      { optionIndex: 2, text: "Administering insulin immediately before exercise can cause rapid and dangerous hypoglycemia." },
      { optionIndex: 3, text: "Adequate hydration is critical for clients with diabetes; fluid should not be restricted." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "conceptual",
    tags: ["diabetes", "safety"]
  },
  {
    id: "q_special_007",
    text: "Which type of arthritis is an autoimmune disease characterized by systemic inflammation of the joints?",
    options: ["Osteoarthritis", "Rheumatoid arthritis", "Gout", "Psoriatic arthritis"],
    correctIndex: 1,
    explanation: "Rheumatoid arthritis (RA) is an autoimmune disease where the body's immune system attacks its own tissues, leading to systemic inflammation, primarily in the synovial joints. Exercise programming for RA must account for periods of acute flare-ups where intensity and volume should be reduced. It differs from osteoarthritis, which is driven by mechanical wear and tear.",
    distractorExplanations: [
      { optionIndex: 0, text: "Osteoarthritis is a degenerative joint disease caused by wear and tear on the cartilage, not an autoimmune condition." },
      { optionIndex: 2, text: "Gout is a type of inflammatory arthritis caused by the buildup of uric acid crystals in a joint." },
      { optionIndex: 3, text: "While psoriatic arthritis is autoimmune, rheumatoid arthritis is the classic systemic inflammatory arthritis most commonly addressed in general CPT exams." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "conceptual",
    tags: ["arthritis", "physiology"]
  },
  {
    id: "q_special_008",
    text: "For a client with a history of non-specific low back pain, which core musculature should be prioritized for endurance training?",
    options: ["Rectus abdominis and external obliques", "Transverse abdominis and multifidi", "Erector spinae and latissimus dorsi", "Psoas major and iliacus"],
    correctIndex: 1,
    explanation: "For clients with low back pain, prioritizing the deep stabilizing muscles of the core, such as the transverse abdominis and the multifidi, is essential. These muscles provide segmental stability to the lumbar spine. Enhancing their endurance helps maintain proper spinal alignment during daily activities.",
    distractorExplanations: [
      { optionIndex: 0, text: "The rectus abdominis is a superficial muscle that produces spinal flexion; it is not a primary deep stabilizer." },
      { optionIndex: 2, text: "The erector spinae are global movers, and while important, the deep stabilizers must be functional first." },
      { optionIndex: 3, text: "The psoas and iliacus are hip flexors; overactivity here can exacerbate low back pain." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "conceptual",
    tags: ["low-back-pain", "corrective-exercise"]
  },
  {
    id: "q_special_009",
    text: "In corrective exercise, the 'lengthen' phase typically involves which of the following techniques?",
    options: ["Static stretching", "Plyometric training", "Isolated strengthening", "Dynamic movement preparation"],
    correctIndex: 0,
    explanation: "In a corrective exercise continuum, the 'lengthen' phase aims to increase the extensibility of overactive or shortened muscles. This is most commonly achieved through static stretching or neuromuscular stretching. It follows the 'inhibit' phase (like foam rolling) and precedes 'activation'.",
    distractorExplanations: [
      { optionIndex: 1, text: "Plyometric training is an advanced integration technique used for power, not for lengthening shortened tissue." },
      { optionIndex: 2, text: "Isolated strengthening is part of the 'activate' phase to strengthen underactive muscles." },
      { optionIndex: 3, text: "Dynamic movement is part of the 'integrate' phase to coordinate all muscle groups." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "conceptual",
    tags: ["corrective-exercise", "programming"]
  },
  {
    id: "q_special_010",
    text: "When a client presents with an undiagnosed, persistent sharp pain in their shoulder during overhead movements, what is the most appropriate action for a personal trainer?",
    options: ["Design a corrective exercise program to strengthen the rotator cuff", "Instruct the client to take ibuprofen and continue exercising", "Refer the client to a qualified healthcare professional", "Modify the exercise to a lighter weight and observe"],
    correctIndex: 2,
    explanation: "Personal trainers must operate within their scope of practice. Diagnosing pain or treating an undiagnosed injury is outside this scope. The most appropriate action is to refer the client to a medical professional, such as a physical therapist or physician, for evaluation before continuing exercise involving that joint.",
    distractorExplanations: [
      { optionIndex: 0, text: "Designing a corrective program for an undiagnosed sharp pain could exacerbate an underlying injury." },
      { optionIndex: 1, text: "Recommending medication is prescribing, which is outside the scope of practice for a personal trainer." },
      { optionIndex: 3, text: "While modifying exercise is a common strategy, persistent sharp pain requires medical clearance first." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "conceptual",
    tags: ["referrals", "scope-of-practice"]
  },

  // APPLICATION (11-25)
  {
    id: "q_special_011",
    text: "You are designing a program for a 72-year-old client with mild balance deficits. Which modification is most appropriate when introducing the squat exercise?",
    options: ["Have them perform barbell back squats with a spotter", "Use a stability ball against a wall for support", "Perform plyometric jump squats to build fast-twitch fibers", "Avoid squats entirely and use only seated leg extensions"],
    correctIndex: 1,
    explanation: "For an older adult with balance deficits, using a stability ball against a wall provides necessary support while still teaching the functional movement pattern of a squat. This minimizes the risk of falling while engaging the lower body musculature. Once balance improves, they can progress to unsupported variations.",
    distractorExplanations: [
      { optionIndex: 0, text: "Barbell back squats are too advanced and risky for a client with known balance deficits." },
      { optionIndex: 2, text: "Plyometrics are contraindicated for someone with balance issues and without a solid strength foundation." },
      { optionIndex: 3, text: "Avoiding squats entirely neglects a critical functional movement needed for activities of daily living." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "application",
    tags: ["older-adults", "modifications"]
  },
  {
    id: "q_special_012",
    text: "A 12-year-old client is performing a push-up but his lower back is sagging. What is the most appropriate cue or modification?",
    options: ["Tell him to push through the pain to build mental toughness", "Place a 10lb plate on his back to force core engagement", "Have him drop to his knees or perform an incline push-up to maintain a neutral spine", "Instruct him to hold his breath during the concentric phase"],
    correctIndex: 2,
    explanation: "If a youth client cannot maintain proper form, the exercise must be regressed. Dropping to the knees or performing an incline push-up reduces the resistance, allowing the client to maintain a neutral spine and properly engage the core. Technique is paramount in youth resistance training.",
    distractorExplanations: [
      { optionIndex: 0, text: "Pushing through pain or poor form is unsafe and can lead to injury." },
      { optionIndex: 1, text: "Adding weight when form is already compromised will increase the risk of lower back injury." },
      { optionIndex: 3, text: "Holding the breath (Valsalva maneuver) should be avoided in youth training due to cardiovascular strain." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "application",
    tags: ["youth", "modifications"]
  },
  {
    id: "q_special_013",
    text: "A pregnant client in her second trimester wants to continue core training. Which exercise is an appropriate alternative to traditional crunches?",
    options: ["Bicycle crunches on a mat", "Standing cable woodchops", "Supine straight leg raises", "Reverse crunches on a bench"],
    correctIndex: 1,
    explanation: "Standing cable woodchops are an excellent functional core exercise that keeps the client out of the supine position, which is contraindicated after the first trimester. It engages the obliques and transverse abdominis safely. It also helps with the rotational strength needed for daily tasks.",
    distractorExplanations: [
      { optionIndex: 0, text: "Bicycle crunches require a supine position, which should be avoided." },
      { optionIndex: 2, text: "Supine leg raises are performed on the back and place excessive shear force on the lumbar spine." },
      { optionIndex: 3, text: "Reverse crunches also require the client to be supine." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "application",
    tags: ["pregnancy", "programming"]
  },
  {
    id: "q_special_014",
    text: "When working with a client with obesity who experiences knee pain during treadmill walking, what is the best equipment alternative for aerobic conditioning?",
    options: ["Stair climber", "Rowing machine", "Recumbent stationary bike", "Running on an elliptical"],
    correctIndex: 2,
    explanation: "A recumbent stationary bike provides cardiovascular benefits while supporting the client's body weight, significantly reducing the impact and compressive forces on the knee joints. It also offers back support, making it comfortable and accessible for clients with obesity. This promotes adherence without exacerbating pain.",
    distractorExplanations: [
      { optionIndex: 0, text: "A stair climber places high compressive forces on the knees and is not appropriate for a client with knee pain." },
      { optionIndex: 1, text: "A rowing machine requires significant hip and knee flexion, which can be uncomfortable or painful for obese clients." },
      { optionIndex: 3, text: "While lower impact than running, an elliptical still requires standing and weight-bearing, which might agitate the knee." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "application",
    tags: ["obesity", "modifications"]
  },
  {
    id: "q_special_015",
    text: "A client with medically managed hypertension is performing a circuit. Which variable should be carefully monitored and minimized?",
    options: ["Rest periods between exercises", "Isometric holds and heavy lifting that induce the Valsalva maneuver", "The use of resistance bands instead of free weights", "Dynamic stretching during the warm-up"],
    correctIndex: 1,
    explanation: "For clients with hypertension, isometric holds and the Valsalva maneuver (holding breath during exertion) should be strictly avoided. These activities cause a rapid and significant spike in blood pressure, placing dangerous strain on the cardiovascular system. Breathing should be continuous throughout the exercise.",
    distractorExplanations: [
      { optionIndex: 0, text: "Rest periods should actually be adequate to allow blood pressure to normalize; minimizing them could keep BP elevated." },
      { optionIndex: 2, text: "Both resistance bands and free weights are acceptable, provided the intensity is appropriate and breathing is continuous." },
      { optionIndex: 3, text: "Dynamic stretching is a safe and recommended component of a warm-up." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "application",
    tags: ["hypertension", "safety"]
  },
  {
    id: "q_special_016",
    text: "During an outdoor training session, your client with type 2 diabetes begins to feel shaky, dizzy, and sweating profusely. What is the most immediate appropriate action?",
    options: ["Have them sit down and drink 4-8 ounces of juice or a sports drink", "Encourage them to push through to the end of the session", "Have them perform a cool-down walk to lower their heart rate", "Administer a shot of insulin immediately"],
    correctIndex: 0,
    explanation: "Shakiness, dizziness, and profuse sweating are classic signs of hypoglycemia (low blood sugar). The immediate response must be to provide a fast-acting carbohydrate, such as juice or a sports drink, to raise their blood glucose levels quickly. The session should be paused until symptoms resolve and blood sugar is re-checked.",
    distractorExplanations: [
      { optionIndex: 1, text: "Pushing through hypoglycemia is extremely dangerous and can lead to loss of consciousness or seizures." },
      { optionIndex: 2, text: "A cool-down walk will continue to burn glucose, worsening the hypoglycemia." },
      { optionIndex: 3, text: "Administering insulin would further lower blood glucose, which could be fatal in this situation." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "application",
    tags: ["diabetes", "emergency-response"]
  },
  {
    id: "q_special_017",
    text: "A client with osteoarthritis in their hips wants to improve cardiovascular fitness. Which modality is most appropriate to minimize joint stress?",
    options: ["High-impact aerobics class", "Treadmill jogging at a 5% incline", "Water aerobics or swimming", "Plyometric box jumps"],
    correctIndex: 2,
    explanation: "Water aerobics or swimming is highly recommended for clients with osteoarthritis, especially in weight-bearing joints like the hips. The buoyancy of the water unloads the joints, reducing pain and stress while still providing resistance for cardiovascular and muscular endurance conditioning. It allows for pain-free movement.",
    distractorExplanations: [
      { optionIndex: 0, text: "High-impact aerobics involves jumping, which places excessive stress on arthritic hip joints." },
      { optionIndex: 1, text: "Treadmill jogging is high-impact and can exacerbate osteoarthritis symptoms." },
      { optionIndex: 3, text: "Plyometrics are completely contraindicated due to the extreme impact forces generated." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "application",
    tags: ["arthritis", "programming"]
  },
  {
    id: "q_special_018",
    text: "A client with a history of low back pain is cleared for exercise. When programming for core stability, which exercise is best to start with?",
    options: ["Russian twists with a medicine ball", "Weighted back extensions on a Roman chair", "The bird-dog exercise", "Hanging leg raises"],
    correctIndex: 2,
    explanation: "The bird-dog exercise is excellent for clients with low back pain. It trains the core to stabilize the lumbar spine against rotational and extension forces while moving the extremities. It places very low compressive loads on the spine, making it a safe starting point.",
    distractorExplanations: [
      { optionIndex: 0, text: "Russian twists place rotational shear forces on the spine, which can aggravate low back pain." },
      { optionIndex: 1, text: "Weighted back extensions can cause hyperextension and place excessive stress on the lumbar facet joints." },
      { optionIndex: 3, text: "Hanging leg raises require significant core strength and often lead to spinal flexion, which may not be tolerated well." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "application",
    tags: ["low-back-pain", "exercise-selection"]
  },
  {
    id: "q_special_019",
    text: "During an overhead squat assessment, you notice the client's knees cave inward (knee valgus). Which muscle is likely overactive and requires lengthening?",
    options: ["Gluteus medius", "Vastus medialis oblique (VMO)", "Tensor fasciae latae (TFL) / Adductor complex", "Tibialis anterior"],
    correctIndex: 2,
    explanation: "Knee valgus (knees caving in) during a squat indicates that the adductor complex and the tensor fasciae latae (TFL) are overactive and short, pulling the femur into internal rotation and adduction. A corrective exercise strategy should begin by foam rolling and static stretching these muscles.",
    distractorExplanations: [
      { optionIndex: 0, text: "The gluteus medius is an abductor and is typically underactive/weak when the knees cave in." },
      { optionIndex: 1, text: "The VMO is a knee stabilizer that is often underactive in this dysfunction." },
      { optionIndex: 3, text: "The tibialis anterior is involved in dorsiflexion and its weakness might relate to flat feet, but the primary overactive muscles for knee valgus are the adductors/TFL." }
    ],
    competency: "special-populations",
    difficulty: "hard",
    type: "application",
    tags: ["corrective-exercise", "assessment"]
  },
  {
    id: "q_special_020",
    text: "Your client brings a note from their physical therapist indicating they have been discharged for a shoulder impingement but should 'avoid heavy overhead pressing.' Which exercise is the best alternative to a barbell shoulder press?",
    options: ["Dumbbell lateral raises to 90 degrees", "Behind-the-neck lat pulldowns", "Handstand push-ups", "Kettlebell snatches"],
    correctIndex: 0,
    explanation: "Dumbbell lateral raises to 90 degrees strengthen the deltoids without requiring full overhead shoulder flexion, which can pinch the rotator cuff tendons in someone with a history of impingement. Staying below or at shoulder height is a safe way to build strength while respecting the therapist's guidelines.",
    distractorExplanations: [
      { optionIndex: 1, text: "Behind-the-neck exercises place the shoulder in extreme external rotation and abduction, aggravating impingement." },
      { optionIndex: 2, text: "Handstand push-ups are a heavy overhead press and strictly violate the physical therapist's guidelines." },
      { optionIndex: 3, text: "Kettlebell snatches require explosive overhead movement, which is unsafe for a recent impingement recovery." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "application",
    tags: ["referrals", "modifications"]
  },
  {
    id: "q_special_021",
    text: "For an older adult client, how should the warm-up be adjusted compared to a younger, healthy adult?",
    options: ["It should be skipped to conserve energy for the main workout", "It should be shorter and consist only of static stretching", "It should be longer and incorporate more joint mobility and dynamic movements", "It should consist of high-intensity intervals to quickly raise heart rate"],
    correctIndex: 2,
    explanation: "Older adults often have decreased tissue elasticity and joint mobility. Therefore, their warm-up should be longer (10-15 minutes) and focus heavily on joint mobility, dynamic stretching, and gradually increasing blood flow. This ensures the neuromuscular system is fully prepared, reducing injury risk.",
    distractorExplanations: [
      { optionIndex: 0, text: "Skipping a warm-up increases the risk of musculoskeletal injury and cardiovascular events." },
      { optionIndex: 1, text: "Static stretching alone does not adequately increase core temperature or prepare the body for dynamic movement." },
      { optionIndex: 3, text: "High-intensity intervals are inappropriate for a warm-up and can be dangerous for older adults." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "application",
    tags: ["older-adults", "programming"]
  },
  {
    id: "q_special_022",
    text: "When coaching a youth athlete in a resistance training program, what is the most appropriate rep range for learning a new multi-joint exercise?",
    options: ["1-3 reps", "4-6 reps", "8-15 reps", "20-25 reps"],
    correctIndex: 2,
    explanation: "When youth athletes are learning a new exercise, the focus must be on motor learning and technique. A moderate rep range of 8-15 reps with light resistance allows for sufficient practice of the movement pattern without causing excessive fatigue that leads to form breakdown.",
    distractorExplanations: [
      { optionIndex: 0, text: "1-3 reps is for maximal strength, which is inappropriate and unsafe when learning a new movement." },
      { optionIndex: 1, text: "4-6 reps implies heavy weight, which should not be used before form is mastered." },
      { optionIndex: 3, text: "20-25 reps can lead to excessive muscular fatigue, causing technique to degrade during the set." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "application",
    tags: ["youth", "programming"]
  },
  {
    id: "q_special_023",
    text: "A client who is 30 weeks pregnant reports feeling dizzy when standing up quickly. How should the trainer manage her exercise transitions?",
    options: ["Tell her to drink a caffeinated pre-workout immediately", "Implement rapid position changes to train her orthostatic tolerance", "Allow extra time for transitions, moving slowly from seated to standing", "Cancel the session and tell her to go to the emergency room"],
    correctIndex: 2,
    explanation: "Dizziness upon standing (orthostatic hypotension) is common in later pregnancy due to cardiovascular changes. The trainer should manage this by allowing extended rest periods and coaching the client to transition positions very slowly (e.g., from floor to seated, then seated to standing) to allow blood pressure to stabilize.",
    distractorExplanations: [
      { optionIndex: 0, text: "Caffeine can increase heart rate excessively and is not recommended as a treatment for orthostatic hypotension." },
      { optionIndex: 1, text: "Rapid position changes will exacerbate the dizziness and increase the risk of fainting and falling." },
      { optionIndex: 3, text: "While the trainer should monitor her closely, mild dizziness upon standing can often be managed with slow transitions without needing an ER visit." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "application",
    tags: ["pregnancy", "safety"]
  },
  {
    id: "q_special_024",
    text: "You are training a client with obesity and note they have poor heat tolerance and sweat heavily during warm-ups. What environmental consideration is most important?",
    options: ["Train them in a heated room to maximize calorie burn", "Ensure the training environment is well-ventilated and temperature-controlled", "Have them wear heavy sweat suits to increase water weight loss", "Restrict water breaks to prevent them from feeling bloated"],
    correctIndex: 1,
    explanation: "Clients with obesity often have a lower tolerance for heat and a higher risk of heat exhaustion due to adipose tissue acting as insulation. Training must occur in a cool, well-ventilated environment. Frequent hydration breaks are essential to prevent heat-related illness.",
    distractorExplanations: [
      { optionIndex: 0, text: "Training in a heated room drastically increases the risk of heat stroke and provides no safe physiological benefit." },
      { optionIndex: 2, text: "Sweat suits cause dangerous dehydration and overheating; water weight loss is temporary and unsafe." },
      { optionIndex: 3, text: "Water must never be restricted, especially for clients prone to heavy sweating and overheating." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "application",
    tags: ["obesity", "safety"]
  },
  {
    id: "q_special_025",
    text: "A client with hypertension is taking beta-blockers. How will this medication affect their exercise response, and how should you monitor intensity?",
    options: ["Beta-blockers increase heart rate; monitor using max heart rate formulas", "Beta-blockers blunt the heart rate response; monitor using the Rating of Perceived Exertion (RPE)", "Beta-blockers cause hypoglycemia; monitor blood sugar every 10 minutes", "Beta-blockers improve aerobic capacity; use VO2 max testing daily"],
    correctIndex: 1,
    explanation: "Beta-blockers lower both resting and exercise heart rates, meaning standard heart rate formulas (like 220-age) will be inaccurate and over-predict their safe working zone. Trainers must use alternative methods, such as the Rating of Perceived Exertion (RPE) or the Talk Test, to accurately gauge exercise intensity.",
    distractorExplanations: [
      { optionIndex: 0, text: "Beta-blockers decrease, not increase, the heart rate response." },
      { optionIndex: 2, text: "While beta-blockers can mask hypoglycemia symptoms, they do not inherently cause it like insulin does." },
      { optionIndex: 3, text: "Beta-blockers can actually reduce exercise capacity slightly; daily VO2 max testing is impractical and unnecessary." }
    ],
    competency: "special-populations",
    difficulty: "hard",
    type: "application",
    tags: ["hypertension", "medications"]
  },

  // SCENARIO (26-40)
  {
    id: "q_special_026",
    text: "Martha is a 68-year-old client with osteopenia. She has no prior resistance training experience but is eager to build bone density. She walks briskly for 30 minutes a day. Which of the following is the best initial resistance training program for Martha?",
    options: ["Machine-based circuit training, 2 days a week, focusing on 1 set of 10-15 reps for major muscle groups.", "Barbell deadlifts and squats, 4 days a week, focusing on 3 sets of 4-6 reps.", "Brisk walking only; resistance training is too dangerous for someone with osteopenia.", "High-impact aerobics class with jumping jacks and burpees, 3 days a week."],
    correctIndex: 0,
    explanation: "For an older adult beginner with osteopenia, the goal is to safely introduce mechanical loading to stimulate bone growth while minimizing injury risk. Machine-based circuits provide a guided range of motion. Starting with 1 set of 10-15 reps 2 days a week builds a foundation before progressing to free weights.",
    distractorExplanations: [
      { optionIndex: 1, text: "Heavy barbell lifts are too advanced for a beginner with low bone density and pose a high risk of fracture." },
      { optionIndex: 2, text: "Resistance training is the most effective intervention for osteopenia; avoiding it deprives the client of essential benefits." },
      { optionIndex: 3, text: "High-impact jumping exercises could cause a fracture in fragile bones and should be avoided." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "scenario",
    tags: ["older-adults", "osteopenia", "programming"]
  },
  {
    id: "q_special_027",
    text: "Tommy is a 14-year-old basketball player who wants to increase his vertical jump. His parents want him to start a heavy weightlifting program immediately. He has never lifted weights before. How should you approach Tommy's training?",
    options: ["Start him on a 1RM testing protocol for squats and deadlifts to establish a baseline.", "Explain to the parents that he must first master bodyweight movements and fundamental lifting techniques before adding heavy resistance.", "Put him on a plyometric-only program to maximize explosive power quickly.", "Refuse to train him until he is 16, as weightlifting is unsafe for young teenagers."],
    correctIndex: 1,
    explanation: "For youth athletes, regardless of their athletic goals, technical mastery of fundamental movements (squat, hinge, push, pull) is an absolute prerequisite. Adding heavy resistance or advanced plyometrics before establishing core stability and proper form increases injury risk. Education of the parents is key here.",
    distractorExplanations: [
      { optionIndex: 0, text: "1RM testing is contraindicated for untrained youth due to high injury risk." },
      { optionIndex: 2, text: "Plyometrics require a strength base; an untrained youth should not start with an exclusively plyometric program." },
      { optionIndex: 3, text: "Properly supervised resistance training is safe and beneficial for 14-year-olds; there is no need to wait until 16." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "scenario",
    tags: ["youth", "sports-performance", "communication"]
  },
  {
    id: "q_special_028",
    text: "Sarah is 24 weeks pregnant. Before pregnancy, she ran 3 miles a day. She wants to continue running but complains of lower back and pelvic pain during her runs. What is the most appropriate recommendation?",
    options: ["Tell her to wear a tighter lifting belt to support her back while running.", "Advise her to push through the pain, as running is safe during pregnancy.", "Recommend she switch to a lower-impact cardiovascular exercise like stationary cycling or swimming.", "Tell her to stop all cardiovascular exercise until after delivery."],
    correctIndex: 2,
    explanation: "As pregnancy progresses, the hormone relaxin causes joint laxity, and the shifting center of gravity increases stress on the pelvis and lower back. High-impact activities like running can exacerbate this pain. Switching to lower-impact modalities like cycling or swimming maintains cardiovascular fitness while relieving joint stress.",
    distractorExplanations: [
      { optionIndex: 0, text: "A lifting belt is inappropriate and unsafe for a pregnant woman's abdomen." },
      { optionIndex: 1, text: "Pain should never be ignored; pushing through pelvic pain can lead to severe pelvic girdle dysfunction." },
      { optionIndex: 3, text: "Cardiovascular exercise is highly beneficial during pregnancy and should continue using modified, pain-free methods." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "scenario",
    tags: ["pregnancy", "modifications"]
  },
  {
    id: "q_special_029",
    text: "David is a client with obesity (BMI 35) who is highly self-conscious about working out in the main gym area. He struggles with motivation and feels intimidated. What is the best strategy to improve his adherence?",
    options: ["Take him to the busiest part of the gym to force him to overcome his fears.", "Design a high-intensity circuit to get results as fast as possible so he feels better.", "Start his sessions in a private studio or quiet corner, focusing on small, achievable behavioral goals.", "Tell him he needs to lose 20 pounds through diet before he can safely use the gym equipment."],
    correctIndex: 2,
    explanation: "Clients with obesity often face significant psychological barriers, including gym intimidation. Creating a safe, private environment builds trust and confidence. Setting small, achievable goals (like showing up 3 times a week) fosters self-efficacy, which is the strongest predictor of long-term adherence.",
    distractorExplanations: [
      { optionIndex: 0, text: "Forcing exposure to an intimidating environment will likely cause anxiety and lead to the client quitting." },
      { optionIndex: 1, text: "High-intensity circuits are physically inappropriate for a deconditioned client and can destroy motivation." },
      { optionIndex: 3, text: "Diet and exercise should be concurrent; delaying exercise prevents him from building healthy habits and muscle mass." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "scenario",
    tags: ["obesity", "psychology", "adherence"]
  },
  {
    id: "q_special_030",
    text: "Robert has stage 1 hypertension and is cleared for exercise. During his workout, he is performing a leg press and you notice his face turning red and he is holding his breath. What is your immediate course of action?",
    options: ["Encourage him to keep holding his breath to brace his core.", "Stop the set immediately, instruct him to breathe continuously, and lighten the weight if necessary.", "Have him immediately exit the machine and lie down on the floor with his feet elevated.", "Tell him to breathe out forcefully on the lowering (eccentric) phase of the lift."],
    correctIndex: 1,
    explanation: "Robert is performing the Valsalva maneuver, which causes a dangerous spike in blood pressure. For a hypertensive client, this is a critical safety issue. The trainer must stop the set, correct the breathing pattern (exhale on exertion/concentric, inhale on eccentric), and reduce the load if he cannot lift it without holding his breath.",
    distractorExplanations: [
      { optionIndex: 0, text: "Holding the breath is strictly contraindicated for hypertensive clients." },
      { optionIndex: 2, text: "Lying down with feet elevated is a treatment for shock/hypotension, not for a sudden hypertensive spike during lifting." },
      { optionIndex: 3, text: "He should exhale on the concentric (lifting) phase, not the eccentric (lowering) phase." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "scenario",
    tags: ["hypertension", "safety", "coaching"]
  },
  {
    id: "q_special_031",
    text: "Linda has type 2 diabetes and peripheral neuropathy, which causes numbness in her feet. She wants to start a walking program on the treadmill. What is a critical precaution the trainer must take?",
    options: ["Have her walk barefoot to improve sensory feedback.", "Ensure she has proper footwear and visually inspect her feet for blisters or sores after every session.", "Set the treadmill to a 10% incline to increase intensity quickly.", "Tell her she cannot use the treadmill and must only use the rowing machine."],
    correctIndex: 1,
    explanation: "Peripheral neuropathy reduces the ability to feel pain in the extremities. A client could develop a blister or ulcer on the treadmill and not notice it, leading to severe infection. Proper footwear and daily visual foot inspections are essential safety protocols for diabetic clients with neuropathy.",
    distractorExplanations: [
      { optionIndex: 0, text: "Walking barefoot drastically increases the risk of cuts and blisters, which is highly dangerous for someone with neuropathy." },
      { optionIndex: 2, text: "A high incline increases sheer force on the feet, raising the risk of blisters." },
      { optionIndex: 3, text: "The treadmill is acceptable if proper precautions are taken; it does not need to be completely avoided." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "scenario",
    tags: ["diabetes", "neuropathy", "safety"]
  },
  {
    id: "q_special_032",
    text: "James has rheumatoid arthritis. When he arrives for his session, he complains that his knees and wrists are swollen, red, and very painful today. What is the most appropriate action for today's session?",
    options: ["Perform heavy squats to strengthen the muscles around the inflamed joints.", "Avoid exercising the inflamed joints; focus on gentle range-of-motion or train unaffected body parts.", "Have him take ibuprofen and wait 20 minutes before starting a full-body circuit.", "Stretch the inflamed joints aggressively to break up scar tissue."],
    correctIndex: 1,
    explanation: "James is experiencing an acute flare-up of his rheumatoid arthritis. Exercising inflamed joints can cause further tissue damage. The trainer should modify the session by avoiding the affected joints, focusing on gentle mobility if tolerated, or training upper/lower body parts that are not experiencing a flare-up.",
    distractorExplanations: [
      { optionIndex: 0, text: "Heavy lifting on acutely inflamed joints is contraindicated and will worsen the condition." },
      { optionIndex: 2, text: "Trainers cannot prescribe medication, and masking the pain to perform a circuit is unsafe." },
      { optionIndex: 3, text: "Aggressive stretching of inflamed joints will increase pain and inflammation." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "scenario",
    tags: ["arthritis", "modifications"]
  },
  {
    id: "q_special_033",
    text: "Susan works at a desk for 10 hours a day. During her postural assessment, you observe a pronounced forward head posture and rounded shoulders (upper crossed syndrome). Which muscles should you aim to strengthen?",
    options: ["Pectoralis major and upper trapezius", "Rhomboids, middle/lower trapezius, and deep cervical flexors", "Latissimus dorsi and anterior deltoids", "Sternocleidomastoid and levator scapulae"],
    correctIndex: 1,
    explanation: "In upper crossed syndrome, the muscles on the posterior aspect of the upper back (rhomboids, lower/middle trapezius) and the deep cervical flexors in the neck become lengthened and underactive. A corrective program should focus on strengthening these muscles to pull the shoulders back and the head into proper alignment.",
    distractorExplanations: [
      { optionIndex: 0, text: "The pectoralis major and upper traps are typically overactive/short and need to be stretched, not strengthened." },
      { optionIndex: 2, text: "The latissimus dorsi is an internal rotator and often overactive in rounded shoulder postures." },
      { optionIndex: 3, text: "The SCM and levator scapulae are typically tight and overactive in forward head posture." }
    ],
    competency: "special-populations",
    difficulty: "hard",
    type: "scenario",
    tags: ["corrective-exercise", "posture"]
  },
  {
    id: "q_special_034",
    text: "Mark has chronic low back pain. His doctor cleared him for exercise, advising 'core strengthening.' Mark insists he wants to do 100 sit-ups a day. How should you educate Mark?",
    options: ["Agree with him and hold his feet while he does the sit-ups.", "Explain that sit-ups place high compressive forces on the lumbar discs and suggest planks and bird-dogs instead.", "Tell him sit-ups are only for athletes and he isn't fit enough yet.", "Suggest he use a decline bench to make the sit-ups more effective for his back."],
    correctIndex: 1,
    explanation: "Sit-ups involve repetitive spinal flexion, which places significant compressive shear forces on the lumbar intervertebral discs. This can aggravate or cause low back pain. The trainer must educate the client on spinal mechanics and offer safer alternatives like planks, which train core stability without spinal motion.",
    distractorExplanations: [
      { optionIndex: 0, text: "Holding the feet during sit-ups increases hip flexor activation, which can further pull on the lumbar spine and worsen back pain." },
      { optionIndex: 2, text: "This is condescending and inaccurate; sit-ups are mechanically risky for most populations, not just a matter of fitness level." },
      { optionIndex: 3, text: "A decline bench increases the load and shear forces on the spine, making the exercise even more dangerous." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "scenario",
    tags: ["low-back-pain", "communication", "programming"]
  },
  {
    id: "q_special_035",
    text: "During a session, your client suddenly complains of a sharp, radiating pain down their right leg when performing a deadlift. They have no previous history of back injuries. What is your immediate and follow-up action?",
    options: ["Have them stretch their hamstrings immediately to relieve the nerve tension.", "Stop the exercise, assess if it's muscle soreness, and have them try again with a lighter weight.", "Stop the session immediately, recommend they see a physician, and document the incident.", "Perform a massage on their lower back to release the muscle spasm."],
    correctIndex: 2,
    explanation: "Sharp, radiating pain down the leg (sciatica) during a heavy lift is a red flag for a potential disc herniation or nerve impingement. The trainer must stop the session immediately to prevent further harm, refer the client to a medical professional for diagnosis, and carefully document the event for liability and safety records.",
    distractorExplanations: [
      { optionIndex: 0, text: "Stretching a potentially impinged nerve can cause severe damage." },
      { optionIndex: 1, text: "Radiating pain is not muscle soreness; trying the exercise again could cause catastrophic spinal injury." },
      { optionIndex: 3, text: "Manual therapy/massage for an acute injury is outside the scope of practice and could worsen a disc issue." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "scenario",
    tags: ["referrals", "safety", "scope-of-practice"]
  },
  {
    id: "q_special_036",
    text: "An 80-year-old client with osteoporosis wants to improve her balance to prevent falls. Which progression of balance exercises is most appropriate?",
    options: ["Single-leg stand on a Bosu ball -> Single-leg stand with eyes closed -> Box jumps", "Tandem stance on firm ground -> Single-leg stand holding a chair -> Single-leg stand unassisted", "Standing on a foam pad -> Walking lunges with dumbbells -> Plyometric bounding", "Seated leg extensions -> Seated leg curls -> Seated calf raises"],
    correctIndex: 1,
    explanation: "For an elderly client with osteoporosis, balance training must progress safely from stable, assisted environments to slightly more challenging ones without adding impact. Tandem stance (heel-to-toe) is a safe start, progressing to single-leg with a support (chair), and finally single-leg unassisted. This minimizes fall risk during training.",
    distractorExplanations: [
      { optionIndex: 0, text: "Bosu balls and box jumps are highly dangerous for an 80-year-old with fragile bones." },
      { optionIndex: 2, text: "Plyometric bounding involves high impact forces that can cause fractures in osteoporotic clients." },
      { optionIndex: 3, text: "These are seated strength exercises, not balance exercises, and do not train proprioception." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "scenario",
    tags: ["older-adults", "balance", "osteoporosis"]
  },
  {
    id: "q_special_037",
    text: "A 16-year-old female client has a goal of 'getting toned' but expresses fear of becoming 'too bulky' from lifting weights. How should you approach her programming and education?",
    options: ["Assure her she won't get bulky, and restrict her to using 3-pound dumbbells for high reps.", "Explain that females typically lack the testosterone for massive hypertrophy, and program a balanced resistance routine.", "Tell her to only do cardio and avoid the weight room altogether.", "Put her on a bodybuilding split and tell her she is wrong about getting bulky."],
    correctIndex: 1,
    explanation: "Education is a key component of personal training. The trainer should explain the physiological differences that make massive hypertrophy difficult for most females (lower testosterone) and design a balanced program that builds functional strength and lean muscle, which achieves the 'toned' look she desires.",
    distractorExplanations: [
      { optionIndex: 0, text: "Restricting her to tiny weights will not provide enough overload to achieve her goals of increasing lean tissue." },
      { optionIndex: 2, text: "Cardio alone will not build the muscle required for a 'toned' appearance and ignores the benefits of resistance training." },
      { optionIndex: 3, text: "Invalidating her feelings and forcing a bodybuilding split damages rapport and may cause her to quit." }
    ],
    competency: "special-populations",
    difficulty: "easy",
    type: "scenario",
    tags: ["youth", "communication", "programming"]
  },
  {
    id: "q_special_038",
    text: "A client who is 3 months postpartum wants to resume high-intensity interval training. During a basic core assessment, you notice a 3-finger gap along her linea alba. What is the appropriate next step?",
    options: ["Clear her for HIIT, as the gap is normal and will heal on its own.", "Focus heavily on crunch variations to pull the abdominal muscles back together.", "Avoid exercises that create high intra-abdominal pressure and refer her to a pelvic floor physical therapist.", "Have her wear an abdominal binder and proceed with heavy squats and deadlifts."],
    correctIndex: 2,
    explanation: "A 3-finger gap indicates diastasis recti (separation of the abdominal muscles). High-intensity exercises and movements creating high intra-abdominal pressure (crunches, heavy lifting) can worsen the condition. The trainer should modify the program and refer her to a specialized physical therapist for proper rehabilitation.",
    distractorExplanations: [
      { optionIndex: 0, text: "A 3-finger gap requires attention; HIIT can cause further separation or pelvic floor issues." },
      { optionIndex: 1, text: "Crunches increase intra-abdominal pressure and cause the abdominal wall to bulge, worsening diastasis recti." },
      { optionIndex: 3, text: "Heavy lifting creates massive intra-abdominal pressure, which is unsafe until the core is functionally rehabilitated." }
    ],
    competency: "special-populations",
    difficulty: "hard",
    type: "scenario",
    tags: ["pregnancy", "postpartum", "referrals"]
  },
  {
    id: "q_special_039",
    text: "A client with type 2 diabetes checks his blood sugar before a session. It is 85 mg/dL. He feels fine and wants to start the workout. What should you instruct him to do?",
    options: ["Begin the workout immediately to capitalize on his good energy.", "Consume a carbohydrate-rich snack, wait 15-30 minutes, and recheck his blood sugar before exercising.", "Administer an insulin shot to stabilize his blood sugar during the workout.", "Tell him he cannot work out today and send him home."],
    correctIndex: 1,
    explanation: "A pre-exercise blood glucose level below 100 mg/dL places the client at high risk for developing hypoglycemia during the workout. The protocol is to consume 15-30 grams of fast-acting carbohydrates, wait, and recheck. Exercise can begin safely once levels are above 100 mg/dL.",
    distractorExplanations: [
      { optionIndex: 0, text: "Starting exercise at 85 mg/dL will cause blood sugar to drop further, leading to hypoglycemia." },
      { optionIndex: 2, text: "Insulin lowers blood sugar; administering it now would cause severe and immediate hypoglycemia." },
      { optionIndex: 3, text: "It is not necessary to cancel the session; the condition is easily managed with a pre-workout snack." }
    ],
    competency: "special-populations",
    difficulty: "medium",
    type: "scenario",
    tags: ["diabetes", "safety", "protocol"]
  },
  {
    id: "q_special_040",
    text: "During a dynamic assessment, you notice your client's feet turn outward (external rotation) during a squat. According to the corrective exercise continuum, which muscles should be targeted during the 'activate' phase?",
    options: ["Gastrocnemius and Soleus", "Biceps femoris (short head) and TFL", "Medial gastrocnemius, medial hamstring complex, and gracilis", "Piriformis and gluteus maximus"],
    correctIndex: 2,
    explanation: "Feet turning out indicates that the lateral muscles (lateral gastrocnemius, biceps femoris) are overactive/short, and the medial muscles are underactive/weak. To correct this, the 'activate' phase (isolated strengthening) should target the medial gastrocnemius, medial hamstrings, and gracilis to pull the foot back into neutral alignment.",
    distractorExplanations: [
      { optionIndex: 0, text: "The gastrocnemius (lateral head) and soleus are often overactive and require lengthening, not activation." },
      { optionIndex: 1, text: "The short head of the biceps femoris and TFL are overactive external rotators that need to be inhibited/lengthened." },
      { optionIndex: 3, text: "While the gluteus maximus is often weak, the specific muscles responsible for internal rotation of the lower leg need targeted activation for this specific impairment." }
    ],
    competency: "special-populations",
    difficulty: "hard",
    type: "scenario",
    tags: ["corrective-exercise", "assessment", "programming"]
  }
];
