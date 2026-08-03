export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  distractorExplanations: { optionIndex: number; text: string; }[];
  competency: 'program-design';
  difficulty: 'easy' | 'medium' | 'hard';
  type: 'conceptual' | 'application' | 'scenario';
  tags: string[];
}

export const programDesignQuestions: Question[] = [
  // CONCEPTUAL (1-15)
  {
    id: 'q_program_001',
    text: 'What is the primary focus of Phase 1: Stability and Mobility Training in the ACE IFT Model?',
    options: [
      'Improving movement efficiency and joint stability.',
      'Enhancing muscular endurance and strength.',
      'Increasing aerobic capacity and power.',
      'Developing agility and reactive capabilities.'
    ],
    correctIndex: 0,
    explanation: 'Phase 1 of the ACE IFT Model focuses entirely on establishing baseline stability and mobility. This ensures safe and effective movement patterns before adding resistance. It lays the crucial foundation for all subsequent training phases.',
    distractorExplanations: [
      { optionIndex: 1, text: 'Muscular endurance and strength are the primary focuses of Phase 2 and Phase 3, respectively.' },
      { optionIndex: 2, text: 'Aerobic capacity and power are elements of the cardiorespiratory training component, not functional/resistance Phase 1.' },
      { optionIndex: 3, text: 'Agility and reactive capabilities belong to Phase 4 (Performance training).' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'conceptual',
    tags: ['ACE IFT', 'Phase 1']
  },
  {
    id: 'q_program_002',
    text: 'According to FITT-VP principles, which variable represents the amount of work performed during an exercise session?',
    options: [
      'Frequency',
      'Intensity',
      'Volume',
      'Progression'
    ],
    correctIndex: 2,
    explanation: 'Volume represents the total amount of work performed, calculated as sets x reps x weight or time x distance. Tracking volume is essential for ensuring progressive overload. It allows the trainer to systematically adjust the workload over time.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Frequency refers to how often the exercise is performed (e.g., days per week).' },
      { optionIndex: 1, text: 'Intensity refers to the level of effort or difficulty, such as heart rate or percentage of 1RM.' },
      { optionIndex: 3, text: 'Progression refers to the systematic increase of variables over time, not the work within a single session.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'conceptual',
    tags: ['FITT-VP', 'Volume']
  },
  {
    id: 'q_program_003',
    text: 'Which repetition range is generally most effective for maximizing muscular hypertrophy?',
    options: [
      '1 to 5 repetitions',
      '6 to 12 repetitions',
      '13 to 20 repetitions',
      '21+ repetitions'
    ],
    correctIndex: 1,
    explanation: 'The 6-12 repetition range is widely considered optimal for muscular hypertrophy. It provides a balance of mechanical tension and metabolic stress. This stimulates muscle fiber growth more effectively than very low or very high rep ranges.',
    distractorExplanations: [
      { optionIndex: 0, text: '1-5 reps are optimal for maximal strength development.' },
      { optionIndex: 2, text: '13-20 reps focus primarily on muscular endurance.' },
      { optionIndex: 3, text: '21+ reps emphasize extreme muscular endurance and do not provide sufficient tension for optimal hypertrophy.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'conceptual',
    tags: ['Rep ranges', 'Hypertrophy']
  },
  {
    id: 'q_program_004',
    text: 'What defines a macrocycle in a periodized training program?',
    options: [
      'A single training session.',
      'A 2-4 week block of training.',
      'A several-month training phase.',
      'The entire overarching training period, typically a year.'
    ],
    correctIndex: 3,
    explanation: 'A macrocycle is the longest timeline in periodization, typically representing an entire training year. It encompasses all the phases leading up to a major goal. This high-level view ensures systematic progression and adequate recovery.',
    distractorExplanations: [
      { optionIndex: 0, text: 'A single training session is an individual workout, not a cycle.' },
      { optionIndex: 1, text: 'A 2-4 week block of training is known as a microcycle.' },
      { optionIndex: 2, text: 'A several-month phase is known as a mesocycle.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'conceptual',
    tags: ['Periodization']
  },
  {
    id: 'q_program_005',
    text: 'Which of the following is a primary characteristic of High-Intensity Interval Training (HIIT)?',
    options: [
      'Continuous, steady-state effort.',
      'Short bursts of near-maximal effort followed by recovery.',
      'Exclusively utilizing the aerobic energy system.',
      'Exercising at 50% of heart rate maximum.'
    ],
    correctIndex: 1,
    explanation: 'HIIT involves alternating between short bursts of very intense exercise and periods of low-intensity recovery. This method taxes the anaerobic systems heavily. It is a time-efficient way to improve both anaerobic and aerobic capacity.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Continuous effort is characteristic of steady-state cardio.' },
      { optionIndex: 2, text: 'HIIT relies heavily on the anaerobic energy systems due to the near-maximal effort.' },
      { optionIndex: 3, text: 'HIIT requires intensities well above 50% HRmax, typically 80% or higher.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'conceptual',
    tags: ['HIIT']
  },
  {
    id: 'q_program_006',
    text: 'What is the purpose of the stretch-shortening cycle (SSC) in plyometric training?',
    options: [
      'To decrease muscle spindle activity.',
      'To utilize elastic energy to enhance power output.',
      'To safely lengthen the muscle for flexibility.',
      'To lower heart rate between sets.'
    ],
    correctIndex: 1,
    explanation: 'The SSC uses a rapid eccentric contraction to store elastic energy, immediately followed by a concentric contraction. This stored energy significantly increases the power of the ensuing movement. It is the fundamental physiological mechanism behind plyometrics.',
    distractorExplanations: [
      { optionIndex: 0, text: 'The SSC actually relies on muscle spindle activity to trigger a stretch reflex.' },
      { optionIndex: 2, text: 'While it involves lengthening, the purpose is not flexibility, but power generation.' },
      { optionIndex: 3, text: 'Plyometrics are highly intense and do not lower heart rate.' }
    ],
    competency: 'program-design',
    difficulty: 'hard',
    type: 'conceptual',
    tags: ['Plyometric']
  },
  {
    id: 'q_program_007',
    text: 'The principle of progressive overload dictates that a training stimulus must be:',
    options: [
      'Identical each week to ensure consistency.',
      'Gradually increased to elicit continued adaptation.',
      'Decreased periodically to prevent injury.',
      'Randomized to confuse the muscles.'
    ],
    correctIndex: 1,
    explanation: 'Progressive overload requires that the stress placed on the body must continually increase. If the stimulus remains constant, the body will stop adapting. Systematic increases in volume, intensity, or complexity drive continuous improvement.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Keeping the stimulus identical will lead to a training plateau.' },
      { optionIndex: 2, text: 'While deloads (decreasing stress) are important for recovery, progressive overload refers to the ongoing increase.' },
      { optionIndex: 3, text: '"Muscle confusion" is not a scientific principle; progressive overload must be systematic, not random.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'conceptual',
    tags: ['Progressive overload']
  },
  {
    id: 'q_program_008',
    text: 'Active recovery is defined as:',
    options: [
      'Complete rest from all physical activity.',
      'Low-intensity activity performed to facilitate recovery.',
      'Sleeping for 8-10 hours per night.',
      'Using foam rollers and massage therapy.'
    ],
    correctIndex: 1,
    explanation: 'Active recovery involves performing light exercise that elevates the heart rate slightly without causing fatigue. This helps clear metabolic waste products like lactic acid. It can reduce muscle soreness and promote faster healing between intense sessions.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Complete rest is considered passive recovery.' },
      { optionIndex: 2, text: 'Sleep is a crucial component of passive recovery, not active recovery.' },
      { optionIndex: 3, text: 'Massage and foam rolling are forms of myofascial release or passive modalities.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'conceptual',
    tags: ['Recovery']
  },
  {
    id: 'q_program_009',
    text: 'Which type of stretching is best performed during a warm-up before athletic competition?',
    options: [
      'Static stretching',
      'Dynamic stretching',
      'PNF stretching',
      'Ballistic stretching'
    ],
    correctIndex: 1,
    explanation: 'Dynamic stretching involves moving joints through their full range of motion in a controlled manner. It increases blood flow and prepares the neuromuscular system for activity. It does not negatively impact power output like static stretching might.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Static stretching prior to power activities can temporarily decrease force production.' },
      { optionIndex: 2, text: 'PNF stretching is advanced and typically used for long-term flexibility improvements, not pre-game warm-ups.' },
      { optionIndex: 3, text: 'Ballistic stretching involves bouncing and carries a higher risk of injury.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'conceptual',
    tags: ['Flexibility']
  },
  {
    id: 'q_program_010',
    text: 'When sequencing exercises in a resistance training session, what should generally come first?',
    options: [
      'Single-joint isolation exercises.',
      'Core endurance exercises.',
      'Multi-joint, complex exercises.',
      'Machine-based exercises.'
    ],
    correctIndex: 2,
    explanation: 'Multi-joint, complex exercises demand the most neurological and muscular energy. Performing them early in the workout ensures optimal technique and force production. Fatigue from smaller isolation movements could compromise safety on complex lifts.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Isolation exercises should follow complex movements to fatigue specific muscles safely.' },
      { optionIndex: 1, text: 'Fatiguing the core early can compromise spinal stability during heavier subsequent lifts.' },
      { optionIndex: 3, text: 'Free weights (often complex) generally precede machines (which provide stability).' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'conceptual',
    tags: ['Exercise order']
  },
  {
    id: 'q_program_011',
    text: 'Phase 3 of the ACE IFT Muscular Training model is primarily focused on:',
    options: [
      'Aerobic efficiency.',
      'Movement training.',
      'Load training (strength/hypertrophy).',
      'Performance training (power/speed).'
    ],
    correctIndex: 2,
    explanation: 'Phase 3, Load Training, introduces heavier external resistance to drive specific adaptations. This phase targets muscular hypertrophy, strength, or local muscular endurance. It requires clients to have already established good movement patterns in Phase 2.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Aerobic efficiency is part of the cardiorespiratory training model.' },
      { optionIndex: 1, text: 'Movement training is Phase 2 of the muscular model.' },
      { optionIndex: 3, text: 'Performance training focusing on power and speed is Phase 4.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'conceptual',
    tags: ['ACE IFT']
  },
  {
    id: 'q_program_012',
    text: 'A microcycle in a periodized plan typically lasts:',
    options: [
      '1 to 4 weeks.',
      '1 to 3 months.',
      '6 to 12 months.',
      '1 to 2 days.'
    ],
    correctIndex: 0,
    explanation: 'A microcycle is a short-term training block that typically lasts 1 to 4 weeks. It details the specific workouts and day-to-day fluctuations in volume and intensity. Multiple microcycles combine to form a mesocycle.',
    distractorExplanations: [
      { optionIndex: 1, text: '1 to 3 months describes a mesocycle.' },
      { optionIndex: 2, text: '6 to 12 months describes a macrocycle.' },
      { optionIndex: 3, text: '1 to 2 days is simply a pair of training sessions, shorter than a typical microcycle.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'conceptual',
    tags: ['Periodization']
  },
  {
    id: 'q_program_013',
    text: 'Which principle states that physical adaptations are specific to the types of demands placed on the body?',
    options: [
      'Reversibility',
      'SAID principle',
      'Overload',
      'Diminishing returns'
    ],
    correctIndex: 1,
    explanation: 'The SAID principle stands for Specific Adaptation to Imposed Demands. It means the body will adapt exactly to the type of stress it experiences. If you want to jump higher, you must train explosive leg movements.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Reversibility means adaptations are lost when training stops (use it or lose it).' },
      { optionIndex: 2, text: 'Overload means a greater than normal stress is required for adaptation.' },
      { optionIndex: 3, text: 'Diminishing returns means the rate of improvement slows as an athlete becomes more highly trained.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'conceptual',
    tags: ['Program Design']
  },
  {
    id: 'q_program_014',
    text: 'Which is the correct order of the ACE IFT Cardiorespiratory Training phases?',
    options: [
      'Base, Fitness, Performance',
      'Aerobic-base, Aerobic-efficiency, Anaerobic-endurance, Anaerobic-power',
      'Stability, Movement, Load, Performance',
      'Warm-up, Conditioning, Cool-down'
    ],
    correctIndex: 1,
    explanation: 'The four phases of cardiorespiratory training in the ACE IFT model are Aerobic-base, Aerobic-efficiency, Anaerobic-endurance, and Anaerobic-power. This progression safely guides a client from sedentary to high-performance intervals. It uses heart rate zones to ensure appropriate intensity.',
    distractorExplanations: [
      { optionIndex: 0, text: 'These do not match the specific terminology of the ACE IFT cardiorespiratory model.' },
      { optionIndex: 2, text: 'These are the phases for the Muscular/Resistance training side of the model.' },
      { optionIndex: 3, text: 'This represents the components of a single workout session, not long-term phases.' }
    ],
    competency: 'program-design',
    difficulty: 'hard',
    type: 'conceptual',
    tags: ['ACE IFT']
  },
  {
    id: 'q_program_015',
    text: 'Rest intervals of 2-3 minutes are most appropriate for which training goal?',
    options: [
      'Muscular endurance',
      'Hypertrophy',
      'Maximal strength',
      'Flexibility'
    ],
    correctIndex: 2,
    explanation: 'Maximal strength training relies heavily on the ATP-PC system, which requires significant time to replenish. Rest intervals of 2-5 minutes allow for near-full recovery between sets. This ensures the lifter can lift the maximal weight possible on subsequent sets.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Muscular endurance typically requires short rest periods of less than 30 seconds.' },
      { optionIndex: 1, text: 'Hypertrophy training generally utilizes rest periods of 30-90 seconds.' },
      { optionIndex: 3, text: 'Flexibility training does not rely on structured inter-set rest intervals in this manner.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'conceptual',
    tags: ['Recovery', 'Rep ranges']
  },

  // APPLICATION (16-35)
  {
    id: 'q_program_016',
    text: 'A client has successfully completed 4 weeks of bodyweight squats with perfect form. Based on the ACE IFT Model, what is the most appropriate progression?',
    options: [
      'Introduce a barbell back squat with 75% 1RM.',
      'Progress to a bodyweight jump squat.',
      'Add a light goblet squat using a dumbbell.',
      'Move to single-leg pistol squats.'
    ],
    correctIndex: 2,
    explanation: 'Transitioning from Phase 2 (Movement) to Phase 3 (Load) requires a conservative approach. Adding a light goblet squat provides an external load without overwhelming the client\'s technique. This represents a safe, incremental application of progressive overload.',
    distractorExplanations: [
      { optionIndex: 0, text: 'A barbell back squat with heavy weight is too large of a jump in complexity and load.' },
      { optionIndex: 1, text: 'Jump squats are a Phase 4 power movement and are inappropriate to introduce right after bodyweight squats.' },
      { optionIndex: 3, text: 'Pistol squats require extreme mobility and balance, making it too advanced for this stage.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'application',
    tags: ['ACE IFT', 'Progressive overload']
  },
  {
    id: 'q_program_017',
    text: 'If a client is aiming for hypertrophy and performing 4 sets of an exercise, which repetition and rest scheme should you program?',
    options: [
      '3-5 reps, 3 minutes rest.',
      '8-12 reps, 60 seconds rest.',
      '15-20 reps, 30 seconds rest.',
      '1-2 reps, 5 minutes rest.'
    ],
    correctIndex: 1,
    explanation: 'To maximize hypertrophy, a combination of mechanical tension and metabolic stress is required. A rep range of 8-12 with moderate rest (60-90 seconds) achieves this balance. It allows for sufficient volume while preventing complete ATP recovery.',
    distractorExplanations: [
      { optionIndex: 0, text: 'This rep and rest scheme targets maximal strength, not hypertrophy.' },
      { optionIndex: 2, text: 'This rep and rest scheme targets muscular endurance.' },
      { optionIndex: 3, text: 'This represents absolute maximal power/strength training.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'application',
    tags: ['Rep ranges', 'Recovery']
  },
  {
    id: 'q_program_018',
    text: 'You want to increase a client\'s cardiorespiratory training volume by 10% next week. They currently run for 30 minutes, 3 days a week. What is the new weekly time goal?',
    options: [
      '93 minutes',
      '99 minutes',
      '100 minutes',
      '120 minutes'
    ],
    correctIndex: 1,
    explanation: 'The current weekly volume is 30 minutes x 3 days = 90 minutes. A 10% increase is 9 minutes (90 x 0.10). Therefore, the new weekly goal is 90 + 9 = 99 minutes. This aligns with conservative FITT-VP progression guidelines.',
    distractorExplanations: [
      { optionIndex: 0, text: '93 minutes would be an incorrect calculation (only adding 3 minutes).' },
      { optionIndex: 2, text: '100 minutes is an arbitrary rounded number, not a strict 10% increase.' },
      { optionIndex: 3, text: '120 minutes is a 33% increase, which violates the guideline of increasing volume by no more than 10% per week.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'application',
    tags: ['FITT-VP', 'Volume']
  },
  {
    id: 'q_program_019',
    text: 'When designing a full-body resistance training workout, which exercise order is most appropriate?',
    options: [
      'Biceps curls, Triceps extensions, Bench press, Squats.',
      'Squats, Bench press, Biceps curls, Triceps extensions.',
      'Calf raises, Deadlifts, Shoulder press, Lat pulldowns.',
      'Leg extensions, Leg press, Squats, Lunges.'
    ],
    correctIndex: 1,
    explanation: 'Complex, multi-joint exercises involving larger muscle groups (Squats, Bench Press) should be performed first when energy levels are highest. Single-joint, isolation exercises (Curls, Extensions) should follow. This ensures safety and maximizes the training effect on primary movers.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Pre-exhausting small muscles like arms will severely limit performance on the bench press and squats.' },
      { optionIndex: 2, text: 'Calf raises should not precede heavily demanding exercises like deadlifts.' },
      { optionIndex: 3, text: 'This sequence goes from isolation/machine to complex free weights, which is backward.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'application',
    tags: ['Exercise order']
  },
  {
    id: 'q_program_020',
    text: 'A client performs a 1RM bench press of 200 lbs. If their goal is muscular endurance, what weight should you program for their working sets?',
    options: [
      '180 lbs (90% 1RM)',
      '160 lbs (80% 1RM)',
      '130 lbs (65% 1RM)',
      '100 lbs (50% 1RM)'
    ],
    correctIndex: 2,
    explanation: 'Muscular endurance training typically utilizes lighter loads of 60-70% of 1RM to allow for high repetitions (12+). 65% of 200 lbs is 130 lbs. This load allows the client to sustain the effort without early muscular failure.',
    distractorExplanations: [
      { optionIndex: 0, text: '90% of 1RM is used for maximal strength (1-4 reps).' },
      { optionIndex: 1, text: '80% of 1RM is typically used for hypertrophy (8-12 reps).' },
      { optionIndex: 3, text: '50% of 1RM may be too light to elicit significant muscular endurance adaptations, though it could be used for warm-ups.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'application',
    tags: ['Rep ranges', 'FITT-VP']
  },
  {
    id: 'q_program_021',
    text: 'To implement linear periodization for a client aiming to peak in 3 months, how should intensity and volume trend?',
    options: [
      'Volume increases, intensity decreases.',
      'Volume decreases, intensity increases.',
      'Both volume and intensity remain constant.',
      'Volume and intensity fluctuate randomly each week.'
    ],
    correctIndex: 1,
    explanation: 'In a traditional linear periodization model, the program starts with high volume and low intensity. As the peaking phase approaches, volume systematically decreases while intensity increases. This prepares the neuromuscular system for maximal efforts.',
    distractorExplanations: [
      { optionIndex: 0, text: 'This is the opposite of linear periodization.' },
      { optionIndex: 2, text: 'Constant variables do not represent periodization and lead to plateaus.' },
      { optionIndex: 3, text: 'Random fluctuations describe a haphazard approach, whereas undulating periodization relies on structured, not random, daily changes.' }
    ],
    competency: 'program-design',
    difficulty: 'hard',
    type: 'application',
    tags: ['Periodization']
  },
  {
    id: 'q_program_022',
    text: 'You are programming a HIIT session. The work interval is 30 seconds. If you want a 1:3 work-to-rest ratio, how long should the active recovery interval be?',
    options: [
      '10 seconds',
      '30 seconds',
      '60 seconds',
      '90 seconds'
    ],
    correctIndex: 3,
    explanation: 'A 1:3 ratio means the rest period is three times longer than the work interval. Since the work interval is 30 seconds, 30 x 3 = 90 seconds. This ratio is appropriate for ensuring adequate recovery during intense anaerobic intervals.',
    distractorExplanations: [
      { optionIndex: 0, text: '10 seconds represents a 3:1 ratio (more work than rest), which is unsustainable for HIIT.' },
      { optionIndex: 1, text: '30 seconds represents a 1:1 ratio, typically used for aerobic efficiency.' },
      { optionIndex: 2, text: '60 seconds represents a 1:2 ratio.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'application',
    tags: ['HIIT', 'Recovery']
  },
  {
    id: 'q_program_023',
    text: 'A client demonstrates excessive anterior pelvic tilt during their squats. Which programming adjustment is most appropriate?',
    options: [
      'Increase the weight to force the core to stabilize.',
      'Implement stretches for the hip flexors and strengthen the glutes/core.',
      'Switch to a leg press machine.',
      'Instruct them to lean further forward during the squat.'
    ],
    correctIndex: 1,
    explanation: 'Anterior pelvic tilt is often caused by tight hip flexors and underactive glutes/abdominals (lower crossed syndrome). Programming should focus on stretching the overactive muscles (hip flexors) and strengthening the underactive ones (glutes/core). This addresses the root mobility/stability issue.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Increasing weight on a dysfunctional movement pattern will increase injury risk.' },
      { optionIndex: 2, text: 'Switching to a machine avoids the problem rather than correcting the faulty movement pattern.' },
      { optionIndex: 3, text: 'Leaning further forward will likely exacerbate the anterior tilt and stress the lumbar spine.' }
    ],
    competency: 'program-design',
    difficulty: 'hard',
    type: 'application',
    tags: ['Flexibility', 'ACE IFT']
  },
  {
    id: 'q_program_024',
    text: 'How should a trainer modify a plyometric box jump for a client who is just starting Phase 4 Performance training?',
    options: [
      'Have them jump off a 24-inch box to emphasize the eccentric landing.',
      'Have them jump onto a low 12-inch box, stepping down between reps.',
      'Perform continuous rapid jumps with no pause.',
      'Hold dumbbells to increase the intensity.'
    ],
    correctIndex: 1,
    explanation: 'When introducing plyometrics, the focus must be on safe landing mechanics and low impact. Jumping onto a low box and stepping down minimizes eccentric forces on the joints. It allows the client to learn the movement safely.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Depth jumps (jumping off a high box) are advanced and highly stressful on the nervous system.' },
      { optionIndex: 2, text: 'Continuous rapid jumps increase fatigue and the likelihood of poor landing mechanics.' },
      { optionIndex: 3, text: 'Adding external load to plyometrics for a beginner is dangerous and unnecessary.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'application',
    tags: ['Plyometric', 'ACE IFT']
  },
  {
    id: 'q_program_025',
    text: 'A client wishes to improve their flexibility using static stretching. How long should you instruct them to hold each stretch?',
    options: [
      '5-10 seconds.',
      '15-60 seconds.',
      '2-3 minutes.',
      '5 minutes or more.'
    ],
    correctIndex: 1,
    explanation: 'Static stretches are most effective when held for 15 to 60 seconds. Holding it for this duration allows the Golgi tendon organ to inhibit muscle spindle activity, permitting a deeper stretch. Holding for longer yields diminishing returns for standard flexibility goals.',
    distractorExplanations: [
      { optionIndex: 0, text: '5-10 seconds is not long enough to trigger the autogenic inhibition response.' },
      { optionIndex: 2, text: 'While used in certain restorative yogas, 2-3 minutes is unnecessary for general flexibility improvements.' },
      { optionIndex: 3, text: 'Holding for 5 minutes per stretch is highly inefficient and typically reserved for clinical settings.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'application',
    tags: ['Flexibility']
  },
  {
    id: 'q_program_026',
    text: 'When applying the FITT-VP principle to a client with hypertension, what should be the primary modification?',
    options: [
      'Increase the frequency to daily but keep intensity high.',
      'Focus on high-intensity isometric exercises.',
      'Keep intensity moderate and avoid heavy lifting or holding breath.',
      'Decrease volume by only exercising 1 day per week.'
    ],
    correctIndex: 2,
    explanation: 'Clients with hypertension must avoid the Valsalva maneuver (holding breath), which spikes blood pressure. Exercise intensity should be kept low to moderate. Heavy, near-maximal lifting and isometrics should be strictly avoided.',
    distractorExplanations: [
      { optionIndex: 0, text: 'High intensity is contraindicated for hypertensive clients.' },
      { optionIndex: 1, text: 'Isometric exercises cause dramatic increases in blood pressure and are unsafe.' },
      { optionIndex: 3, text: 'Frequency should actually be high (most days of the week) but at a moderate intensity.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'application',
    tags: ['FITT-VP']
  },
  {
    id: 'q_program_027',
    text: 'Your client has plateaued on their bench press for 4 weeks. Which application of progressive overload would be most effective?',
    options: [
      'Switch entirely to aerobic training for a month.',
      'Change the exercise to a dumbbell chest press and alter the rep range.',
      'Continue pushing the same weight until they finally break through.',
      'Reduce their calories to lose weight while maintaining the same lifts.'
    ],
    correctIndex: 1,
    explanation: 'Changing the exercise modality and rep range alters the neuromuscular stimulus. This provides a novel stress that can help the client break through a plateau. It adheres to the principle of variation within progressive overload.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Stopping resistance training will result in detraining (reversibility).' },
      { optionIndex: 2, text: 'Continuing the exact same protocol during a plateau is ineffective and frustrating.' },
      { optionIndex: 3, text: 'Reducing calories will make it harder to build strength.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'application',
    tags: ['Progressive overload']
  },
  {
    id: 'q_program_028',
    text: 'You are planning a mesocycle. How should you schedule a "deload" week?',
    options: [
      'Every week, perform one intense day and six rest days.',
      'Every 4-6 weeks, intentionally reduce training volume and/or intensity.',
      'Wait until the client feels a minor injury, then take a week off.',
      'Deload weeks are only for elite athletes and unnecessary for general clients.'
    ],
    correctIndex: 1,
    explanation: 'A deload week should be proactively scheduled every 4-6 weeks. It involves reducing volume or intensity to allow the body to dissipate accumulated fatigue. This ensures supercompensation and prevents overtraining syndrome.',
    distractorExplanations: [
      { optionIndex: 0, text: 'One day a week of training is insufficient frequency for meaningful adaptations.' },
      { optionIndex: 2, text: 'Waiting for an injury is reactive; deloads should be proactive to prevent injury.' },
      { optionIndex: 3, text: 'All clients pushing their physical limits benefit from structured recovery periods.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'application',
    tags: ['Periodization', 'Recovery']
  },
  {
    id: 'q_program_029',
    text: 'A client performs a superset of bent-over rows followed immediately by push-ups. This is an example of what kind of exercise ordering?',
    options: [
      'Pre-exhaustion.',
      'Compound setting.',
      'Agonist-antagonist pairing.',
      'Complex training.'
    ],
    correctIndex: 2,
    explanation: 'Agonist-antagonist pairing involves performing an exercise for one muscle group, followed immediately by an exercise for the opposing muscle group (e.g., back and chest). This is highly time-efficient. It allows one muscle to recover while the other works.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Pre-exhaustion pairs an isolation exercise with a compound exercise for the SAME muscle group.' },
      { optionIndex: 1, text: 'Compound setting pairs two exercises for the SAME muscle group.' },
      { optionIndex: 3, text: 'Complex training pairs a heavy strength movement with an explosive plyometric movement.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'application',
    tags: ['Exercise order']
  },
  {
    id: 'q_program_030',
    text: 'A client in Aerobic-efficiency phase wishes to do intervals. How should you program their heart rate zones?',
    options: [
      'Keep heart rate strictly below VT1.',
      'Alternate between Zone 1 (below VT1) and Zone 2 (between VT1 and VT2).',
      'Push heart rate above VT2 for 3 minutes, rest for 1 minute.',
      'Maintain a steady state right at VT2.'
    ],
    correctIndex: 1,
    explanation: 'Phase 2 (Aerobic-efficiency) utilizes aerobic intervals. The client recovers in Zone 1 (below VT1) and pushes into Zone 2 (between VT1 and VT2) for the work intervals. This builds aerobic capacity without pushing into intense anaerobic metabolism (Zone 3).',
    distractorExplanations: [
      { optionIndex: 0, text: 'Strictly staying below VT1 is characteristic of Phase 1 (Aerobic-base).' },
      { optionIndex: 2, text: 'Pushing above VT2 indicates Phase 3 or 4 anaerobic interval training.' },
      { optionIndex: 3, text: 'Maintaining a steady state right at VT2 is extremely taxing and not typical for Phase 2.' }
    ],
    competency: 'program-design',
    difficulty: 'hard',
    type: 'application',
    tags: ['ACE IFT']
  },
  {
    id: 'q_program_031',
    text: 'Which exercise provides the best application of a closed-kinetic-chain movement for the lower body?',
    options: [
      'Seated leg extension',
      'Lying leg curl',
      'Barbell front squat',
      'Cable hip abduction'
    ],
    correctIndex: 2,
    explanation: 'In a closed-kinetic-chain exercise, the distal end of the extremity (the foot) is fixed to a solid surface (the ground). The barbell front squat fits this definition perfectly. These exercises are highly functional and involve multiple joints.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Leg extensions are an open-kinetic-chain exercise (foot is free to move).' },
      { optionIndex: 1, text: 'Leg curls are open-kinetic-chain.' },
      { optionIndex: 3, text: 'Cable hip abduction is an open-kinetic-chain movement.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'application',
    tags: ['Program Design']
  },
  {
    id: 'q_program_032',
    text: 'To avoid overtraining during a high-volume hypertrophy block, what is the best nutritional and recovery advice?',
    options: [
      'Decrease carbohydrate intake and sleep 5 hours.',
      'Ensure adequate protein/carbohydrate intake and prioritize 7-9 hours of sleep.',
      'Fast for 24 hours after every workout.',
      'Rely solely on sports drinks for recovery.'
    ],
    correctIndex: 1,
    explanation: 'Recovery is driven by nutrition and sleep. High-volume training demands adequate protein for muscle repair and carbohydrates for glycogen replenishment. 7-9 hours of sleep ensures the release of crucial hormones like HGH and testosterone.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Decreasing carbs and sleep will rapidly lead to overtraining and muscle loss.' },
      { optionIndex: 2, text: 'Fasting immediately post-workout deprives muscles of needed nutrients during the anabolic window.' },
      { optionIndex: 3, text: 'Sports drinks lack protein and whole-food nutrients necessary for systemic recovery.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'application',
    tags: ['Recovery']
  },
  {
    id: 'q_program_033',
    text: 'A client performs 3 sets of 10 reps of bench press at 100 lbs. What is their total volume load for this exercise?',
    options: [
      '300 lbs',
      '1000 lbs',
      '3000 lbs',
      '100 lbs'
    ],
    correctIndex: 2,
    explanation: 'Volume load is calculated by multiplying Sets x Reps x Weight. In this case, 3 sets x 10 reps x 100 lbs = 3,000 lbs. Tracking this metric helps trainers ensure progressive overload over multiple microcycles.',
    distractorExplanations: [
      { optionIndex: 0, text: '300 is just Sets x Weight.' },
      { optionIndex: 1, text: '1000 is just Reps x Weight.' },
      { optionIndex: 3, text: '100 is just the weight on the bar.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'application',
    tags: ['Volume']
  },
  {
    id: 'q_program_034',
    text: 'If a client wants to improve their 5K run time, which FITT-VP component should be manipulated first?',
    options: [
      'Increase intensity to sprinting only.',
      'Increase frequency to twice a day.',
      'Gradually increase duration/volume, then introduce intensity (intervals).',
      'Change the exercise type to swimming.'
    ],
    correctIndex: 2,
    explanation: 'When aiming to improve cardiovascular performance, establishing a strong aerobic base (volume/duration) is the first step. Once a foundation exists, intensity (speed/intervals) can be systematically introduced. This prevents overuse injuries common in running.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Sprinting only will not effectively train the aerobic system required for a 5K.' },
      { optionIndex: 1, text: 'Running twice a day is excessive for most general population clients and leads to injury.' },
      { optionIndex: 3, text: 'Due to the SAID principle, they must run to improve their running time.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'application',
    tags: ['FITT-VP']
  },
  {
    id: 'q_program_035',
    text: 'Which is a proper application of dynamic stretching in a warm-up?',
    options: [
      'Holding a seated hamstring stretch for 45 seconds.',
      'Performing walking lunges and arm circles.',
      'Bouncing aggressively into a toe touch.',
      'Using a partner to force the leg past its normal range.'
    ],
    correctIndex: 1,
    explanation: 'Walking lunges and arm circles are examples of dynamic stretching. They actively move the joints through their ranges of motion. This elevates core temperature and prepares the muscles for the specific movements of the workout.',
    distractorExplanations: [
      { optionIndex: 0, text: 'This is a static stretch, better suited for a cool-down.' },
      { optionIndex: 2, text: 'This is ballistic stretching, which can trigger the stretch reflex and cause injury.' },
      { optionIndex: 3, text: 'This describes PNF or forced passive stretching, inappropriate for a general warm-up.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'application',
    tags: ['Flexibility']
  },

  // SCENARIO (36-50)
  {
    id: 'q_program_036',
    text: 'Scenario: Client A is a 45-year-old accountant who sits 10 hours a day. He has poor posture and lower back pain. He wants to start lifting heavy weights immediately. How should you design his initial program?',
    options: [
      'Start with heavy deadlifts to strengthen his lower back.',
      'Begin in Phase 1 (Stability and Mobility) focusing on core function and hip mobility.',
      'Put him on a high-intensity interval training protocol for rapid results.',
      'Have him perform machine-only exercises at heavy loads.'
    ],
    correctIndex: 1,
    explanation: 'Due to his sedentary job, he likely has severe muscular imbalances (e.g., tight hip flexors, weak core). Starting in Phase 1 is mandatory to restore proper posture and joint mechanics. Loading a dysfunctional spine with heavy weights will exacerbate his back pain.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Heavy deadlifts with poor posture will likely cause severe spinal injury.' },
      { optionIndex: 2, text: 'HIIT does not address his mobility issues and poses an injury risk.' },
      { optionIndex: 3, text: 'Machines do not improve core stability or functional movement patterns.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'scenario',
    tags: ['ACE IFT', 'Flexibility']
  },
  {
    id: 'q_program_037',
    text: 'Scenario: Client B is an experienced runner preparing for a marathon. She complains of plateaued speeds. Which cardiorespiratory phase and method should you implement?',
    options: [
      'Phase 1: Walking 30 minutes a day.',
      'Phase 3: Anaerobic-endurance training using Zone 3 intervals.',
      'Phase 2: Steady state jogging below VT1.',
      'Stop running and focus entirely on heavy squats.'
    ],
    correctIndex: 1,
    explanation: 'As an experienced runner with a strong base, she needs a novel stimulus to increase speed. Phase 3 utilizes intervals that push at or above VT2 (Zone 3). This improves lactate threshold, allowing her to sustain faster paces during the race.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Walking will detrain an experienced marathoner.' },
      { optionIndex: 2, text: 'She already has this aerobic base; more steady state will not improve top speed.' },
      { optionIndex: 3, text: 'While resistance training helps, stopping running violates the SAID principle.' }
    ],
    competency: 'program-design',
    difficulty: 'hard',
    type: 'scenario',
    tags: ['ACE IFT', 'Periodization']
  },
  {
    id: 'q_program_038',
    text: 'Scenario: Client C wants to build muscle mass (hypertrophy). He currently trains 2 days a week doing full-body circuits with 30 seconds rest. Why is he not seeing growth, and what should be changed?',
    options: [
      'He rests too long; reduce rest to 10 seconds.',
      'His volume is too high; reduce to 1 set per body part.',
      'He needs a split routine (4 days/week) with heavier loads and 60-90s rest.',
      'He should switch to running.'
    ],
    correctIndex: 2,
    explanation: 'Hypertrophy requires sufficient volume, mechanical tension, and specific rest intervals. 2 days a week of circuits is essentially muscular endurance. Increasing frequency to 4 days (e.g., upper/lower split) with 8-12 reps and 60-90s rest will provide the correct stimulus.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Reducing rest to 10 seconds further shifts the focus to endurance/cardio.' },
      { optionIndex: 1, text: '1 set per body part is insufficient volume for hypertrophy.' },
      { optionIndex: 3, text: 'Running is aerobic and does not build significant muscle mass.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'scenario',
    tags: ['Rep ranges', 'Recovery']
  },
  {
    id: 'q_program_039',
    text: 'Scenario: Client D is a high school basketball player wanting to increase his vertical jump. He has good baseline strength. Which programming strategy is most appropriate?',
    options: [
      'Long-distance running for endurance.',
      'High-repetition bicep curls and triceps extensions.',
      'Incorporating lower-body plyometrics like depth jumps and box jumps.',
      'Yoga and static stretching only.'
    ],
    correctIndex: 2,
    explanation: 'To increase a vertical jump, the athlete must improve power (Force x Velocity). Plyometrics train the stretch-shortening cycle to generate explosive force rapidly. This directly transfers to jumping ability on the court.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Distance running trains slow-twitch fibers, which can actually decrease explosive power.' },
      { optionIndex: 1, text: 'Arm isolation exercises do not improve lower-body power.' },
      { optionIndex: 3, text: 'While yoga improves mobility, it does not provide the explosive stimulus needed for vertical jump.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'scenario',
    tags: ['Plyometric']
  },
  {
    id: 'q_program_040',
    text: 'Scenario: Client E is pregnant (second trimester). She was active before pregnancy. Which modification to her program design is absolutely necessary?',
    options: [
      'Increase intensity to prepare for labor.',
      'Avoid exercises in the supine position (lying on back).',
      'Incorporate heavy Valsalva maneuvers.',
      'Perform only maximum effort sprints.'
    ],
    correctIndex: 1,
    explanation: 'After the first trimester, pregnant clients should avoid the supine position. Lying flat can cause the enlarged uterus to compress the vena cava, reducing blood flow to the baby and causing dizziness. Exercises should be modified to seated, standing, or side-lying.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Intensity should generally be maintained or slightly reduced, never increased excessively.' },
      { optionIndex: 2, text: 'The Valsalva maneuver should be strictly avoided during pregnancy.' },
      { optionIndex: 3, text: 'Maximum effort sprints are contraindicated due to joint laxity and cardiovascular stress.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'scenario',
    tags: ['FITT-VP']
  },
  {
    id: 'q_program_041',
    text: 'Scenario: You notice Client F\'s knees cave inward (knee valgus) during a squat. In your next microcycle, which muscles should you target for strengthening?',
    options: [
      'Hip adductors',
      'Quadriceps',
      'Gluteus medius and maximus',
      'Calves'
    ],
    correctIndex: 2,
    explanation: 'Knee valgus is typically caused by weak hip abductors and external rotators, specifically the gluteus medius and maximus. When these are weak, the femur rotates internally and adducts. Strengthening the glutes using exercises like banded side steps will correct this.',
    distractorExplanations: [
      { optionIndex: 0, text: 'The adductors are likely overactive/tight; strengthening them will worsen the valgus.' },
      { optionIndex: 1, text: 'Quadriceps dominance can contribute to poor squat form, but glute weakness is the root cause of valgus.' },
      { optionIndex: 3, text: 'While ankle mobility plays a role, glute weakness is the primary driver of knee valgus.' }
    ],
    competency: 'program-design',
    difficulty: 'hard',
    type: 'scenario',
    tags: ['ACE IFT', 'Flexibility']
  },
  {
    id: 'q_program_042',
    text: 'Scenario: Client G is a beginner who can only exercise 2 days a week. How should you order their resistance exercises to maximize efficiency?',
    options: [
      'Perform all upper body one day, and all lower body the next.',
      'Focus solely on core exercises.',
      'Design full-body workouts utilizing complex, multi-joint exercises.',
      'Do only arms on Tuesday and only calves on Thursday.'
    ],
    correctIndex: 2,
    explanation: 'With only two days a week, split routines provide insufficient frequency per muscle group. Full-body workouts using compound movements (squats, rows, presses) stimulate the maximum amount of muscle mass. This is the most efficient use of limited training time.',
    distractorExplanations: [
      { optionIndex: 0, text: 'An upper/lower split on 2 days/week means each muscle is only trained once a week, which is suboptimal.' },
      { optionIndex: 1, text: 'Ignoring the rest of the body will not improve overall fitness or strength.' },
      { optionIndex: 3, text: 'Training small muscles exclusively is a waste of time for a beginner seeking general fitness.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'scenario',
    tags: ['Exercise order']
  },
  {
    id: 'q_program_043',
    text: 'Scenario: Client H complains of severe muscle soreness (DOMS) 48 hours after a heavy leg day. They are scheduled to train legs again today. What is your programming decision?',
    options: [
      'Push through the pain and do heavy squats as planned.',
      'Change the workout to an active recovery session or target the upper body.',
      'Tell them to take complete bed rest for a week.',
      'Apply ice and immediately do heavy deadlifts.'
    ],
    correctIndex: 1,
    explanation: 'Severe DOMS indicates the muscles have not fully recovered from the previous stimulus. Training them heavily again risks injury and overtraining. Redirecting to active recovery (light cycling) or an upper body session allows the legs time to heal.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Pushing through severe DOMS with heavy weights compromises form and safety.' },
      { optionIndex: 2, text: 'Complete bed rest is unnecessary; light movement facilitates faster recovery.' },
      { optionIndex: 3, text: 'Heavy deadlifts are contraindicated when lower body muscles are highly fatigued and sore.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'scenario',
    tags: ['Recovery']
  },
  {
    id: 'q_program_044',
    text: 'Scenario: Client I wants to lose weight. They love lifting weights but hate cardio. How can you manipulate their resistance training program to increase caloric expenditure?',
    options: [
      'Increase rest periods to 5 minutes between sets.',
      'Switch to 1RM powerlifting singles.',
      'Implement circuit training with compound exercises and short rest periods.',
      'Have them only do bicep curls and triceps pushdowns.'
    ],
    correctIndex: 2,
    explanation: 'Circuit training strings together exercises with minimal rest, keeping the heart rate elevated. Using compound movements requires more energy than isolation exercises. This maximizes caloric burn and provides a cardiorespiratory benefit while still lifting weights.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Long rest periods allow heart rate to drop, decreasing overall caloric expenditure per minute.' },
      { optionIndex: 1, text: '1RM singles are highly anaerobic and use very few calories compared to higher volume work.' },
      { optionIndex: 3, text: 'Small muscle isolation exercises burn very few calories.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'scenario',
    tags: ['Program Design']
  },
  {
    id: 'q_program_045',
    text: 'Scenario: Client J is entering the peaking phase (macrocycle end) for a powerlifting meet. How should their volume and intensity compare to their off-season?',
    options: [
      'Volume should be at its highest, intensity at its lowest.',
      'Both volume and intensity should be moderate.',
      'Volume should be very low, and intensity should be very high (near 1RM).',
      'They should only perform static stretching.'
    ],
    correctIndex: 2,
    explanation: 'In a peaking phase, the goal is to express maximum strength. To do this, fatigue must be minimized while the nervous system is primed for heavy loads. Therefore, volume drops significantly (deload) while intensity peaks near 100% of 1RM.',
    distractorExplanations: [
      { optionIndex: 0, text: 'This describes an early off-season hypertrophy block, not a peaking block.' },
      { optionIndex: 1, text: 'Moderate variables do not prepare the athlete for a max effort attempt.' },
      { optionIndex: 3, text: 'Stopping lifting will result in a loss of specific strength adaptations before the meet.' }
    ],
    competency: 'program-design',
    difficulty: 'hard',
    type: 'scenario',
    tags: ['Periodization']
  },
  {
    id: 'q_program_046',
    text: 'Scenario: You are designing a warm-up for a client about to perform heavy deadlifts. Which sequence is best?',
    options: [
      '5 minutes walking, 10 minutes static stretching of hamstrings, deadlifts.',
      '5 minutes jogging, dynamic hip hinges, glute activation exercises, deadlifts.',
      'Heavy deadlifts immediately to shock the muscles.',
      'Foam rolling for 20 minutes, then deadlifts.'
    ],
    correctIndex: 1,
    explanation: 'A proper warm-up elevates core temperature, mobilizes joints, and activates primary movers. Jogging warms the body, dynamic hinges mimic the deadlift, and glute bridges activate the necessary muscles. This optimally prepares the body for heavy loading.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Static stretching prior to heavy lifting can reduce force output and increase injury risk.' },
      { optionIndex: 2, text: 'Lifting heavy without a warm-up is highly dangerous.' },
      { optionIndex: 3, text: 'Foam rolling is passive; it does not adequately prepare the neuromuscular system for heavy lifting.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'scenario',
    tags: ['Exercise order']
  },
  {
    id: 'q_program_047',
    text: 'Scenario: Client K is an older adult (70 years old) starting exercise to maintain independence. According to ACE guidelines, what is an essential component to include in their program?',
    options: [
      'High-impact plyometrics.',
      'Maximal 1RM back squats.',
      'Balance and neuromotor training.',
      'Long-distance sprint intervals.'
    ],
    correctIndex: 2,
    explanation: 'For older adults, preventing falls is a primary concern for maintaining independence. Balance and neuromotor training directly improve proprioception and stability. This greatly reduces the risk of life-altering falls.',
    distractorExplanations: [
      { optionIndex: 0, text: 'High-impact plyometrics pose a significant injury risk to joints and bones in older populations.' },
      { optionIndex: 1, text: '1RM testing is generally unnecessary and unsafe for beginners of this age.' },
      { optionIndex: 3, text: 'Sprints are high-impact and heavily tax the cardiovascular system, inappropriate for a beginner senior.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'scenario',
    tags: ['Program Design']
  },
  {
    id: 'q_program_048',
    text: 'Scenario: Client L wants to do a split routine. You program Chest/Triceps on Monday and Back/Biceps on Tuesday. Why is this an effective pairing strategy?',
    options: [
      'It allows the pushing muscles to completely rest while pulling muscles work.',
      'It ensures all muscles are trained every day.',
      'It fatigues the entire body simultaneously.',
      'It is the only way to build muscle.'
    ],
    correctIndex: 0,
    explanation: 'Grouping pushing muscles (chest/triceps) on one day and pulling muscles (back/biceps) on another allows for targeted fatigue and adequate recovery. On Tuesday, the pushing muscles get 48 hours of rest. This is a classic, highly effective bodybuilding split.',
    distractorExplanations: [
      { optionIndex: 1, text: 'This split specifically avoids training all muscles every day.' },
      { optionIndex: 2, text: 'Full-body circuits fatigue the whole body simultaneously; splits isolate regions.' },
      { optionIndex: 3, text: 'Full-body routines and upper/lower splits are also effective ways to build muscle.' }
    ],
    competency: 'program-design',
    difficulty: 'easy',
    type: 'scenario',
    tags: ['Exercise order', 'Recovery']
  },
  {
    id: 'q_program_049',
    text: 'Scenario: Client M is progressing nicely in Phase 2 Movement Training. You want to challenge their lunging pattern. What is the appropriate progression?',
    options: [
      'Add a 100 lb barbell to their back.',
      'Progress from a static split squat to a forward walking lunge.',
      'Have them do jumping lunges on a BOSU ball.',
      'Stop doing lunges and only do leg extensions.'
    ],
    correctIndex: 1,
    explanation: 'Within Phase 2, progression often involves moving from static, supported movements to dynamic, unsupported ones. Moving from a stationary split squat to a walking lunge increases the balance and deceleration demands. This represents a safe and logical progression of movement complexity.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Adding 100 lbs moves them aggressively into Phase 3 before mastering the dynamic movement.' },
      { optionIndex: 2, text: 'Jumping on an unstable surface is extremely advanced and dangerous.' },
      { optionIndex: 3, text: 'Lunges are functional closed-chain movements; leg extensions are isolated and less functional.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'scenario',
    tags: ['ACE IFT', 'Progressive overload']
  },
  {
    id: 'q_program_050',
    text: 'Scenario: After 3 months of consistent training, Client N asks why they must re-assess their 1RM and adjust their training zones. What is the physiological reason?',
    options: [
      'The muscles have shrunk and need to be shocked.',
      'Adaptation has occurred; previous loads no longer provide an overload stimulus.',
      'Their bones have become less dense.',
      'To make the workouts easier for them.'
    ],
    correctIndex: 1,
    explanation: 'As a client trains, their neuromuscular system adapts and they become stronger. A weight that was 80% of their 1RM may now only be 60%. Continual re-assessment ensures the application of progressive overload, keeping the stimulus adequate for further gains.',
    distractorExplanations: [
      { optionIndex: 0, text: 'Consistent training causes hypertrophy (growth), not shrinkage.' },
      { optionIndex: 2, text: 'Resistance training increases bone density (Wolff\'s Law).' },
      { optionIndex: 3, text: 'The goal is to maintain the appropriate level of challenge, not necessarily make it easier.' }
    ],
    competency: 'program-design',
    difficulty: 'medium',
    type: 'scenario',
    tags: ['Progressive overload']
  }
];
