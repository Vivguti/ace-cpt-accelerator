import type { StudyDay } from '@/types';

const day05: StudyDay = {
  dayNumber: 5,
  title: 'Biomechanics & Planes of Motion in Depth',
  week: 1,
  subtitle: 'The physics of human movement and exercise execution',
  estimatedMinutes: 120,
  topics: ['Levers in the Body', 'Anatomical Pulley Systems', 'Torque and Moment Arms', 'Newton\'s Laws', 'Center of Gravity', 'Force Vectors'],
  objectives: [
    'Identify and differentiate between the three classes of levers in the human body',
    'Explain the concept of torque and how moment arms affect exercise difficulty',
    'Apply Newton\'s three laws of motion to exercise analysis',
    'Understand how center of gravity and base of support impact balance and stability'
  ],
  keyTerms: [
    {
      term: 'Mechanical advantage',
      definition: 'Mechanical advantage is a measure of the force amplification achieved by using a tool, mechanical device, or machine system. In the human body, it refers to the ratio of the moment arm through which an applied force acts to that through which a resistive force acts. A mechanical advantage greater than 1.0 allows the applied (muscle) force to be less than the resistive force to produce an equal amount of torque. Most muscles operate at a mechanical disadvantage (< 1.0), meaning they must generate much more force than the weight they are lifting.'
    },
    {
      term: 'Torque',
      definition: 'Torque is the rotational equivalent of linear force; it is the measure of how much a force acting on an object causes that object to rotate. In biomechanics, torque is calculated by multiplying the force applied (e.g., the weight of a dumbbell) by the moment arm (the perpendicular distance from the axis of rotation to the line of action of the force). Understanding torque is crucial because muscles produce movement by creating torque at joints.'
    },
    {
      term: 'Moment arm',
      definition: 'The moment arm (or lever arm) is the perpendicular distance from the axis of rotation (the joint) to the line of action of the force. In a bicep curl, as you lift the dumbbell, the horizontal distance between the dumbbell and your elbow changes. When the forearm is parallel to the floor (90 degrees), the moment arm is longest, creating the greatest torque and making the exercise feel hardest at that specific point in the range of motion.'
    },
    {
      term: 'Center of Gravity (COG)',
      definition: 'The center of gravity (or center of mass) is the hypothetical point around which the mass of a body is evenly distributed in all directions. In a normal standing adult, it is typically located slightly anterior to the second sacral vertebra. The COG shifts dynamically depending on body position. Maintaining the COG over the base of support is the fundamental requirement for balance and stability.'
    },
    {
      term: 'Base of support',
      definition: 'The base of support is the two-dimensional area bound by the outermost regions of contact between a body and the support surface. For a person standing, it is the area between and including the feet. A wider base of support (e.g., standing with feet shoulder-width apart vs. feet together) increases stability, making it harder for an external force to push the center of gravity outside the base.'
    },
    {
      term: 'Ground reaction force',
      definition: 'According to Newton\'s third law, for every action, there is an equal and opposite reaction. Ground reaction force is the force exerted by the ground on a body in contact with it. When a person steps on the ground, they exert a force downward; the ground exerts an equal force upward. This force is what propels a person forward or upward during activities like running or jumping.'
    }
  ],
  lessons: [
    {
      id: 'day05-lesson01',
      title: 'Biomechanics and Physics of Exercise',
      estimatedMinutes: 60,
      sections: [
        {
          type: 'text',
          title: 'Lever Systems in the Body',
          content: 'A lever system consists of three components: a fulcrum (axis of rotation/joint), an applied force (muscle contraction), and a resistive force (load/weight). The arrangement of these three determines the class of the lever.\n\nFirst-Class Lever: The fulcrum is located between the applied force and the resistive force (like a seesaw). Example: The head resting on the vertebral column (fulcrum), with neck muscles (force) holding up the weight of the head (load). Another example is the triceps extending the elbow.\n\nSecond-Class Lever: The resistive force (load) is between the fulcrum and the applied force (like a wheelbarrow). This arrangement always provides a mechanical advantage, meaning a smaller force can move a larger weight. Example: A standing calf raise. The ball of the foot is the fulcrum, the body weight is the load, and the calf muscles provide the force.\n\nThird-Class Lever: The applied force is between the fulcrum and the resistive force (like a pair of tweezers or a shovel). This is the most common lever in the human body. It operates at a mechanical disadvantage (requiring more muscle force than the load weight) but allows for greater speed and range of motion. Example: A bicep curl.'
        },
        {
          type: 'diagram',
          title: 'Lever Classes Diagrams',
          content: `flowchart TD
    A["📚 Key Concept"] --> B["Core Principle"]
    B --> C["Application"]
    C --> D["Outcome"]
    style A fill:#00d4aa,color:#000`
        },
        {
          type: 'text',
          title: 'Torque and Moment Arms',
          content: 'Why does a lateral raise feel so much heavier than a bicep curl with the same weight? The answer is torque and moment arms. Torque = Force x Moment Arm.\n\nWhen you hold a 10lb dumbbell straight out to the side (lateral raise), the perpendicular distance from the weight to your shoulder joint (the moment arm) is very long. This creates a massive amount of torque that your deltoid must overcome. If you bend your elbow to 90 degrees during the lateral raise, the moment arm is cut in half, significantly reducing the torque and making the exercise feel easier, even though the weight hasn\'t changed.\n\nUnderstanding this concept allows trainers to modify exercise intensity simply by altering body position, without ever changing the physical weight.'
        },
        {
          type: 'text',
          title: "Newton's Laws in Action",
          content: "Sir Isaac Newton's laws of motion are constantly at play in the gym.\n\n1st Law (Inertia): An object at rest stays at rest, and an object in motion stays in motion unless acted upon by an outside force. A heavy barbell on the floor wants to stay there. The trainer's job (as a spotter) or the client's job (as the lifter) is to provide the external force to overcome its inertia.\n\n2nd Law (Acceleration): Force = mass x acceleration. To lift a heavier weight (mass), you must produce more force. Furthermore, to move a weight faster (acceleration), you must also produce more force. This is the basis of power training.\n\n3rd Law (Action-Reaction): For every action, there is an equal and opposite reaction. When you perform a heavy back squat, your feet push hard into the floor (action). The floor pushes back against your feet with equal force (ground reaction force), which allows you to stand up."
        },
        {
          type: 'text',
          title: 'Center of Gravity and Base of Support',
          content: 'Stability is the ability to maintain balance. The two main factors influencing stability are the Center of Gravity (COG) and the Base of Support (BOS). \n\nFor an object to be stable, its COG must fall within its BOS. If you stand with your feet tight together, your BOS is very narrow. A slight push will move your COG outside the BOS, and you will lose balance. If you take a wide sumo stance, your BOS increases significantly, making you much more stable.\n\nFurthermore, lowering the COG increases stability. An athlete naturally bends their knees and drops their hips when preparing for contact because it lowers their COG closer to the BOS. Trainers must consider these factors, especially when working with pregnant clients (whose COG shifts forward) or obese clients.'
        },
        {
          type: 'text',
          title: 'Kinematics vs Kinetics',
          content: 'Kinematics is the study of motion itself—the form, pattern, or sequence of movement without regard for the forces that produce it. When a trainer says, "keep your back straight and push your knees out," they are cueing kinematics.\n\nKinetics is the study of the forces that cause or result from motion. Ground reaction forces, muscle torques, and joint compression are kinetic factors. While trainers observe kinematics, they manipulate kinetics (adding weight, changing resistance bands) to drive physiological change.'
        },
        {
          type: 'text',
          title: 'Mnemonic & Client Example',
          content: 'Mnemonic for Lever Types: "FLE" - 1, 2, 3.\n1st class: Fulcrum in middle.\n2nd class: Load in middle.\n3rd class: Effort (Force) in middle.\n\nClient Example: Analyzing the Deadlift\nTrainer\'s Thought Process: \n1. Base of support: I want the client\'s feet shoulder-width apart to create a solid BOS.\n2. Center of Gravity: The barbell must stay close to the shins and travel in a straight vertical line directly over the mid-foot (the center of the BOS). If the bar drifts forward, the moment arm on the lower back increases exponentially, creating dangerous torque.\n3. Newton\'s 3rd Law: I cue the client to "push the floor away" with their feet (action) to utilize the ground reaction force (reaction) rather than just "pulling" the bar with their back.'
        }
      ]
    }
  ],
  flashcardIds: ['fc_day05_001', 'fc_day05_002', 'fc_day05_003'],
  questionIds: ['q_day05_001', 'q_day05_002'],
  reflectionPrompt: 'Try doing a lateral raise with straight arms, then with arms bent at 90 degrees. Can you feel how changing the moment arm alters the required muscle force?',
  checklist: [
    'Read lesson content',
    'Review key terms',
    'Memorize the FLE mnemonic for levers',
    'Understand how moment arms affect torque'
  ],
  confidenceAreas: [
    'Lever systems',
    'Torque mechanics',
    'Center of gravity principles'
  ]
};

export default day05;
export { day05 };
