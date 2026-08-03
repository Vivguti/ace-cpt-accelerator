import type { StudyDay } from '@/types';

const day03: StudyDay = {
  dayNumber: 3,
  title: 'Upper Body Muscular Anatomy',
  week: 1,
  subtitle: 'Mastering the muscles of the shoulder, chest, back, and arms',
  estimatedMinutes: 150,
  topics: ['Rotator Cuff', 'Shoulder Muscles', 'Arm Muscles', 'Scapular Muscles', 'Force Couples'],
  objectives: [
    'Identify major muscles of the upper body and their primary actions',
    'Explain the role of muscles as agonists, antagonists, synergists, and stabilizers',
    'Understand scapulohumeral rhythm and shoulder joint mechanics',
    'Identify common dysfunctions associated with tight or weak upper body muscles'
  ],
  keyTerms: [
    {
      term: 'Agonist',
      definition: 'The agonist, also known as the prime mover, is the muscle primarily responsible for generating the force to produce a specific movement. For example, during a bicep curl, the biceps brachii is the agonist causing elbow flexion. Identifying the agonist is crucial for determining which muscle is being targeted during a particular exercise.'
    },
    {
      term: 'Antagonist',
      definition: 'The antagonist is the muscle that opposes the action of the agonist. It must relax and lengthen to allow the agonist to contract and create movement. Using the bicep curl example, the triceps brachii acts as the antagonist. If the antagonist is excessively tight or overactive, it can restrict the movement and function of the agonist, a concept known as altered reciprocal inhibition.'
    },
    {
      term: 'Synergist',
      definition: 'A synergist is a muscle that assists the agonist in performing a movement. It may help generate force or guide the movement pattern, but it is not the primary driver. For example, during a pull-up, the latissimus dorsi is the prime mover (agonist), while the biceps brachii acts as a synergist helping to flex the elbow and assist the pull.'
    },
    {
      term: 'Stabilizer',
      definition: 'Stabilizer muscles act to hold a joint or body segment in place, providing a solid foundation from which other muscles can generate force and movement. They contract isometrically to prevent unwanted motion. The muscles of the rotator cuff, for instance, act as critical stabilizers for the shoulder joint, keeping the head of the humerus secure in the glenoid fossa while the larger deltoid muscle lifts the arm.'
    },
    {
      term: 'Scapulohumeral rhythm',
      definition: 'Scapulohumeral rhythm refers to the coordinated kinematic interaction between the scapula (shoulder blade) and the humerus (upper arm bone) during movements of the arm, particularly elevation (abduction or flexion). For roughly every 2 degrees of humeral movement, there is 1 degree of scapular upward rotation. Proper rhythm is essential for maximizing shoulder range of motion and preventing impingement syndromes.'
    },
    {
      term: 'Force couple',
      definition: 'A force couple occurs when two or more muscles pull in different directions to create a rotational movement around a specific joint axis. It\'s similar to turning a steering wheel with two hands pulling in opposite directions to rotate the wheel. In the body, a classic example is the upward rotation of the scapula, which relies on a force couple involving the upper trapezius, lower trapezius, and serratus anterior working synergistically.'
    }
  ],
  lessons: [
    {
      id: 'day03-lesson01',
      title: 'Upper Body Musculature in Detail',
      estimatedMinutes: 90,
      sections: [
        {
          type: 'table',
          title: 'Muscle Roles Diagram',
          content: `| MUSCLE ROLES (Bicep Curl) |
| --- |
| [Biceps Brachii] ----> AGONIST (Prime Mover) |
| (Contracts/Shortens) |
| [Triceps Brachii] ---> ANTAGONIST (Opposer) |
| (Relaxes/Lengthens) |
| [Brachioradialis] ---> SYNERGIST (Assister) |
| (Helps flexion) |
| [Rotator Cuff] ------> STABILIZER (Fixator) |
| (Holds shoulder joint steady) |`
        },
        {
          type: 'text',
          title: 'Introduction: Muscle Roles Explained',
          content: 'To understand how the body moves, you must understand that muscles rarely work in isolation. They function as a coordinated team, with different muscles taking on specific roles for any given movement.\n\nThe Agonist (prime mover) is the star of the show, doing the heavy lifting. The Antagonist is the opposing muscle that must yield and lengthen to allow the movement to happen. The Synergist acts as the supporting cast, assisting the prime mover. Finally, the Stabilizer is the stage crew, holding the framework steady so the performance can occur without collapsing.\n\nUnderstanding these roles is vital for program design and correcting movement dysfunctions. If a client\'s movement is flawed, the issue might not be a weak agonist; it could be an overactive antagonist restricting range of motion, or weak stabilizers failing to provide a solid base, causing synergists to inappropriately take over the work.'
        },
        {
          type: 'text',
          title: 'The Rotator Cuff (SITS)',
          content: 'The rotator cuff is a group of four small muscles that surround the shoulder joint. Their primary job is stabilization—specifically, holding the large head of the humerus securely within the shallow glenoid fossa (socket) of the scapula during arm movements.\n\nThe SITS mnemonic helps you remember them:\nS - Supraspinatus: Initiates shoulder abduction (the first 15 degrees).\nI - Infraspinatus: Primary external rotator of the shoulder.\nT - Teres minor: Also an external rotator, assists the infraspinatus.\nS - Subscapularis: The only internal rotator of the cuff group.\n\nWhy does it matter? The shoulder is the most mobile joint in the body, which makes it inherently unstable. Without a strong, functional rotator cuff, larger muscles like the deltoids would pull the humerus out of alignment during heavy lifts, leading to impingement and injury. A trainer must ensure these small stabilizers are strong before heavily loading the prime movers.'
        },
        {
          type: 'table',
          title: 'Shoulder & Chest Muscles Comparison',
          content: `| Muscle | Primary Action(s) | Key Exercises | Common Dysfunction |
| --- | --- | --- | --- |
| Deltoid | Anterior: Flexion | Overhead Press, | Overactive anterior |
| (3 heads) | Middle: Abduction | Lateral Raise, | head pulls shoulder |
| Posterior: Ext/Horiz Abd | Reverse Pec Deck | forward |  |
| Pectoralis | Shoulder flexion, | Bench Press, | Often tight, leading |
| Major | horiz adduction, int rot | Push-up, DB Fly | to rounded shoulders |
| Pectoralis | Scapular anterior tilt | Dips (assists) | Very commonly tight, |
| Minor | & downward rotation | restricts breathing |  |
| & posture |  |  |  |
| Latissimus | Shoulder extension, | Pull-up, | Tightness restricts |
| Dorsi | adduction, int rotation | Lat Pulldown, | overhead mobility |
| Seated Row | (shoulder flexion) |  |  |`
        },
        {
          type: 'text',
          title: 'Arm Muscles: Biceps and Triceps',
          content: 'The arm muscles are relatively straightforward but have important nuances.\n\nThe Biceps Brachii has two heads (short and long). Its primary actions are elbow flexion and forearm supination (turning the palm up). Because the long head crosses the shoulder joint, it also assists slightly in shoulder flexion. Key exercises include bicep curls and chin-ups.\n\nThe Triceps Brachii has three heads (long, lateral, and medial). Its primary action is elbow extension. Like the biceps, one head (the long head) crosses the shoulder joint, meaning it assists in shoulder extension. Key exercises include tricep pushdowns, skull crushers, and close-grip bench presses.\n\nAnatomy Tip: Because the long heads of both the biceps and triceps cross the shoulder joint, altering the angle of the shoulder during an exercise (e.g., performing a curl on an incline bench vs. a preacher bench) changes the stretch and activation of the muscle.'
        },
        {
          type: 'text',
          title: 'Scapular Muscles & Force Couples',
          content: 'The scapula (shoulder blade) must move fluidly to allow full arm movement (scapulohumeral rhythm). This movement is controlled by several key muscles:\n\n- Trapezius (Upper, Middle, Lower): Upper elevates the scapula (shrugging); Middle retracts it (squeezing shoulder blades together); Lower depresses it.\n- Rhomboids (Major/Minor): Retract and downwardly rotate the scapula.\n- Serratus Anterior: Protracts (pulls forward) and upwardly rotates the scapula. It holds the scapula flat against the rib cage.\n- Levator Scapulae: Elevates the scapula.\n\nForce Couples in the Shoulder: Upward rotation of the scapula is critical for reaching overhead without impingement. This movement is driven by a force couple involving the Upper Trapezius (pulling up), the Lower Trapezius (pulling down), and the Serratus Anterior (pulling forward/out). If any of these muscles are weak (often the lower traps and serratus), the force couple fails, altering mechanics and increasing injury risk.'
        },
        {
          type: 'text',
          title: 'Mnemonics',
          content: 'Rotator Cuff: "SITS" (Supraspinatus, Infraspinatus, Teres minor, Subscapularis).\n\nScapular Upward Rotators (Force Couple): "ULS" - Upper trap, Lower trap, Serratus anterior. (Think: "Ultimate Lifting Support" for overhead movements).'
        },
        {
          type: 'text',
          title: 'Client Example: Assessing Posture',
          content: 'Client Background: James is an office worker who exhibits a pronounced "kyphotic" posture—his shoulders are rounded forward, and his upper back is excessively curved.\n\nTrainer\'s Thought Process: \n1. Muscle Imbalances: The rounded shoulders suggest that the muscles pulling the shoulders forward (Pectoralis Major and Minor, Anterior Deltoid, Latissimus Dorsi) are tight and overactive.\n2. Weaknesses: Conversely, the muscles responsible for pulling the shoulders back and holding them in place (Rhomboids, Middle/Lower Trapezius, Posterior Deltoid) are likely stretched out, weak, and underactive.\n3. Programming Solution: I need to program stretches and myofascial release for James\'s chest and lats (the antagonists/tight muscles) before having him perform strengthening exercises (like seated rows or face pulls) for his upper back (the agonists/weak muscles). Strengthening a muscle while its antagonist is still tight is ineffective.'
        }
      ]
    }
  ],
  flashcardIds: ['fc_day03_001', 'fc_day03_002', 'fc_day03_003', 'fc_day03_004'],
  questionIds: ['q_day03_001', 'q_day03_002', 'q_day03_003'],
  reflectionPrompt: 'Perform a postural self-assessment in the mirror. Do your shoulders round forward? Based on today\'s lesson, which muscles might be tight, and which might be weak?',
  checklist: [
    'Read lesson content',
    'Review key terms',
    'Memorize the SITS muscles',
    'Understand scapulohumeral rhythm'
  ],
  confidenceAreas: [
    'Rotator cuff anatomy',
    'Muscle roles (agonist/antagonist)',
    'Scapular force couples'
  ]
};

export default day03;
export { day03 };
