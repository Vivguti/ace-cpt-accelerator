import type { StudyDay } from '@/types';

const day01: StudyDay = {
  dayNumber: 1,
  title: 'The ACE IFT Model & Exam Overview',
  week: 1,
  subtitle: 'Your roadmap to certification success',
  estimatedMinutes: 90,
  topics: ['ACE IFT Model', 'Exam Blueprint', '30-Day Plan'],
  objectives: [
    'Describe the four phases of the ACE IFT Model',
    'Explain the differences between cardiorespiratory and resistance training phases',
    'Understand the structure of the ACE-CPT exam',
    'Outline the 30-day preparation strategy'
  ],
  keyTerms: [
    {
      term: 'IFT Model',
      definition: 'The ACE Integrated Fitness Training (IFT) Model is a comprehensive system for exercise programming that guides fitness professionals through the process of designing safe and effective programs. It provides a systematic approach to assessing, programming, and progressing clients based on their unique goals, abilities, and needs. The model is divided into two primary training components: Cardiorespiratory Training and Muscular Training, each consisting of four distinct phases. By utilizing this model, trainers can ensure a well-rounded and progressive fitness journey for every client, regardless of their starting point.'
    },
    {
      term: 'Phase 1 (Stability and Mobility Training)',
      definition: 'Phase 1 of the Muscular Training component focuses primarily on establishing proper postural stability and joint mobility. It aims to correct muscular imbalances and improve basic movement mechanics before introducing external loads. This foundational phase is crucial for preventing injuries and ensuring that clients have a solid physical base. Activities typically include stretching, core conditioning, and bodyweight exercises designed to enhance the body\'s structural integrity and movement efficiency.'
    },
    {
      term: 'Phase 2 (Movement Training)',
      definition: 'Phase 2 of the Muscular Training component builds upon the stability and mobility gained in Phase 1 by introducing the five primary movement patterns. These patterns include bend-and-lift, single-leg, pushing, pulling, and rotational movements. The goal here is to teach clients how to perform these foundational movements correctly using only their body weight as resistance. Once a client demonstrates proper form and control in these movements, they can safely progress to adding external loads in the subsequent phase.'
    },
    {
      term: 'Phase 3 (Load Training)',
      definition: 'Phase 3 is where traditional resistance training begins by applying external loads to the fundamental movement patterns established in Phase 2. The focus shifts toward achieving specific muscular adaptations such as muscular endurance, hypertrophy, and maximum strength, depending on the client\'s goals. Trainers use tools like dumbbells, barbells, kettlebells, and machines to provide the necessary stimulus for muscle growth and strength gains. Proper progression and periodization are key in this phase to ensure continuous improvement while minimizing the risk of overtraining.'
    },
    {
      term: 'Phase 4 (Performance Training)',
      definition: 'Phase 4 is the most advanced stage of the Muscular Training component, emphasizing power, speed, agility, and quickness (SAQ). This phase is typically reserved for clients with specific athletic or performance-related goals and requires a solid foundation of strength and movement mechanics. Training modalities often involve plyometrics, Olympic lifts, and high-intensity sport-specific drills. The objective is to enhance the rate of force production, allowing clients to generate maximal force in minimal time, which translates directly to improved athletic performance.'
    },
    {
      term: 'Scope of practice',
      definition: 'The scope of practice defines the legal and ethical boundaries within which a personal trainer is permitted to operate. It outlines the specific services, assessments, and guidance that a certified professional is qualified to provide based on their education and certification. For an ACE-CPT, this includes designing exercise programs, conducting fitness assessments, and providing general nutritional guidance. Crucially, it also dictates what a trainer cannot do, such as diagnosing medical conditions, prescribing diets or supplements, or providing physical therapy, which are reserved for other licensed healthcare professionals.'
    }
  ],
  lessons: [
    {
      id: 'day01-lesson01',
      title: 'Understanding the ACE IFT Model',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'text',
          title: 'What Is the ACE IFT Model?',
          content: 'The ACE Integrated Fitness Training (IFT) Model is a cornerstone of the ACE philosophy and a critical framework for personal trainers. It provides a systematic, comprehensive approach to designing exercise programs that cater to clients of all fitness levels and backgrounds. Rather than relying on a one-size-fits-all methodology, the IFT Model emphasizes personalized programming based on individual assessments, goals, and capabilities. \n\nThe model is divided into two main components: Cardiorespiratory Training and Muscular Training (formerly known as Resistance Training). Each of these components is further broken down into four progressive phases. This structure allows trainers to meet clients exactly where they are—whether they are sedentary individuals looking to improve daily function, or athletes aiming to enhance specific performance metrics.\n\nWhy does this matter? For a personal trainer, the IFT Model acts as a roadmap. It guides the decision-making process, ensuring that progressions are logical, safe, and effective. It helps trainers avoid common pitfalls, such as progressing a client to heavy lifting before they have established basic joint stability and movement mechanics. By adhering to the principles of the IFT Model, trainers can foster long-term adherence and success for their clients, ultimately elevating the standard of care in the fitness industry.'
        },
        {
          type: 'text',
          title: 'Cardiorespiratory Training Phases',
          content: 'The Cardiorespiratory Training component of the ACE IFT Model is designed to improve a client\'s aerobic capacity, endurance, and overall cardiovascular health. It progresses through four distinct phases, each building upon the physiological adaptations achieved in the previous one.\n\nPhase 1 focuses on building an aerobic base. This is for clients who are generally inactive or have very low fitness levels. The goal is simply to establish a consistent routine of moderate-intensity exercise, primarily keeping the heart rate below the First Ventilatory Threshold (VT1). Activities include brisk walking, light cycling, or swimming.\n\nPhase 2, Aerobic Efficiency Training, introduces intervals to improve the body\'s ability to utilize fat as a fuel source and increase aerobic endurance. In this phase, clients begin working just above VT1 for short periods, improving their overall efficiency during cardiovascular exertion.\n\nPhase 3 is Anaerobic Endurance Training. This phase is designed for clients who have specific endurance goals, such as completing a half marathon. Training involves sustained efforts between VT1 and the Second Ventilatory Threshold (VT2), pushing the body\'s ability to tolerate lactate accumulation and sustain higher intensities for longer durations.\n\nPhase 4, Anaerobic Power Training, is the pinnacle of cardiorespiratory fitness. It is geared towards athletes and highly fit individuals looking to maximize their speed and power. Training involves short, maximal efforts well above VT2, taxing the phosphagen and fast glycolytic energy systems.'
        },
        {
          type: 'table',
          title: 'IFT Model Overview',
          content: `| ACE IFT MODEL OVERVIEW |  |
| --- | --- |
| Cardiorespiratory | Muscular |
| Training Component | Training Component |
| Phase 4: | Phase 4: |
| Anaerobic Power | Performance |
| Phase 3: | Phase 3: |
| Anaerobic Endurance | Load |
| Phase 2: | Phase 2: |
| Aerobic Efficiency | Movement |
| Phase 1: | Phase 1: |
| Aerobic Base | Stability & Mobility |`
        },
        {
          type: 'text',
          title: 'Muscular Training Phases',
          content: 'The Muscular Training component is designed to improve muscular strength, endurance, and power, while simultaneously addressing postural issues and movement dysfunctions. Like the cardiorespiratory component, it consists of four progressive phases.\n\nPhase 1, Stability and Mobility Training, is the foundation. It aims to correct muscular imbalances and restore proper joint mechanics. This phase heavily emphasizes core function, balance, and flexibility, ensuring the body can support more demanding movements later on.\n\nPhase 2, Movement Training, introduces the five primary movement patterns: bend-and-lift, single-leg, pushing, pulling, and rotational movements. The focus is entirely on mastering bodyweight mechanics. Before a client can safely load a squat (bend-and-lift), they must first demonstrate flawless form using only their body weight.\n\nPhase 3, Load Training, is where traditional resistance training begins. External loads (dumbbells, barbells, machines) are applied to the movement patterns mastered in Phase 2. The specific variables (sets, reps, rest) are manipulated to achieve the client\'s goals, whether that\'s muscular endurance, hypertrophy, or maximum strength.\n\nPhase 4, Performance Training, targets power, speed, agility, and quickness. This phase focuses on the rate of force production, using modalities like plyometrics and Olympic lifting. It is crucial for clients looking to enhance athletic performance or those who have mastered Phase 3 and desire a new challenge.'
        },
        {
          type: 'text',
          title: 'The ACE-CPT Exam Blueprint',
          content: 'Understanding the structure of the ACE-CPT exam is just as important as knowing the material itself. The exam is administered by Pearson VUE and consists of 150 multiple-choice questions. You will have 3 hours to complete the test. A passing score is typically considered to be 500 out of a possible 800 points, though the exact passing threshold can vary slightly based on the difficulty of the specific test form you receive.\n\nThe exam is divided into four main content domains, each representing a crucial aspect of a personal trainer\'s role:\n\n1. Interviews and Assessments: This domain covers gathering client history, conducting physical assessments, and identifying potential risks. It tests your ability to gather accurate data to inform program design.\n2. Program Design and Implementation: This is the core of the exam, focusing on applying the IFT Model, selecting appropriate exercises, and structuring safe and effective workouts based on assessment data and client goals.\n3. Program Modification and Progression: This domain assesses your ability to adapt programs over time. It includes progressing clients through the IFT Model phases, modifying exercises for injuries or limitations, and ensuring continued physiological adaptation.\n4. Professional Conduct, Safety, and Risk Management: This domain covers the scope of practice, ethical guidelines, legal considerations, facility safety, and emergency response procedures.\n\nBy understanding these domains and their approximate weighting, you can focus your studies more effectively and approach the exam with confidence.'
        },
        {
          type: 'text',
          title: 'How to Use This 30-Day Course',
          content: 'This 30-day accelerator is designed to guide you systematically through the most critical concepts for the ACE-CPT exam. It is not meant to replace comprehensive study materials, but rather to distill the information into manageable, highly focused daily lessons. \n\nEach day, you will complete reading modules, review key terms, and test your knowledge with self-assessment questions. Consistency is key. Allocate dedicated time each day to work through the material without distractions. Utilize active learning strategies: don\'t just read the content, engage with it. Try to explain complex concepts in your own words, draw out diagrams from memory, and apply the principles to hypothetical client scenarios.\n\nMake use of the provided flashcards and spaced repetition strategies to reinforce your memory of essential facts. As you progress, pay close attention to areas where you feel less confident and revisit those topics. Remember, understanding the *why* behind the concepts (like why a specific assessment is used for a certain postural deviation) is more important than mere rote memorization. Trust the process, stay committed, and you will be well-prepared for exam day.'
        },
        {
          type: 'text',
          title: 'Mnemonic & Exam Tip',
          content: 'Mnemonic for the 4 Muscular Training Phases: "Some Monkeys Like Peanuts" (Stability/Mobility, Movement, Load, Performance).\n\nExam Tip: When answering questions about programming, always ask yourself: "Has this client mastered the previous phase?" The ACE exam frequently tests your understanding of progressive overload and proper sequencing. Never prescribe heavy lifting (Phase 3) if a client still struggles with bodyweight form (Phase 2).'
        },
        {
          type: 'text',
          title: 'Client Example: Sarah',
          content: 'Client Background: Sarah is a 45-year-old accountant who has been sedentary for the past 5 years. She wants to "get toned" and improve her overall health.\n\nTrainer\'s Thought Process: \n1. Cardiorespiratory: Since Sarah is sedentary, we start in Phase 1 (Aerobic Base). We will begin with 15-20 minutes of moderate walking, keeping her heart rate below VT1, gradually increasing the duration over several weeks.\n2. Muscular: We must start in Phase 1 (Stability and Mobility). Since she sits at a desk all day, she likely has tight hip flexors and a weak core. Our initial sessions will focus on core activation, stretching tight muscles, and basic stability exercises.\n3. Progression: Only after Sarah demonstrates adequate core strength and joint mobility will we move to Phase 2, where we will teach her how to squat, lunge, and push/pull using just her body weight. Rushing her to Phase 3 (Load Training) with dumbbells right now would significantly increase her risk of injury.'
        }
      ]
    }
  ],
  flashcardIds: ['fc_day01_001', 'fc_day01_002', 'fc_day01_003', 'fc_day01_004'],
  questionIds: ['q_day01_001', 'q_day01_002', 'q_day01_003'],
  reflectionPrompt: 'Think about your own fitness journey. Which phase of the ACE IFT Model (for both Cardiorespiratory and Muscular training) do you believe you are currently in? What specific assessments or indicators lead you to this conclusion?',
  checklist: [
    'Read lesson content',
    'Review key terms',
    'Memorize the 4 phases of the IFT Model',
    'Understand the 4 exam domains'
  ],
  confidenceAreas: [
    'IFT Model phases',
    'Exam blueprint domains',
    'Scope of practice'
  ]
};

export default day01;
export { day01 };
