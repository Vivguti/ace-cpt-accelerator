import type { StudyDay } from '@/types';

const day02: StudyDay = {
  dayNumber: 2,
  title: 'Functional Anatomy — Skeletal System & Joint Actions',
  week: 1,
  subtitle: 'Understanding the framework of human movement',
  estimatedMinutes: 120,
  topics: ['Major Bones', 'Joint Classifications', 'Planes of Motion', 'Joint Actions'],
  objectives: [
    'Identify major bones of the skeletal system',
    'Classify joints based on structure and mobility',
    'Understand and apply the three planes of motion',
    'Define key joint actions and their corresponding planes'
  ],
  keyTerms: [
    {
      term: 'Osteokinematics',
      definition: 'Osteokinematics refers to the observable movements of bones in space, such as flexion, extension, abduction, and adduction. These are the large-scale movements that we can easily see when someone performs an exercise. Understanding osteokinematics is essential for a trainer to describe and analyze movement patterns correctly. It focuses on the macroscopic motion of the limb or body segment relative to the anatomical planes.'
    },
    {
      term: 'Arthrokinematics',
      definition: 'Arthrokinematics describes the specific, often unobservable, movements that occur at the joint surfaces themselves. These micro-movements include rolling, sliding (or gliding), and spinning. While we cannot see arthrokinematic motion, it is critical for normal osteokinematic movement to occur. If a joint cannot roll or glide properly due to tightness or injury, the larger, observable movement will be restricted or painful.'
    },
    {
      term: 'Diarthrodial joint',
      definition: 'A diarthrodial joint, more commonly known as a synovial joint, is the most common and most movable type of joint in the human body. These joints are characterized by the presence of a joint cavity filled with synovial fluid, which lubricates the joint and reduces friction. Examples include the knee, shoulder, and hip. Because they allow for significant freedom of movement, diarthrodial joints are the primary focus when analyzing exercise mechanics.'
    },
    {
      term: 'Closed-chain vs open-chain',
      definition: 'These terms describe the nature of a movement based on the fixation of the distal extremity (the hand or foot). In a closed-chain exercise, the distal extremity is fixed to a solid surface, such as the floor during a squat or push-up; these movements typically involve multiple joints and muscle groups working together. In an open-chain exercise, the distal extremity is free to move in space, such as during a leg extension or bicep curl; these movements are often used to isolate specific muscles.'
    },
    {
      term: 'Degrees of freedom',
      definition: 'Degrees of freedom refer to the number of independent directions in which a joint can move, determined by the planes of motion it can operate within. A joint with one degree of freedom, like the elbow (hinge joint), can only move in one plane (flexion/extension). A joint with three degrees of freedom, like the shoulder (ball-and-socket joint), can move in all three planes (sagittal, frontal, and transverse), allowing for a vast range of complex movements.'
    },
    {
      term: 'Sagittal, Frontal, Transverse Planes',
      definition: 'The anatomical planes of motion are imaginary flat surfaces that divide the body. The sagittal plane divides the body into left and right halves and involves forward/backward movements like flexion and extension. The frontal (or coronal) plane divides the body into front and back halves, involving side-to-side movements like abduction and adduction. The transverse (or horizontal) plane divides the body into upper and lower halves, involving rotational movements.'
    }
  ],
  lessons: [
    {
      id: 'day02-lesson01',
      title: 'Skeletal System and Joint Mechanics',
      estimatedMinutes: 60,
      sections: [
        {
          type: 'text',
          title: "The Skeleton's Role in Exercise",
          content: 'The human skeletal system, consisting of 206 bones, serves as the foundational framework for the body. In the context of fitness and exercise, the skeleton performs three critical roles: it provides a structural framework, it acts as a system of levers, and it offers protection for vital organs. \n\nAs a framework, the skeleton supports soft tissues and provides attachment points for skeletal muscles. Without this rigid structure, movement would be impossible. The bones act as levers that are pulled by muscles to create movement. When a muscle contracts, it exerts a force on the bone it is attached to, causing the bone to pivot around a joint. Understanding this lever system is crucial for analyzing the biomechanics of different exercises.\n\nKey bones to memorize include the skull, clavicle (collarbone), scapula (shoulder blade), humerus (upper arm), radius and ulna (forearm), femur (thigh), tibia and fibula (lower leg), patella (kneecap), pelvis, and the regions of the vertebral column (cervical, thoracic, lumbar, sacrum, coccyx). Knowing these bones allows you to understand muscle origins and insertions, which in turn helps you understand how specific exercises affect the body.'
        },
        {
          type: 'text',
          title: 'Joint Classification System',
          content: 'Joints, or articulations, are where two or more bones meet. They are classified based on their structure and the amount of movement they allow. The classification system ranges from least mobile to most mobile.\n\nFibrous joints are connected by dense connective tissue and allow virtually no movement. These are also known as synarthrodial joints. The sutures between the bones of the skull are the prime example, providing stability and protection for the brain.\n\nCartilaginous joints are connected by cartilage and allow for limited movement. These are known as amphiarthrodial joints. Examples include the pubic symphysis in the pelvis and the intervertebral discs between the vertebrae of the spine. They provide a balance between stability and flexibility, allowing the spine to bend and twist while supporting the body\'s weight.\n\nSynovial joints are the most complex and the most mobile. Also known as diarthrodial joints, they feature a joint cavity filled with synovial fluid, articular cartilage covering the bone ends, and a joint capsule. Because they allow for extensive movement, synovial joints are the most relevant type of joint for personal trainers to study. Examples include the knee, shoulder, elbow, and hip.'
        },
        {
          type: 'table',
          title: 'Synovial Joint Types Comparison',
          content: `| Joint Type | Movement Allowed | Body Example | Exercise Example |
| --- | --- | --- | --- |
| Hinge | Flexion / Extension | Elbow, Knee | Bicep Curl, Squat |
| Ball-&-Socket | All planes (3 degrees) | Shoulder, Hip | DB Fly, Hip Rotation |
| Pivot | Rotation (1 degree) | Atlantoaxial | Neck Rotation |
| (Neck), Radioulnar |  |  |  |
| Condyloid | Flex/Ext, Abd/Add | Wrist | Wrist Curl |
| (Ellipsoidal) | (2 degrees) |  |  |
| Saddle | Flex/Ext, Abd/Add, | Thumb | Gripping exercises |
| slight rotation | (Carpometacarpal) |  |  |
| Gliding | Sliding/Gliding | Carpals (wrist), | Minimal observable |
| (Plane) | (Non-axial) | Tarsals (ankle) | isolated movement |`
        },
        {
          type: 'diagram',
          title: 'Planes of Motion',
          content: `flowchart TD
    A["📚 Key Concept"] --> B["Core Principle"]
    B --> C["Application"]
    C --> D["Outcome"]
    style A fill:#00d4aa,color:#000`
        },
        {
          type: 'text',
          title: 'Planes of Motion & Axes of Rotation',
          content: 'Understanding the three planes of motion is essential for programming balanced workouts. \n\nThe Sagittal Plane divides the body into left and right halves. Movements in this plane occur front-to-back. The primary actions are flexion (decreasing the joint angle) and extension (increasing the joint angle). Examples include bicep curls, squats, and forward lunges. The axis of rotation for the sagittal plane is the frontal axis (running side-to-side).\n\nThe Frontal Plane divides the body into anterior (front) and posterior (back) halves. Movements in this plane occur side-to-side. The primary actions are abduction (moving away from the midline) and adduction (moving toward the midline). Examples include lateral raises, jumping jacks, and side lunges. The axis of rotation is the sagittal axis (running front-to-back).\n\nThe Transverse Plane divides the body into superior (top) and inferior (bottom) halves. Movements in this plane are rotational. The primary actions are internal (medial) rotation, external (lateral) rotation, right/left rotation, and horizontal abduction/adduction. Examples include Russian twists, cable woodchops, and swinging a golf club. The axis of rotation is the vertical (longitudinal) axis (running top-to-bottom).'
        },
        {
          type: 'text',
          title: 'Osteokinematics vs Arthrokinematics',
          content: 'When we watch a client perform a squat, we observe the hips and knees flexing and extending. This visible, gross movement of the bones through space is called osteokinematics. It is what we typically focus on when cueing exercise form.\n\nHowever, for these osteokinematic movements to occur smoothly, microscopic movements must happen at the joint surfaces themselves. This is arthrokinematics. The joint surfaces must roll, glide (slide), or spin against each other. \n\nThink of a car tire on a road. If the tire rolls without gliding, it moves forward smoothly. If it glides without rolling, it skids. In the human body, if a joint lacks the ability to glide properly (often due to tight capsular structures or muscular imbalances), the bone may impinge on surrounding tissues during movement, causing pain or restricted range of motion. Trainers cannot directly train arthrokinematics, but they must understand that poor osteokinematic form often stems from arthrokinematic dysfunction.'
        },
        {
          type: 'text',
          title: 'Mnemonic & Vocabulary Table',
          content: 'Mnemonic for Planes of Motion:\n"SF-T" -> "Squats (Sagittal), Flies (Frontal), Twists (Transverse)"\n\nJoint Actions Vocabulary:\nFlexion: Decreasing joint angle (Sagittal)\nExtension: Increasing joint angle (Sagittal)\nAbduction: Moving away from midline (Frontal)\nAdduction: Moving toward midline (Frontal)\nInternal Rotation: Rotating toward midline (Transverse)\nExternal Rotation: Rotating away from midline (Transverse)\nPlantarflexion: Pointing toes down (Sagittal - Ankle)\nDorsiflexion: Pulling toes up (Sagittal - Ankle)'
        },
        {
          type: 'text',
          title: 'Client Example: Analyzing a Squat',
          content: 'Client Background: Mark is learning how to perform a barbell back squat.\n\nTrainer\'s Thought Process: \n1. Planes of Motion: The squat is primarily a Sagittal plane movement, involving flexion and extension of the hips, knees, and ankles.\n2. Joint Actions (Descent): As Mark lowers into the squat, his hips and knees are undergoing flexion, and his ankles are undergoing dorsiflexion.\n3. Joint Actions (Ascent): As Mark stands back up, his hips and knees are undergoing extension, and his ankles are undergoing plantarflexion.\n4. Biomechanical Check: I need to ensure Mark has adequate dorsiflexion mobility (arthrokinematics of the ankle joint). If his ankles cannot glide properly to allow dorsiflexion, he will likely compensate by leaning too far forward or his heels will lift off the floor (poor osteokinematics).'
        }
      ]
    }
  ],
  flashcardIds: ['fc_day02_001', 'fc_day02_002', 'fc_day02_003', 'fc_day02_004'],
  questionIds: ['q_day02_001', 'q_day02_002', 'q_day02_003'],
  reflectionPrompt: 'Analyze your favorite exercise. What joints are involved? What planes of motion is it occurring in? What are the specific joint actions (e.g., flexion, abduction)?',
  checklist: [
    'Read lesson content',
    'Review key terms',
    'Memorize the 3 planes of motion',
    'Understand the difference between osteokinematics and arthrokinematics'
  ],
  confidenceAreas: [
    'Planes of motion',
    'Joint classifications',
    'Anatomical terminology'
  ]
};

export default day02;
export { day02 };
