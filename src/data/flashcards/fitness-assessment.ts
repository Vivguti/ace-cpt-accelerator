import { Flashcard } from '../../types'; // Assuming this is where types are defined or I can just include the types in the file if needed, but usually they are exported from another file. I'll define them here if requested but the prompt says "Use the following types: ...". I will define them here to be self-contained if needed, but it's better to just export the const. Wait, I will include the types in the file or just use them. I'll include the types as requested.

export type Difficulty = 'easy' | 'medium' | 'hard';
export type Competency = 'exercise-science' | 'anatomy-biomechanics' | 'fitness-assessment' | 'program-design' | 'behavior-change' | 'special-populations' | 'professional-responsibilities';



export const fitnessAssessmentFlashcards: Flashcard[] = [
  // Body Composition (10)
  {
    id: 'fc_assessment_001',
    front: 'What is the most accurate method for assessing body composition, often considered the gold standard?',
    back: 'Hydrostatic weighing (or DEXA, depending on context, but hydrostatic was traditionally the gold standard). DEXA is currently considered the most precise practical method.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['body-composition', 'testing', 'accuracy'],
    hint: 'Think of underwater weighing or scanning.'
  },
  {
    id: 'fc_assessment_002',
    front: 'When conducting skinfold measurements, on which side of the body should all measurements be taken?',
    back: 'The right side of the body.',
    competency: 'fitness-assessment',
    difficulty: 'easy',
    tags: ['body-composition', 'skinfold'],
    hint: 'It is a standardized protocol for consistency.'
  },
  {
    id: 'fc_assessment_003',
    front: 'What are the three standard skinfold sites for men according to Jackson and Pollock?',
    back: 'Chest, abdomen, and thigh.',
    competency: 'fitness-assessment',
    difficulty: 'hard',
    tags: ['body-composition', 'skinfold', 'men'],
    hint: 'CAT: Chest, Abdomen, Thigh.'
  },
  {
    id: 'fc_assessment_004',
    front: 'What are the three standard skinfold sites for women according to Jackson and Pollock?',
    back: 'Triceps, thigh, and suprailium.',
    competency: 'fitness-assessment',
    difficulty: 'hard',
    tags: ['body-composition', 'skinfold', 'women'],
    hint: 'TTS: Triceps, Thigh, Suprailium.'
  },
  {
    id: 'fc_assessment_005',
    front: 'How is Body Mass Index (BMI) calculated?',
    back: 'Weight in kilograms divided by height in meters squared (kg/m²).',
    competency: 'fitness-assessment',
    difficulty: 'easy',
    tags: ['body-composition', 'bmi'],
    hint: 'It uses weight and height.'
  },
  {
    id: 'fc_assessment_006',
    front: 'What BMI range is considered "normal weight"?',
    back: '18.5 to 24.9.',
    competency: 'fitness-assessment',
    difficulty: 'easy',
    tags: ['body-composition', 'bmi', 'classification'],
    hint: 'Starts at 18.5.'
  },
  {
    id: 'fc_assessment_007',
    front: 'A waist-to-hip ratio (WHR) above what value indicates an elevated health risk for men?',
    back: '0.95 or higher.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['body-composition', 'whr', 'risk'],
    hint: 'Approaching 1.0.'
  },
  {
    id: 'fc_assessment_008',
    front: 'A waist-to-hip ratio (WHR) above what value indicates an elevated health risk for women?',
    back: '0.86 or higher.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['body-composition', 'whr', 'risk'],
    hint: 'Lower than the male threshold.'
  },
  {
    id: 'fc_assessment_009',
    front: 'What does bioelectrical impedance analysis (BIA) measure to estimate body composition?',
    back: 'The resistance to the flow of a mild electrical current through the body (fat has less water and higher resistance than muscle).',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['body-composition', 'bia'],
    hint: 'Electrical current.'
  },
  {
    id: 'fc_assessment_010',
    front: 'What is essential body fat percentage for men and women?',
    back: '2-5% for men and 10-13% for women.',
    competency: 'fitness-assessment',
    difficulty: 'hard',
    tags: ['body-composition', 'essential-fat'],
    hint: 'Women need more for reproductive health.'
  },
  // Postural Assessment (10)
  {
    id: 'fc_assessment_011',
    front: 'What does a plumb line assess during a static postural assessment?',
    back: 'It acts as a point of reference for assessing body alignment and detecting postural deviations in the sagittal and frontal planes.',
    competency: 'fitness-assessment',
    difficulty: 'easy',
    tags: ['posture', 'assessment', 'alignment'],
    hint: 'A string with a weight at the bottom.'
  },
  {
    id: 'fc_assessment_012',
    front: 'In the lordotic posture, which muscles are typically tight or overactive?',
    back: 'Hip flexors and lumbar extensors.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['posture', 'deviations', 'muscle-imbalance'],
    hint: 'Causes an anterior pelvic tilt.'
  },
  {
    id: 'fc_assessment_013',
    front: 'What is kyphosis?',
    back: 'An excessive posterior curvature of the thoracic spine, often seen as a "hunchback" appearance.',
    competency: 'fitness-assessment',
    difficulty: 'easy',
    tags: ['posture', 'kyphosis', 'spine'],
    hint: 'Upper back rounding.'
  },
  {
    id: 'fc_assessment_014',
    front: 'In a flat-back posture, what is the position of the pelvis?',
    back: 'Posterior pelvic tilt.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['posture', 'pelvis', 'flat-back'],
    hint: 'Opposite of lordosis.'
  },
  {
    id: 'fc_assessment_015',
    front: 'What muscle imbalance characterizes sway-back posture?',
    back: 'Tight hamstrings and internal obliques; lengthened/weak iliacus/psoas major, rectus femoris, and external obliques.',
    competency: 'fitness-assessment',
    difficulty: 'hard',
    tags: ['posture', 'sway-back', 'muscle-imbalance'],
    hint: 'Hips are pushed forward.'
  },
  {
    id: 'fc_assessment_016',
    front: 'During a postural assessment from the anterior view, if the hands are pronated (palms facing backward), what might this indicate?',
    back: 'Internal rotation of the humerus at the shoulder joint, often accompanied by tight pectoralis major/minor or latissimus dorsi.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['posture', 'shoulder', 'anterior-view'],
    hint: 'Look at the palms.'
  },
  {
    id: 'fc_assessment_017',
    front: 'What is the "Upper-Crossed Syndrome"?',
    back: 'A postural distortion characterized by forward head and rounded shoulders, caused by tight pectorals and upper trapezius/levator scapulae, and weak deep cervical flexors and lower/middle trapezius.',
    competency: 'fitness-assessment',
    difficulty: 'hard',
    tags: ['posture', 'upper-crossed', 'syndrome'],
    hint: 'Creates an "X" pattern in the upper body.'
  },
  {
    id: 'fc_assessment_018',
    front: 'What is the "Lower-Crossed Syndrome"?',
    back: 'A postural distortion characterized by anterior pelvic tilt and excessive lumbar lordosis, caused by tight hip flexors and lumbar extensors, and weak gluteals and abdominals.',
    competency: 'fitness-assessment',
    difficulty: 'hard',
    tags: ['posture', 'lower-crossed', 'syndrome'],
    hint: 'Creates an "X" pattern in the lower body.'
  },
  {
    id: 'fc_assessment_019',
    front: 'If a client has a right lateral pelvic tilt (right side is elevated), which muscles are likely tight?',
    back: 'Right quadratus lumborum and left hip abductors.',
    competency: 'fitness-assessment',
    difficulty: 'hard',
    tags: ['posture', 'pelvis', 'lateral-tilt'],
    hint: 'Hip hiking on one side.'
  },
  {
    id: 'fc_assessment_020',
    front: 'When observing a client from the posterior view, what should be the normal alignment of the Achilles tendon?',
    back: 'It should be vertical and perpendicular to the floor. (Bowing indicates pronation or supination at the subtalar joint).',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['posture', 'foot', 'achilles'],
    hint: 'Look at the heel and calf.'
  },
  // Movement Screens (10)
  {
    id: 'fc_assessment_021',
    front: 'What is the primary purpose of the bend and lift screen?',
    back: 'To examine symmetrical lower-extremity mobility and stability, and upper-extremity stability during a squatting motion.',
    competency: 'fitness-assessment',
    difficulty: 'easy',
    tags: ['movement-screen', 'bend-and-lift', 'squat'],
    hint: 'Evaluates basic squat mechanics.'
  },
  {
    id: 'fc_assessment_022',
    front: 'During the bend and lift screen from the anterior view, if the knees cave inward (valgus), what muscle imbalance is suspected?',
    back: 'Tight hip adductors and weak gluteus medius/maximus.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['movement-screen', 'knee-valgus', 'muscle-imbalance'],
    hint: 'Knees moving toward the midline.'
  },
  {
    id: 'fc_assessment_023',
    front: 'What compensation might you see during the bend and lift screen (sagittal view) if the client has tight plantar flexors (calves)?',
    back: 'The heels may lift off the floor.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['movement-screen', 'heels-elevated', 'plantar-flexors'],
    hint: 'Ankle mobility limitation.'
  },
  {
    id: 'fc_assessment_024',
    front: 'During a hurdle step screen, if the stance leg hip shifts or hikes laterally, what does this indicate?',
    back: 'Weakness in the stance leg hip abductors (gluteus medius) or tightness in the stance leg adductors.',
    competency: 'fitness-assessment',
    difficulty: 'hard',
    tags: ['movement-screen', 'hurdle-step', 'hip-shift'],
    hint: 'Loss of frontal plane stability.'
  },
  {
    id: 'fc_assessment_025',
    front: 'What does the shoulder push stabilization screen assess?',
    back: 'Scapulothoracic joint and core stability during a push-up movement.',
    competency: 'fitness-assessment',
    difficulty: 'easy',
    tags: ['movement-screen', 'push-up', 'scapula'],
    hint: 'Examines the upper back and trunk.'
  },
  {
    id: 'fc_assessment_026',
    front: 'What does scapular winging during a push stabilization screen indicate?',
    back: 'Inability of the parascapular muscles (especially the serratus anterior) to stabilize the scapula against the rib cage.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['movement-screen', 'scapular-winging'],
    hint: 'Shoulder blades stick out.'
  },
  {
    id: 'fc_assessment_027',
    front: 'What is the purpose of the Thomas Test?',
    back: 'To assess the length of the primary hip flexors (iliopsoas and rectus femoris).',
    competency: 'fitness-assessment',
    difficulty: 'easy',
    tags: ['movement-screen', 'thomas-test', 'flexibility'],
    hint: 'Performed supine on a table.'
  },
  {
    id: 'fc_assessment_028',
    front: 'During the Thomas Test, if the thigh remains off the table and the knee is bent at 70 degrees, what is indicated?',
    back: 'Tight iliopsoas.',
    competency: 'fitness-assessment',
    difficulty: 'hard',
    tags: ['movement-screen', 'thomas-test', 'iliopsoas'],
    hint: 'The thigh cannot lie flat.'
  },
  {
    id: 'fc_assessment_029',
    front: 'What does the active straight-leg raise (ASLR) test evaluate?',
    back: 'Hamstring length and hip mobility/flexion of the raised leg, while assessing core stability and hip extension of the lowered leg.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['movement-screen', 'aslr', 'hamstrings'],
    hint: 'Lifting one leg while lying on your back.'
  },
  {
    id: 'fc_assessment_030',
    front: 'What does the Apley\'s scratch test evaluate?',
    back: 'Shoulder mobility, including flexion/extension, internal/external rotation, and scapular abduction/adduction.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['movement-screen', 'apley', 'shoulder'],
    hint: 'Reaching behind the back.'
  },
  // Cardiorespiratory and Strength Testing (10)
  {
    id: 'fc_assessment_031',
    front: 'What does the Talk Test measure?',
    back: 'It is a practical method to measure exercise intensity based on a client\'s ability to converse comfortably. It identifies the First and Second Ventilatory Thresholds (VT1 and VT2).',
    competency: 'fitness-assessment',
    difficulty: 'easy',
    tags: ['cardio-testing', 'talk-test', 'intensity'],
    hint: 'Can you speak during the workout?'
  },
  {
    id: 'fc_assessment_032',
    front: 'At what point during the Talk Test is the First Ventilatory Threshold (VT1) reached?',
    back: 'When speaking comfortably becomes slightly difficult, but the person can still complete sentences.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['cardio-testing', 'vt1', 'talk-test'],
    hint: 'The cross-over from mostly aerobic to adding some anaerobic.'
  },
  {
    id: 'fc_assessment_033',
    front: 'What does the YMCA submaximal step test estimate?',
    back: 'Cardiorespiratory fitness (VO2 max) based on the recovery heart rate following 3 minutes of stepping.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['cardio-testing', 'step-test', 'vo2max'],
    hint: 'Requires a 12-inch step and a metronome at 96 bpm.'
  },
  {
    id: 'fc_assessment_034',
    front: 'What is a key contraindication for performing a 1-RM strength test?',
    back: 'Inexperienced lifters, clients with hypertension or cardiovascular disease, or individuals with a history of orthopedic injury.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['strength-testing', '1rm', 'contraindications'],
    hint: 'Who should avoid lifting maximal weight?'
  },
  {
    id: 'fc_assessment_035',
    front: 'What is a safer alternative to 1-RM testing for assessing muscular strength in general populations?',
    back: 'Submaximal endurance testing (like a 10-RM test) to predict the 1-RM.',
    competency: 'fitness-assessment',
    difficulty: 'easy',
    tags: ['strength-testing', 'prediction', 'submaximal'],
    hint: 'Lifting a lighter weight for more reps.'
  },
  {
    id: 'fc_assessment_036',
    front: 'What does the push-up test measure?',
    back: 'Upper-body muscular endurance (specifically the pectoralis, triceps, and anterior deltoids).',
    competency: 'fitness-assessment',
    difficulty: 'easy',
    tags: ['strength-testing', 'endurance', 'push-up'],
    hint: 'How many reps can you do?'
  },
  {
    id: 'fc_assessment_037',
    front: 'What does the curl-up (crunch) test evaluate?',
    back: 'Abdominal muscular endurance.',
    competency: 'fitness-assessment',
    difficulty: 'easy',
    tags: ['strength-testing', 'endurance', 'core'],
    hint: 'It is typically done to a metronome pace.'
  },
  {
    id: 'fc_assessment_038',
    front: 'What is the purpose of the McGill\'s torso muscular endurance test battery?',
    back: 'To assess the endurance of the core muscles (flexors, extensors, and lateral flexors) and evaluate the ratios between them for injury risk prediction.',
    competency: 'fitness-assessment',
    difficulty: 'hard',
    tags: ['strength-testing', 'mcgill', 'core-endurance'],
    hint: 'Consists of three specific core tests.'
  },
  {
    id: 'fc_assessment_039',
    front: 'What is the typical sequence of physiological assessments?',
    back: 'Resting vital signs (HR, BP), static posture and body composition, cardiorespiratory fitness, muscular endurance, and finally, muscular strength/power.',
    competency: 'fitness-assessment',
    difficulty: 'medium',
    tags: ['assessment', 'sequence', 'protocol'],
    hint: 'Resting tests must come before exerting tests.'
  },
  {
    id: 'fc_assessment_040',
    front: 'If a client reports pain during any movement screen or assessment, what is the appropriate action for a personal trainer?',
    back: 'Stop the assessment immediately, document the findings, and refer the client to a qualified healthcare professional.',
    competency: 'fitness-assessment',
    difficulty: 'easy',
    tags: ['assessment', 'safety', 'referral'],
    hint: 'Trainers do not diagnose or treat pain.'
  }
];
