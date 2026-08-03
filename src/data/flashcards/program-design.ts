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

export const programDesignFlashcards: Flashcard[] = [
  // ACE IFT Model phases (8)
  {
    id: 'fc_program_001',
    front: 'What are the two training components of the ACE IFT Model?',
    back: '1. Cardiorespiratory Training\n2. Muscular Training',
    competency: 'program-design',
    difficulty: 'easy',
    tags: ['IFT Model', 'Cardiorespiratory', 'Muscular Training'],
    hint: 'Think of the two main types of exercise: one for the heart/lungs, one for muscles.'
  },
  {
    id: 'fc_program_002',
    front: 'What is Phase 1 of Cardiorespiratory Training in the ACE IFT Model?',
    back: 'Base Training: Focus on establishing a baseline of aerobic fitness to improve health, energy, and mood. All exercise should fall below the first ventilatory threshold (VT1).',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['IFT Model', 'Cardiorespiratory', 'Base Training']
  },
  {
    id: 'fc_program_003',
    front: 'What is Phase 2 of Cardiorespiratory Training in the ACE IFT Model?',
    back: 'Fitness Training: Focus on enhancing aerobic efficiency by progressing duration and frequency, and integrating intervals at and above VT1, but just below VT2.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['IFT Model', 'Cardiorespiratory', 'Fitness Training']
  },
  {
    id: 'fc_program_004',
    front: 'What is Phase 3 of Cardiorespiratory Training in the ACE IFT Model?',
    back: 'Performance Training: Focus on success in endurance sports and events. Includes intervals at and above VT2 to improve anaerobic power and capacity.',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['IFT Model', 'Cardiorespiratory', 'Performance Training']
  },
  {
    id: 'fc_program_005',
    front: 'What is Phase 1 of Muscular Training in the ACE IFT Model?',
    back: 'Functional Training: Focus on establishing, or reestablishing, postural stability and kinetic chain mobility through exercise focusing on core function and balance.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['IFT Model', 'Muscular Training', 'Functional Training']
  },
  {
    id: 'fc_program_006',
    front: 'What is Phase 2 of Muscular Training in the ACE IFT Model?',
    back: 'Movement Training: Focus on developing good movement patterns without compromising postural or joint stability. Includes the five primary movement patterns.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['IFT Model', 'Muscular Training', 'Movement Training']
  },
  {
    id: 'fc_program_007',
    front: 'What is Phase 3 of Muscular Training in the ACE IFT Model?',
    back: 'Load/Speed Training: Focus on applying external loads to movements to improve muscular strength, endurance, and hypertrophy, or increasing speed for power and agility.',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['IFT Model', 'Muscular Training', 'Load/Speed Training']
  },
  {
    id: 'fc_program_008',
    front: 'What are the five primary movement patterns focused on in Movement Training (Phase 2)?',
    back: '1. Bend-and-lift\n2. Single-leg\n3. Pushing\n4. Pulling\n5. Rotational',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['IFT Model', 'Movement Patterns'],
    hint: 'Think of basic human motions like squatting, lunging, pushing a door, pulling a rope, and twisting.'
  },

  // FITT-VP (8)
  {
    id: 'fc_program_009',
    front: 'What does the FITT-VP acronym stand for?',
    back: 'Frequency, Intensity, Time, Type, Volume, Progression.',
    competency: 'program-design',
    difficulty: 'easy',
    tags: ['FITT-VP', 'Programming Variables']
  },
  {
    id: 'fc_program_010',
    front: 'In the FITT-VP principle, how is "Frequency" defined?',
    back: 'The number of days per week that an individual engages in physical activity or exercise.',
    competency: 'program-design',
    difficulty: 'easy',
    tags: ['FITT-VP', 'Frequency']
  },
  {
    id: 'fc_program_011',
    front: 'What is the recommended Frequency for moderate-intensity aerobic exercise?',
    back: 'At least 5 days per week.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['FITT-VP', 'Cardiorespiratory', 'Guidelines']
  },
  {
    id: 'fc_program_012',
    front: 'In the FITT-VP principle, what does "Intensity" refer to?',
    back: 'How hard the individual works during the exercise session (e.g., % heart rate reserve, % 1-RM, RPE).',
    competency: 'program-design',
    difficulty: 'easy',
    tags: ['FITT-VP', 'Intensity']
  },
  {
    id: 'fc_program_013',
    front: 'What is the recommended Time (duration) for moderate-intensity aerobic exercise per week?',
    back: 'A minimum of 150 minutes per week (or 75 minutes of vigorous-intensity).',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['FITT-VP', 'Time', 'Guidelines']
  },
  {
    id: 'fc_program_014',
    front: 'How is "Volume" calculated in the FITT-VP principle for resistance training?',
    back: 'Sets × Reps × Weight (load) lifted.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['FITT-VP', 'Volume', 'Resistance Training']
  },
  {
    id: 'fc_program_015',
    front: 'What is the general guideline for "Progression" in cardiovascular training?',
    back: 'Increase duration by no more than 10% per week to avoid overtraining and injury.',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['FITT-VP', 'Progression', 'Guidelines']
  },
  {
    id: 'fc_program_016',
    front: 'In FITT-VP, what does "Type" refer to?',
    back: 'The specific mode of exercise being performed (e.g., cycling, free weights, yoga).',
    competency: 'program-design',
    difficulty: 'easy',
    tags: ['FITT-VP', 'Type']
  },

  // Rep ranges (8)
  {
    id: 'fc_program_017',
    front: 'What is the recommended repetition range for muscular strength?',
    back: 'Less than or equal to 6 repetitions.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Resistance Training', 'Strength', 'Reps']
  },
  {
    id: 'fc_program_018',
    front: 'What is the recommended repetition range for muscular hypertrophy?',
    back: '6 to 12 repetitions.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Resistance Training', 'Hypertrophy', 'Reps']
  },
  {
    id: 'fc_program_019',
    front: 'What is the recommended repetition range for muscular endurance?',
    back: 'Greater than or equal to 12 repetitions (typically 12-20).',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Resistance Training', 'Endurance', 'Reps']
  },
  {
    id: 'fc_program_020',
    front: 'What is the recommended intensity (% 1-RM) for training muscular strength?',
    back: 'Greater than or equal to 85% of 1-RM.',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['Resistance Training', 'Strength', 'Intensity']
  },
  {
    id: 'fc_program_021',
    front: 'What is the recommended intensity (% 1-RM) for training muscular hypertrophy?',
    back: '67% to 85% of 1-RM.',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['Resistance Training', 'Hypertrophy', 'Intensity']
  },
  {
    id: 'fc_program_022',
    front: 'What is the recommended intensity (% 1-RM) for training muscular endurance?',
    back: 'Less than or equal to 67% of 1-RM.',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['Resistance Training', 'Endurance', 'Intensity']
  },
  {
    id: 'fc_program_023',
    front: 'What is the optimal rest interval between sets for muscular hypertrophy?',
    back: '30 to 90 seconds.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Resistance Training', 'Hypertrophy', 'Rest']
  },
  {
    id: 'fc_program_024',
    front: 'What is the optimal rest interval between sets for maximal muscular strength?',
    back: '2 to 5 minutes.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Resistance Training', 'Strength', 'Rest']
  },

  // Periodization (6)
  {
    id: 'fc_program_025',
    front: 'What is macrocycle in periodization?',
    back: 'The overall training period, typically representing a year or a season (e.g., 6-12 months).',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Periodization', 'Macrocycle']
  },
  {
    id: 'fc_program_026',
    front: 'What is a mesocycle in periodization?',
    back: 'A subdivision of the macrocycle, typically lasting a few weeks to a few months, focusing on a specific training goal (e.g., hypertrophy phase).',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Periodization', 'Mesocycle']
  },
  {
    id: 'fc_program_027',
    front: 'What is a microcycle in periodization?',
    back: 'The smallest subdivision of a periodized training program, typically lasting 1 to 4 weeks, detailing specific daily workouts.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Periodization', 'Microcycle']
  },
  {
    id: 'fc_program_028',
    front: 'What characterizes linear periodization?',
    back: 'A consistent protocol within each microcycle that changes variables after each microcycle. Often involves increasing intensity while decreasing volume over time.',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['Periodization', 'Linear Periodization']
  },
  {
    id: 'fc_program_029',
    front: 'What characterizes undulating (non-linear) periodization?',
    back: 'Frequent changes in intensity and volume within a microcycle (e.g., daily or weekly fluctuations between strength, hypertrophy, and endurance).',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['Periodization', 'Undulating Periodization']
  },
  {
    id: 'fc_program_030',
    front: 'What is active recovery in the context of periodization?',
    back: 'A phase characterized by low-intensity exercise to promote physical and psychological restoration while preventing significant detraining.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Periodization', 'Active Recovery']
  },

  // HIIT (6)
  {
    id: 'fc_program_031',
    front: 'What does HIIT stand for?',
    back: 'High-Intensity Interval Training.',
    competency: 'program-design',
    difficulty: 'easy',
    tags: ['HIIT', 'Cardiorespiratory']
  },
  {
    id: 'fc_program_032',
    front: 'What is the primary physiological benefit of HIIT compared to steady-state cardio?',
    back: 'Similar or greater cardiovascular adaptations (like increased VO2 max) in a significantly shorter amount of training time.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['HIIT', 'Physiology']
  },
  {
    id: 'fc_program_033',
    front: 'What is a common work-to-recovery ratio for aerobic interval training?',
    back: '1:1 or 1:2 (e.g., 3 minutes of work followed by 3 minutes of recovery).',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['HIIT', 'Intervals']
  },
  {
    id: 'fc_program_034',
    front: 'In what ACE IFT Model phase is HIIT formally introduced?',
    back: 'Phase 2: Fitness Training (using intervals at or above VT1 and just below VT2) and progressed into Phase 3: Performance Training (above VT2).',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['HIIT', 'IFT Model']
  },
  {
    id: 'fc_program_035',
    front: 'What is EPOC and how does HIIT affect it?',
    back: 'Excess Post-exercise Oxygen Consumption. HIIT produces a higher EPOC than steady-state cardio, leading to greater post-exercise calorie burn.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['HIIT', 'EPOC', 'Physiology']
  },
  {
    id: 'fc_program_036',
    front: 'When programming HIIT, what is the recommended frequency per week to prevent overtraining?',
    back: '1 to 2 times per week for most non-athletic clients, allowing adequate recovery between sessions.',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['HIIT', 'Programming', 'Frequency']
  },

  // Plyometrics (5)
  {
    id: 'fc_program_037',
    front: 'What is plyometric training?',
    back: 'Exercises that use quick, powerful movements involving an eccentric contraction followed immediately by an explosive concentric contraction.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Plyometrics', 'Power']
  },
  {
    id: 'fc_program_038',
    front: 'What is the stretch-shortening cycle (SSC) in plyometrics?',
    back: 'An active stretch (eccentric contraction) of a muscle followed by an immediate shortening (concentric contraction) of that same muscle.',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['Plyometrics', 'Biomechanics']
  },
  {
    id: 'fc_program_039',
    front: 'In which phase of the ACE IFT Muscular Training model is plyometric training primarily utilized?',
    back: 'Phase 3: Load/Speed Training (specifically the speed/power aspect).',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Plyometrics', 'IFT Model']
  },
  {
    id: 'fc_program_040',
    front: 'What is the recommended recovery time between plyometric workouts?',
    back: '48 to 72 hours.',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['Plyometrics', 'Recovery']
  },
  {
    id: 'fc_program_041',
    front: 'How is volume typically measured in plyometric training?',
    back: 'By the number of foot contacts (for lower body) or hand contacts (for upper body) per session.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Plyometrics', 'Volume']
  },

  // Recovery (5)
  {
    id: 'fc_program_042',
    front: 'Why is recovery an essential component of program design?',
    back: 'Physiological adaptations (like muscle growth and increased aerobic capacity) occur during periods of rest following the stress of exercise.',
    competency: 'program-design',
    difficulty: 'easy',
    tags: ['Recovery', 'Adaptation']
  },
  {
    id: 'fc_program_043',
    front: 'What is delayed-onset muscle soreness (DOMS)?',
    back: 'Muscle soreness that typically peaks 24 to 48 hours after a strenuous or unaccustomed exercise session, primarily caused by eccentric muscle actions.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Recovery', 'DOMS']
  },
  {
    id: 'fc_program_044',
    front: 'What is the difference between active and passive recovery?',
    back: 'Active recovery involves low-intensity exercise to promote blood flow and clearance of metabolic waste. Passive recovery involves complete rest.',
    competency: 'program-design',
    difficulty: 'easy',
    tags: ['Recovery']
  },
  {
    id: 'fc_program_045',
    front: 'What are common signs of overtraining syndrome?',
    back: 'Decreased performance, chronic fatigue, altered resting heart rate, irritability, disrupted sleep, and compromised immune function.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Recovery', 'Overtraining']
  },
  {
    id: 'fc_program_046',
    front: 'How long does it typically take to replenish muscle glycogen stores after exhaustive exercise?',
    back: '24 to 48 hours with adequate carbohydrate intake.',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['Recovery', 'Nutrition']
  },

  // Flexibility programming (6)
  {
    id: 'fc_program_047',
    front: 'What is static stretching?',
    back: 'Holding a non-painful stretch for a specific duration (typically 15-60 seconds) to improve joint range of motion.',
    competency: 'program-design',
    difficulty: 'easy',
    tags: ['Flexibility', 'Static Stretching']
  },
  {
    id: 'fc_program_048',
    front: 'What is dynamic stretching?',
    back: 'Active movements that take joints through their full range of motion, often mimicking the specific movements of the upcoming activity.',
    competency: 'program-design',
    difficulty: 'easy',
    tags: ['Flexibility', 'Dynamic Stretching']
  },
  {
    id: 'fc_program_049',
    front: 'What is PNF stretching?',
    back: 'Proprioceptive Neuromuscular Facilitation. Involves a combination of passive stretching and isometric contractions of the target muscle to elicit autogenic or reciprocal inhibition.',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['Flexibility', 'PNF Stretching']
  },
  {
    id: 'fc_program_050',
    front: 'When is dynamic stretching most appropriate in a workout session?',
    back: 'During the warm-up, to prepare the body for the specific demands of the exercise session.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Flexibility', 'Warm-up']
  },
  {
    id: 'fc_program_051',
    front: 'When is static stretching most appropriate in a workout session?',
    back: 'During the cool-down, when muscles are warm, to improve long-term tissue extensibility.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Flexibility', 'Cool-down']
  },
  {
    id: 'fc_program_052',
    front: 'What is myofascial release (e.g., foam rolling)?',
    back: 'A technique that applies sustained pressure to soft tissue to relieve tension, reduce adhesions, and improve fascial mobility.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Flexibility', 'Myofascial Release']
  },

  // Key formulas (4)
  {
    id: 'fc_program_053',
    front: 'What is the Karvonen formula used to calculate?',
    back: 'Target Heart Rate (THR) using Heart Rate Reserve (HRR).',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Formulas', 'Heart Rate']
  },
  {
    id: 'fc_program_054',
    front: 'What is the equation for Heart Rate Reserve (HRR)?',
    back: 'HRR = Maximal Heart Rate (MHR) - Resting Heart Rate (RHR)',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['Formulas', 'Heart Rate Reserve']
  },
  {
    id: 'fc_program_055',
    front: 'How do you calculate Target Heart Rate using the Karvonen formula?',
    back: 'THR = (HRR x % intensity) + RHR',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['Formulas', 'Karvonen']
  },
  {
    id: 'fc_program_056',
    front: 'What is the formula to estimate Maximal Heart Rate (MHR) according to Tanaka et al.?',
    back: 'MHR = 208 - (0.7 x Age)',
    competency: 'program-design',
    difficulty: 'hard',
    tags: ['Formulas', 'Maximal Heart Rate']
  },

  // Warm-up/cool-down (4)
  {
    id: 'fc_program_057',
    front: 'What are the physiological benefits of a warm-up?',
    back: 'Increased muscle and core temperature, enhanced blood flow, faster nerve impulse transmission, and increased joint fluid lubrication.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Warm-up', 'Physiology']
  },
  {
    id: 'fc_program_058',
    front: 'How long should a typical warm-up last?',
    back: '5 to 10 minutes, depending on the intensity of the activity to follow and the client\'s fitness level.',
    competency: 'program-design',
    difficulty: 'easy',
    tags: ['Warm-up', 'Duration']
  },
  {
    id: 'fc_program_059',
    front: 'What is the primary purpose of a cool-down?',
    back: 'To gradually return the body to its pre-exercise resting state and prevent blood pooling in the lower extremities.',
    competency: 'program-design',
    difficulty: 'medium',
    tags: ['Cool-down', 'Purpose']
  },
  {
    id: 'fc_program_060',
    front: 'What type of stretching is ideal during a cool-down?',
    back: 'Static stretching or PNF stretching, as the muscles are thoroughly warmed and more pliable.',
    competency: 'program-design',
    difficulty: 'easy',
    tags: ['Cool-down', 'Stretching']
  }
];
