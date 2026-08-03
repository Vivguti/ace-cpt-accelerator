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

export const anatomyBiomechanicsFlashcards: Flashcard[] = [
  // Rotator Cuff (8)
  {
    id: 'fc_anatomy_001',
    front: 'What are the four muscles of the rotator cuff (SITS)?',
    back: 'Supraspinatus, Infraspinatus, Teres Minor, Subscapularis.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['rotator cuff', 'shoulder', 'muscles'],
    hint: 'Think of the acronym SITS.'
  },
  {
    id: 'fc_anatomy_002',
    front: 'Which rotator cuff muscle is responsible for the first 15 to 30 degrees of shoulder abduction?',
    back: 'Supraspinatus.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['rotator cuff', 'supraspinatus', 'abduction']
  },
  {
    id: 'fc_anatomy_003',
    front: 'What is the primary function of the subscapularis muscle?',
    back: 'Internal rotation of the humerus at the shoulder joint.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['rotator cuff', 'subscapularis', 'internal rotation']
  },
  {
    id: 'fc_anatomy_004',
    front: 'Which two rotator cuff muscles are primarily responsible for external rotation of the shoulder?',
    back: 'Infraspinatus and Teres Minor.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['rotator cuff', 'external rotation', 'infraspinatus', 'teres minor']
  },
  {
    id: 'fc_anatomy_005',
    front: 'What is the overall primary function of the rotator cuff muscles collectively?',
    back: 'To stabilize the glenohumeral joint by compressing the humeral head into the glenoid fossa.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['rotator cuff', 'stability', 'glenohumeral joint']
  },
  {
    id: 'fc_anatomy_006',
    front: 'Where do the rotator cuff muscles originate and insert?',
    back: 'They originate on the scapula and insert on the greater and lesser tubercles of the humerus.',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['rotator cuff', 'origin', 'insertion']
  },
  {
    id: 'fc_anatomy_007',
    front: 'Which rotator cuff muscle is most commonly torn or injured?',
    back: 'Supraspinatus.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['rotator cuff', 'injury', 'supraspinatus']
  },
  {
    id: 'fc_anatomy_008',
    front: 'The subscapularis inserts onto which structure of the humerus?',
    back: 'The lesser tubercle (unlike the other three which insert on the greater tubercle).',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['rotator cuff', 'subscapularis', 'insertion']
  },

  // Shoulder/Chest (10)
  {
    id: 'fc_anatomy_009',
    front: 'What are the three heads of the deltoid muscle?',
    back: 'Anterior (front), Middle (lateral), and Posterior (rear).',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['shoulder', 'deltoid']
  },
  {
    id: 'fc_anatomy_010',
    front: 'What is the primary action of the middle deltoid?',
    back: 'Shoulder abduction.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['shoulder', 'deltoid', 'abduction']
  },
  {
    id: 'fc_anatomy_011',
    front: 'What are the main actions of the pectoralis major?',
    back: 'Shoulder flexion, internal rotation, and horizontal adduction.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['chest', 'pectoralis major']
  },
  {
    id: 'fc_anatomy_012',
    front: 'Which muscle is known as the "lat" and what is its primary function?',
    back: 'Latissimus dorsi; its primary functions are shoulder extension, adduction, and internal rotation.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['back', 'shoulder', 'latissimus dorsi']
  },
  {
    id: 'fc_anatomy_013',
    front: 'The anterior deltoid primarily performs which movement?',
    back: 'Shoulder flexion (and also assists in internal rotation and horizontal adduction).',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['shoulder', 'anterior deltoid', 'flexion']
  },
  {
    id: 'fc_anatomy_014',
    front: 'What is the primary action of the posterior deltoid?',
    back: 'Shoulder horizontal abduction (and also assists in extension and external rotation).',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['shoulder', 'posterior deltoid', 'horizontal abduction']
  },
  {
    id: 'fc_anatomy_015',
    front: 'Which muscle acts synergistically with the latissimus dorsi and is often called its "little helper"?',
    back: 'Teres major.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['shoulder', 'teres major', 'synergist']
  },
  {
    id: 'fc_anatomy_016',
    front: 'The clavicular head of the pectoralis major is primarily responsible for which movement?',
    back: 'Shoulder flexion (lifting the arm up and forward).',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['chest', 'pectoralis major', 'clavicular head']
  },
  {
    id: 'fc_anatomy_017',
    front: 'What is the main function of the coracobrachialis?',
    back: 'Shoulder flexion and adduction.',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['shoulder', 'coracobrachialis']
  },
  {
    id: 'fc_anatomy_018',
    front: 'During a push-up, which muscles act as the prime movers (agonists)?',
    back: 'Pectoralis major, anterior deltoid, and triceps brachii.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['chest', 'shoulder', 'push-up', 'agonists']
  },

  // Scapular muscles (10)
  {
    id: 'fc_anatomy_019',
    front: 'What are the three distinct parts of the trapezius muscle?',
    back: 'Upper, Middle, and Lower trapezius.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['scapula', 'trapezius']
  },
  {
    id: 'fc_anatomy_020',
    front: 'What is the primary action of the upper trapezius?',
    back: 'Scapular elevation and upward rotation.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['scapula', 'upper trapezius', 'elevation']
  },
  {
    id: 'fc_anatomy_021',
    front: 'Which muscles are primarily responsible for scapular retraction (pulling shoulder blades together)?',
    back: 'Middle trapezius and rhomboids.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['scapula', 'retraction', 'rhomboids']
  },
  {
    id: 'fc_anatomy_022',
    front: 'What is the primary action of the lower trapezius?',
    back: 'Scapular depression and upward rotation.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['scapula', 'lower trapezius', 'depression']
  },
  {
    id: 'fc_anatomy_023',
    front: 'Which muscle is known as the "boxer\'s muscle" and is responsible for scapular protraction?',
    back: 'Serratus anterior.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['scapula', 'serratus anterior', 'protraction']
  },
  {
    id: 'fc_anatomy_024',
    front: 'A weakness in the serratus anterior often leads to what postural deviation?',
    back: 'Scapular winging.',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['scapula', 'serratus anterior', 'winging']
  },
  {
    id: 'fc_anatomy_025',
    front: 'What is the action of the levator scapulae?',
    back: 'Scapular elevation and downward rotation.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['scapula', 'levator scapulae', 'elevation']
  },
  {
    id: 'fc_anatomy_026',
    front: 'What does the pectoralis minor do to the scapula?',
    back: 'It anteriorly tilts and depresses the scapula.',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['scapula', 'pectoralis minor', 'anterior tilt']
  },
  {
    id: 'fc_anatomy_027',
    front: 'Which muscles work together as a force couple to upwardly rotate the scapula during arm elevation?',
    back: 'Upper trapezius, lower trapezius, and serratus anterior.',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['scapula', 'force couple', 'upward rotation']
  },
  {
    id: 'fc_anatomy_028',
    front: 'Which muscles are responsible for downward rotation of the scapula?',
    back: 'Rhomboids, levator scapulae, and pectoralis minor.',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['scapula', 'downward rotation']
  },

  // Lower body (20)
  {
    id: 'fc_anatomy_029',
    front: 'What are the four muscles that make up the quadriceps femoris?',
    back: 'Rectus femoris, vastus lateralis, vastus medialis, and vastus intermedius.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['lower body', 'quadriceps']
  },
  {
    id: 'fc_anatomy_030',
    front: 'Which quadriceps muscle crosses both the hip and knee joints?',
    back: 'Rectus femoris.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['lower body', 'rectus femoris', 'biarticular']
  },
  {
    id: 'fc_anatomy_031',
    front: 'What is the primary joint action of the quadriceps muscle group?',
    back: 'Knee extension.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['lower body', 'quadriceps', 'extension']
  },
  {
    id: 'fc_anatomy_032',
    front: 'What are the three muscles of the hamstring group?',
    back: 'Biceps femoris, semitendinosus, and semimembranosus.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['lower body', 'hamstrings']
  },
  {
    id: 'fc_anatomy_033',
    front: 'What are the two primary actions of the hamstring muscles?',
    back: 'Hip extension and knee flexion.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['lower body', 'hamstrings', 'action']
  },
  {
    id: 'fc_anatomy_034',
    front: 'What is the largest and most powerful muscle of the gluteal group?',
    back: 'Gluteus maximus.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['lower body', 'gluteus maximus']
  },
  {
    id: 'fc_anatomy_035',
    front: 'What is the primary action of the gluteus maximus?',
    back: 'Hip extension (and also external rotation).',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['lower body', 'gluteus maximus', 'extension']
  },
  {
    id: 'fc_anatomy_036',
    front: 'Which muscle is the primary hip abductor and plays a crucial role in pelvic stability during walking?',
    back: 'Gluteus medius.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['lower body', 'gluteus medius', 'abduction']
  },
  {
    id: 'fc_anatomy_037',
    front: 'Name the major hip flexor muscle group formed by two distinct muscles.',
    back: 'Iliopsoas (composed of the iliacus and psoas major).',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['lower body', 'hip flexors', 'iliopsoas']
  },
  {
    id: 'fc_anatomy_038',
    front: 'What are the adductor muscles of the hip commonly known as?',
    back: 'The groin muscles (adductor longus, brevis, magnus, pectineus, gracilis).',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['lower body', 'adductors', 'groin']
  },
  {
    id: 'fc_anatomy_039',
    front: 'What are the two muscles that make up the calf?',
    back: 'Gastrocnemius and Soleus.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['lower body', 'calves']
  },
  {
    id: 'fc_anatomy_040',
    front: 'Which calf muscle crosses both the knee and ankle joints?',
    back: 'Gastrocnemius.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['lower body', 'gastrocnemius', 'biarticular']
  },
  {
    id: 'fc_anatomy_041',
    front: 'What is the primary action of both the gastrocnemius and soleus?',
    back: 'Plantar flexion of the ankle.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['lower body', 'calves', 'plantar flexion']
  },
  {
    id: 'fc_anatomy_042',
    front: 'Which muscle is primarily responsible for dorsiflexion of the ankle?',
    back: 'Tibialis anterior.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['lower body', 'tibialis anterior', 'dorsiflexion']
  },
  {
    id: 'fc_anatomy_043',
    front: 'The tensor fasciae latae (TFL) works with which muscle to stabilize the IT band?',
    back: 'Gluteus maximus.',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['lower body', 'TFL', 'IT band']
  },
  {
    id: 'fc_anatomy_044',
    front: 'What is the longest muscle in the human body, crossing both the hip and knee joints obliquely?',
    back: 'Sartorius.',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['lower body', 'sartorius']
  },
  {
    id: 'fc_anatomy_045',
    front: 'Which deep hip rotator muscle is often implicated in sciatic nerve entrapment?',
    back: 'Piriformis.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['lower body', 'piriformis', 'sciatica']
  },
  {
    id: 'fc_anatomy_046',
    front: 'During a squat, what is the concentric action of the gluteus maximus?',
    back: 'Hip extension as you rise from the bottom of the squat.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['lower body', 'squat', 'gluteus maximus', 'concentric']
  },
  {
    id: 'fc_anatomy_047',
    front: 'Which muscle is targeted more when performing seated calf raises compared to standing calf raises?',
    back: 'Soleus (because the knee is flexed, putting the gastrocnemius at a mechanical disadvantage).',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['lower body', 'calves', 'soleus']
  },
  {
    id: 'fc_anatomy_048',
    front: 'What is the primary action of the gracilis muscle?',
    back: 'Hip adduction (and knee flexion and internal rotation).',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['lower body', 'gracilis', 'adduction']
  },

  // Core (10)
  {
    id: 'fc_anatomy_049',
    front: 'What is the deepest layer of the abdominal muscles, acting like a natural weight belt?',
    back: 'Transversus abdominis (TVA).',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['core', 'transversus abdominis']
  },
  {
    id: 'fc_anatomy_050',
    front: 'Which abdominal muscle is often referred to as the "six-pack" muscle?',
    back: 'Rectus abdominis.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['core', 'rectus abdominis']
  },
  {
    id: 'fc_anatomy_051',
    front: 'What is the primary action of the rectus abdominis?',
    back: 'Spinal flexion (bending forward).',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['core', 'rectus abdominis', 'flexion']
  },
  {
    id: 'fc_anatomy_052',
    front: 'Which abdominal muscles are responsible for spinal rotation and lateral flexion?',
    back: 'Internal and external obliques.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['core', 'obliques', 'rotation']
  },
  {
    id: 'fc_anatomy_053',
    front: 'What is the group of muscles that runs vertically along the spine and extends the spine?',
    back: 'Erector spinae.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['core', 'erector spinae', 'extension']
  },
  {
    id: 'fc_anatomy_054',
    front: 'What deep core muscles are situated between the vertebrae and are critical for spinal stabilization?',
    back: 'Multifidi (multifidus).',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['core', 'multifidi', 'stabilization']
  },
  {
    id: 'fc_anatomy_055',
    front: 'The "drawing-in" maneuver primarily activates which core muscle?',
    back: 'Transversus abdominis.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['core', 'drawing-in', 'TVA']
  },
  {
    id: 'fc_anatomy_056',
    front: 'Abdominal bracing involves the co-contraction of which muscles?',
    back: 'Global trunk muscles (rectus abdominis, obliques, and erector spinae) to stabilize the spine.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['core', 'bracing', 'stabilization']
  },
  {
    id: 'fc_anatomy_057',
    front: 'Which muscle connects the spine, rib cage, and pelvis, and is a major muscle of respiration as well as core stability?',
    back: 'Diaphragm.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['core', 'diaphragm', 'respiration']
  },
  {
    id: 'fc_anatomy_058',
    front: 'What muscle forms the base of the core and helps maintain intra-abdominal pressure?',
    back: 'The pelvic floor muscles.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['core', 'pelvic floor', 'pressure']
  },

  // Biomechanics (12)
  {
    id: 'fc_anatomy_059',
    front: 'What is a first-class lever?',
    back: 'A lever where the axis (fulcrum) is located between the force and the resistance (like a seesaw). Example: Nodding the head.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['biomechanics', 'levers', 'first-class']
  },
  {
    id: 'fc_anatomy_060',
    front: 'What is a second-class lever?',
    back: 'A lever where the resistance is between the axis and the force (like a wheelbarrow). Example: Calf raises (ball of foot is axis, body weight is resistance, calf is force).',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['biomechanics', 'levers', 'second-class']
  },
  {
    id: 'fc_anatomy_061',
    front: 'What is the most common type of lever in the human body?',
    back: 'Third-class lever.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['biomechanics', 'levers', 'third-class']
  },
  {
    id: 'fc_anatomy_062',
    front: 'Describe a third-class lever and give a bodily example.',
    back: 'The force is applied between the axis and the resistance. Example: Biceps curl (elbow is axis, biceps insertion is force, dumbbell is resistance).',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['biomechanics', 'levers', 'third-class']
  },
  {
    id: 'fc_anatomy_063',
    front: 'What plane of motion divides the body into left and right halves?',
    back: 'Sagittal plane.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['biomechanics', 'planes of motion', 'sagittal']
  },
  {
    id: 'fc_anatomy_064',
    front: 'Flexion and extension movements primarily occur in which plane of motion?',
    back: 'Sagittal plane.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['biomechanics', 'planes of motion', 'flexion', 'extension']
  },
  {
    id: 'fc_anatomy_065',
    front: 'What plane of motion divides the body into front and back halves?',
    back: 'Frontal (coronal) plane.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['biomechanics', 'planes of motion', 'frontal']
  },
  {
    id: 'fc_anatomy_066',
    front: 'Abduction and adduction movements occur primarily in which plane of motion?',
    back: 'Frontal plane.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['biomechanics', 'planes of motion', 'abduction', 'adduction']
  },
  {
    id: 'fc_anatomy_067',
    front: 'What plane divides the body into upper and lower halves?',
    back: 'Transverse plane.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['biomechanics', 'planes of motion', 'transverse']
  },
  {
    id: 'fc_anatomy_068',
    front: 'Rotational movements (internal/external rotation, pronation/supination) occur in which plane?',
    back: 'Transverse plane.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['biomechanics', 'planes of motion', 'rotation']
  },
  {
    id: 'fc_anatomy_069',
    front: 'Describe the length-tension relationship in muscle physiology.',
    back: 'It refers to the fact that there is an optimal muscle length at which the muscle can produce maximum active force (usually resting length). Too stretched or too shortened reduces force output.',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['biomechanics', 'length-tension', 'force']
  },
  {
    id: 'fc_anatomy_070',
    front: 'What does the force-velocity curve dictate during a concentric contraction?',
    back: 'As the velocity of the contraction increases, the amount of force the muscle can produce decreases.',
    competency: 'anatomy-biomechanics',
    difficulty: 'hard',
    tags: ['biomechanics', 'force-velocity', 'concentric']
  },

  // Movement Terminology (10)
  {
    id: 'fc_anatomy_071',
    front: 'What is flexion?',
    back: 'A movement that decreases the joint angle between two bones.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['movement', 'flexion']
  },
  {
    id: 'fc_anatomy_072',
    front: 'What is extension?',
    back: 'A movement that increases the joint angle between two bones, straightening it out.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['movement', 'extension']
  },
  {
    id: 'fc_anatomy_073',
    front: 'Define abduction.',
    back: 'Movement of a body part away from the midline of the body.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['movement', 'abduction']
  },
  {
    id: 'fc_anatomy_074',
    front: 'Define adduction.',
    back: 'Movement of a body part toward the midline of the body.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['movement', 'adduction']
  },
  {
    id: 'fc_anatomy_075',
    front: 'What is the difference between internal and external rotation?',
    back: 'Internal rotation is rotating a joint toward the midline; external rotation is rotating a joint away from the midline.',
    competency: 'anatomy-biomechanics',
    difficulty: 'easy',
    tags: ['movement', 'rotation']
  },
  {
    id: 'fc_anatomy_076',
    front: 'In relation to the forearm, what is supination?',
    back: 'Rotating the forearm so the palm faces upward (like holding a bowl of soup).',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['movement', 'supination', 'forearm']
  },
  {
    id: 'fc_anatomy_077',
    front: 'In relation to the forearm, what is pronation?',
    back: 'Rotating the forearm so the palm faces downward.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['movement', 'pronation', 'forearm']
  },
  {
    id: 'fc_anatomy_078',
    front: 'What is dorsiflexion of the ankle?',
    back: 'Bringing the top of the foot toward the shin.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['movement', 'dorsiflexion', 'ankle']
  },
  {
    id: 'fc_anatomy_079',
    front: 'What is plantar flexion of the ankle?',
    back: 'Pointing the toes downward (like pressing a gas pedal).',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['movement', 'plantar flexion', 'ankle']
  },
  {
    id: 'fc_anatomy_080',
    front: 'Differentiate between inversion and eversion of the foot.',
    back: 'Inversion is turning the sole of the foot inward; eversion is turning the sole outward.',
    competency: 'anatomy-biomechanics',
    difficulty: 'medium',
    tags: ['movement', 'inversion', 'eversion', 'foot']
  }
];
