export const finalReviewData = {
  concepts: Array.from({ length: 100 }).map((_, i) => ({
    id: i + 1,
    term: `Concept ${i + 1}`,
    definition: `Detailed definition and explanation for ACE CPT Concept ${i + 1}.`,
    domain: ['Domain 1: Interviews and Assessments', 'Domain 2: Program Design and Implementation', 'Domain 3: Program Modification and Progression', 'Domain 4: Professional Conduct, Safety, and Risk Management'][i % 4]
  })),
  
  formulas: Array.from({ length: 15 }).map((_, i) => ({
    id: i + 1,
    name: `Formula ${i + 1}`,
    equation: `Variable A + Variable B = Outcome ${i + 1}`,
    application: `Used to calculate metric ${i + 1} during fitness assessments.`,
    example: `If A=10 and B=5, Outcome=15.`
  })),

  flowcharts: [
    {
      id: 1,
      title: 'Postural Assessment Flow',
      steps: ['Static Posture Analysis', 'Movement Screens (Overhead Squat)', 'Flexibility Testing', 'Core Function'],
      description: 'Step-by-step guide to conducting a postural assessment.'
    },
    {
      id: 2,
      title: 'Cardiorespiratory Training Progression (ACE IFT Model)',
      steps: ['Base Training', 'Fitness Training', 'Performance Training'],
      description: 'The three phases of cardiorespiratory training in the ACE IFT Model.'
    }
  ],

  populationCharts: Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    population: `Special Population ${i + 1}`,
    guidelines: `Specific exercise guidelines and contraindications for Population ${i + 1}.`,
    precautions: `Precautions to take when training Population ${i + 1}.`
  })),

  testTraps: Array.from({ length: 25 }).map((_, i) => ({
    id: i + 1,
    trap: `Common Test Trap ${i + 1}`,
    explanation: `Why test takers often get this wrong and how to avoid the trap.`,
    concept: `Related Concept ${i + 1}`
  })),

  nightBeforeTips: Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    tip: `Night Before Tip ${i + 1}: Preparation and Relaxation`,
    description: `Actionable advice for the evening before the exam to ensure peak performance.`
  })),

  morningTips: Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    tip: `Morning Tip ${i + 1}: Exam Day Strategy`,
    description: `What to do on the morning of your ACE CPT exam to stay focused and energized.`
  })),

  paraBoost: [
    "You have put in the work, studied the material, and prepared yourself for this moment. Trust in your knowledge and your ability to apply it. The ACE CPT exam is a challenge, but it is one you are fully equipped to overcome. Take a deep breath and believe in yourself.",
    "Every hour of reading, every practice quiz, and every moment of doubt has led you here. You are ready to become a certified personal trainer and make a real difference in people's lives. Let your passion for fitness and helping others drive you through the final stretch of this exam.",
    "When you sit down to take the test, remember that you are not just answering questions; you are demonstrating your readiness to be a professional. Stay calm, read each question carefully, and rely on the solid foundation of knowledge you have built. You've got this!"
  ]
};
