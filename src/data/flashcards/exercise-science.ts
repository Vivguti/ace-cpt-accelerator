export type Difficulty = 'easy' | 'medium' | 'hard';
export type Competency = 'exercise-science' | 'anatomy-biomechanics' | 'fitness-assessment' | 'program-design' | 'behavior-change' | 'special-populations' | 'professional-responsibilities';

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  competency: Competency;
  difficulty: Difficulty;
  tags: string[];
  hint?: string;
}

export const exerciseScienceFlashcards: Flashcard[] = [
  // ATP-PC System (1-10)
  {
    id: 'fc_science_001',
    front: 'What is the primary fuel source for the ATP-PC system?',
    back: 'Phosphocreatine (PC)',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['ATP-PC', 'energy-systems', 'metabolism']
  },
  {
    id: 'fc_science_002',
    front: 'How long does the ATP-PC system provide energy for maximal-intensity exercise?',
    back: 'Up to 10-15 seconds',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['ATP-PC', 'energy-systems', 'duration']
  },
  {
    id: 'fc_science_003',
    front: 'Does the ATP-PC system require oxygen to function?',
    back: 'No, it is an anaerobic system.',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['ATP-PC', 'energy-systems', 'anaerobic']
  },
  {
    id: 'fc_science_004',
    front: 'Which energy system is predominantly active during a 1-repetition maximum (1RM) lift?',
    back: 'The ATP-PC system',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['ATP-PC', 'energy-systems', 'resistance-training']
  },
  {
    id: 'fc_science_005',
    front: 'How long does it typically take for ATP and PC stores to fully replenish after depletion?',
    back: 'Approximately 3 to 5 minutes',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['ATP-PC', 'energy-systems', 'recovery']
  },
  {
    id: 'fc_science_006',
    front: 'What are the by-products of the ATP-PC energy system?',
    back: 'There are no fatiguing by-products (only heat and inorganic phosphate).',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['ATP-PC', 'energy-systems', 'metabolism']
  },
  {
    id: 'fc_science_007',
    front: 'What enzyme catalyzes the breakdown of phosphocreatine to produce ATP?',
    back: 'Creatine kinase',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['ATP-PC', 'enzymes', 'metabolism']
  },
  {
    id: 'fc_science_008',
    front: 'What type of muscle fibers rely most heavily on the ATP-PC system?',
    back: 'Type IIx (fast-twitch) muscle fibers',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['ATP-PC', 'muscle-fibers', 'energy-systems']
  },
  {
    id: 'fc_science_009',
    front: 'In what cellular compartment does the ATP-PC system operate?',
    back: 'The sarcoplasm (cytoplasm) of the muscle cell',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['ATP-PC', 'cellular-biology', 'energy-systems']
  },
  {
    id: 'fc_science_010',
    front: 'Which energy system produces ATP at the fastest rate?',
    back: 'The ATP-PC system',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['ATP-PC', 'energy-systems', 'rate']
  },
  
  // Glycolytic System (11-20)
  {
    id: 'fc_science_011',
    front: 'What is the primary fuel source for the glycolytic energy system?',
    back: 'Carbohydrates (Glucose and muscle glycogen)',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['glycolytic', 'energy-systems', 'macronutrients']
  },
  {
    id: 'fc_science_012',
    front: 'How long does the glycolytic system serve as the primary energy source during intense exercise?',
    back: 'Roughly 15 seconds to 2 minutes',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['glycolytic', 'energy-systems', 'duration']
  },
  {
    id: 'fc_science_013',
    front: 'What is the end product of fast (anaerobic) glycolysis?',
    back: 'Lactic acid / Lactate',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['glycolytic', 'energy-systems', 'metabolism']
  },
  {
    id: 'fc_science_014',
    front: 'What primarily causes the "burn" felt in muscles during intense, short-duration exercise?',
    back: 'The accumulation of hydrogen ions (H+), causing a drop in tissue pH (not lactate itself).',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['glycolytic', 'fatigue', 'metabolism'],
    hint: 'Think about acidity.'
  },
  {
    id: 'fc_science_015',
    front: 'Is glycolysis an aerobic or anaerobic process?',
    back: 'It can be both, but it is primarily known as an anaerobic process (fast glycolysis) when oxygen is insufficient.',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['glycolytic', 'energy-systems', 'anaerobic']
  },
  {
    id: 'fc_science_016',
    front: 'How many net ATP are produced from the breakdown of one blood glucose molecule during fast glycolysis?',
    back: '2 net ATP',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['glycolytic', 'metabolism', 'ATP']
  },
  {
    id: 'fc_science_017',
    front: 'How many net ATP are produced from one molecule of muscle glycogen during glycolysis?',
    back: '3 net ATP',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['glycolytic', 'metabolism', 'ATP']
  },
  {
    id: 'fc_science_018',
    front: 'What happens to pyruvate at the end of glycolysis when adequate oxygen is available?',
    back: 'It is converted to acetyl-CoA and enters the mitochondria for the Krebs cycle.',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['glycolytic', 'aerobic', 'metabolism']
  },
  {
    id: 'fc_science_019',
    front: 'Name a sports event that heavily relies on the glycolytic system.',
    back: 'A 400m sprint, 100m swim, or a fast break in basketball.',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['glycolytic', 'sports', 'energy-systems']
  },
  {
    id: 'fc_science_020',
    front: 'What is the Cori cycle?',
    back: 'The process by which lactate is transported to the liver and converted back into glucose (gluconeogenesis).',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['glycolytic', 'liver', 'metabolism']
  },

  // Oxidative System (21-30)
  {
    id: 'fc_science_021',
    front: 'What is the primary energy system for activities lasting longer than 2-3 minutes?',
    back: 'The Oxidative (Aerobic) system',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['oxidative', 'energy-systems', 'endurance']
  },
  {
    id: 'fc_science_022',
    front: 'Which cellular organelle is the site of aerobic ATP production?',
    back: 'Mitochondria',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['oxidative', 'cellular-biology', 'energy-systems']
  },
  {
    id: 'fc_science_023',
    front: 'What three macronutrients can the oxidative system use for fuel?',
    back: 'Carbohydrates, fats, and proteins',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['oxidative', 'macronutrients', 'metabolism']
  },
  {
    id: 'fc_science_024',
    front: 'How many total ATP are approximately produced from the complete oxidation of one glucose molecule?',
    back: '36 to 38 ATP',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['oxidative', 'ATP', 'metabolism']
  },
  {
    id: 'fc_science_025',
    front: 'What is beta-oxidation?',
    back: 'The process of breaking down free fatty acids into acetyl-CoA so they can enter the Krebs cycle.',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['oxidative', 'fats', 'metabolism']
  },
  {
    id: 'fc_science_026',
    front: 'Which energy system yields the highest total amount of ATP but at the slowest rate?',
    back: 'The Oxidative system',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['oxidative', 'energy-systems', 'ATP']
  },
  {
    id: 'fc_science_027',
    front: 'What are the main by-products of the oxidative system?',
    back: 'Water and carbon dioxide',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['oxidative', 'metabolism', 'respiration']
  },
  {
    id: 'fc_science_028',
    front: 'At rest, approximately what percentage of ATP is derived from fats versus carbohydrates?',
    back: 'About 70% from fats and 30% from carbohydrates',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['oxidative', 'metabolism', 'fats']
  },
  {
    id: 'fc_science_029',
    front: 'What happens to the Respiratory Exchange Ratio (RER) as exercise intensity increases?',
    back: 'It approaches 1.0, indicating a shift from fat utilization toward carbohydrate utilization.',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['oxidative', 'RER', 'intensity']
  },
  {
    id: 'fc_science_030',
    front: 'What is the "crossover concept" in exercise physiology?',
    back: 'The physiological shift from fat reliance to carbohydrate reliance as exercise intensity increases.',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['oxidative', 'crossover-concept', 'metabolism']
  },

  // Cardiovascular Physiology (31-45)
  {
    id: 'fc_science_031',
    front: 'What is the formula for cardiac output (Q)?',
    back: 'Heart Rate (HR) x Stroke Volume (SV)',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['cardiovascular', 'cardiac-output', 'formulas']
  },
  {
    id: 'fc_science_032',
    front: 'What is stroke volume?',
    back: 'The amount of blood ejected from the left ventricle of the heart per beat.',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['cardiovascular', 'stroke-volume', 'anatomy']
  },
  {
    id: 'fc_science_033',
    front: 'How does chronic aerobic training affect resting heart rate?',
    back: 'It decreases resting heart rate due to an increased stroke volume.',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['cardiovascular', 'adaptations', 'heart-rate']
  },
  {
    id: 'fc_science_034',
    front: 'What is the Frank-Starling mechanism?',
    back: 'The principle that an increased venous return stretches the ventricle, leading to a more forceful contraction and increased stroke volume.',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['cardiovascular', 'stroke-volume', 'physiology']
  },
  {
    id: 'fc_science_035',
    front: 'What is considered a normal resting blood pressure?',
    back: 'Less than 120/80 mmHg',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['cardiovascular', 'blood-pressure', 'health-metrics']
  },
  {
    id: 'fc_science_036',
    front: 'During a graded aerobic exercise test, what happens to systolic blood pressure?',
    back: 'It increases linearly with exercise intensity.',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['cardiovascular', 'blood-pressure', 'exercise-response']
  },
  {
    id: 'fc_science_037',
    front: 'What happens to diastolic blood pressure during dynamic aerobic exercise?',
    back: 'It generally stays the same or decreases slightly due to vasodilation in working muscles.',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['cardiovascular', 'blood-pressure', 'exercise-response']
  },
  {
    id: 'fc_science_038',
    front: 'What does the a-vO2 difference measure?',
    back: 'The difference in oxygen content between arterial and venous blood, reflecting how much oxygen the tissues extracted.',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['cardiovascular', 'a-vO2', 'oxygen']
  },
  {
    id: 'fc_science_039',
    front: 'How does exercise affect the a-vO2 difference?',
    back: 'It increases, because active muscles extract more oxygen from the arterial blood.',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['cardiovascular', 'a-vO2', 'exercise-response']
  },
  {
    id: 'fc_science_040',
    front: 'What is VO2 max?',
    back: 'The maximum rate at which the body can transport and utilize oxygen during maximal exercise.',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['cardiovascular', 'VO2max', 'fitness']
  },
  {
    id: 'fc_science_041',
    front: 'What is the SA node?',
    back: 'The pacemaker of the heart, located in the right atrium, which initiates the electrical impulses for heartbeats.',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['cardiovascular', 'anatomy', 'heart']
  },
  {
    id: 'fc_science_042',
    front: 'Which blood vessels are the primary site for gas, nutrient, and waste exchange?',
    back: 'Capillaries',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['cardiovascular', 'anatomy', 'vessels']
  },
  {
    id: 'fc_science_043',
    front: 'During exercise, how is blood flow redistributed?',
    back: 'Through vasodilation in active skeletal muscles and vasoconstriction in inactive organs (like the digestive tract).',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['cardiovascular', 'blood-flow', 'exercise-response']
  },
  {
    id: 'fc_science_044',
    front: 'How does blood volume adapt to chronic endurance training?',
    back: 'Total blood volume and blood plasma volume increase.',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['cardiovascular', 'adaptations', 'blood']
  },
  {
    id: 'fc_science_045',
    front: 'What is cardiovascular drift?',
    back: 'The gradual increase in heart rate during prolonged steady-state exercise, often due to dehydration and a decrease in stroke volume.',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['cardiovascular', 'heart-rate', 'exercise-response']
  },

  // Muscle Physiology (46-60)
  {
    id: 'fc_science_046',
    front: 'What is the basic contractile unit of a skeletal muscle fiber?',
    back: 'The sarcomere',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['muscle', 'anatomy', 'sarcomere']
  },
  {
    id: 'fc_science_047',
    front: 'Which two myofilaments are primarily responsible for muscle contraction?',
    back: 'Actin (thin filament) and myosin (thick filament)',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['muscle', 'anatomy', 'filaments']
  },
  {
    id: 'fc_science_048',
    front: 'What does the Sliding Filament Theory describe?',
    back: 'The process where actin filaments slide inward over myosin filaments, shortening the sarcomere and causing muscle contraction.',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['muscle', 'contraction', 'theory']
  },
  {
    id: 'fc_science_049',
    front: 'What is a motor unit?',
    back: 'A single motor neuron and all the muscle fibers it innervates.',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['muscle', 'nervous-system', 'motor-unit']
  },
  {
    id: 'fc_science_050',
    front: 'What is the "all-or-none" principle of muscle contraction?',
    back: 'When a motor unit is stimulated, all of its associated muscle fibers contract maximally, or they do not contract at all.',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['muscle', 'nervous-system', 'principles']
  },
  {
    id: 'fc_science_051',
    front: 'Describe the characteristics of Type I muscle fibers.',
    back: 'Slow-twitch, highly fatigue-resistant, high oxidative capacity; ideal for endurance activities.',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['muscle', 'fiber-types', 'endurance']
  },
  {
    id: 'fc_science_052',
    front: 'Describe the characteristics of Type IIx muscle fibers.',
    back: 'Fast-twitch, low endurance, high force output; rely heavily on anaerobic energy pathways.',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['muscle', 'fiber-types', 'power']
  },
  {
    id: 'fc_science_053',
    front: 'What mineral is essential for exposing the binding sites on actin so myosin can attach?',
    back: 'Calcium',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['muscle', 'contraction', 'minerals']
  },
  {
    id: 'fc_science_054',
    front: 'What role does ATP play directly in the cross-bridge cycle of muscle contraction?',
    back: 'It binds to the myosin head, causing it to detach from actin and reset for the next pull.',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['muscle', 'contraction', 'ATP']
  },
  {
    id: 'fc_science_055',
    front: 'What is the size principle of motor unit recruitment?',
    back: 'Motor units are recruited in order of size, from smallest (Type I fibers) to largest (Type II fibers), depending on force requirements.',
    competency: 'exercise-science',
    difficulty: 'medium',
    tags: ['muscle', 'nervous-system', 'recruitment']
  },
  {
    id: 'fc_science_056',
    front: 'What is a concentric muscle contraction?',
    back: 'A contraction in which the muscle shortens as it produces force, overcoming an external resistance.',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['muscle', 'contraction-types', 'kinesiology']
  },
  {
    id: 'fc_science_057',
    front: 'What is an eccentric muscle contraction?',
    back: 'A contraction in which the muscle lengthens as it produces force, typically resisting or decelerating a load.',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['muscle', 'contraction-types', 'kinesiology']
  },
  {
    id: 'fc_science_058',
    front: 'What is an isometric muscle contraction?',
    back: 'A contraction in which the muscle produces force but its length remains unchanged (no joint movement).',
    competency: 'exercise-science',
    difficulty: 'easy',
    tags: ['muscle', 'contraction-types', 'kinesiology']
  },
  {
    id: 'fc_science_059',
    front: 'What are muscle spindles sensitive to?',
    back: 'Changes in muscle length and the rate at which that length changes (triggers the stretch reflex).',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['muscle', 'proprioceptors', 'nervous-system']
  },
  {
    id: 'fc_science_060',
    front: 'What is the function of Golgi Tendon Organs (GTOs)?',
    back: 'They sense changes in muscle tension and can reflexively inhibit muscle contraction to prevent injury (autogenic inhibition).',
    competency: 'exercise-science',
    difficulty: 'hard',
    tags: ['muscle', 'proprioceptors', 'nervous-system']
  }
];
