import type { StudyDay } from '@/types';

const day07: StudyDay = {
  dayNumber: 7,
  title: 'Week 1 Review & Spaced Repetition',
  week: 1,
  subtitle: 'Consolidating knowledge from the foundations of human movement',
  estimatedMinutes: 90,
  topics: ['Week 1 Summary', 'Key Formulas', 'Self-Assessment', 'Spaced Repetition Strategy'],
  objectives: [
    'Review and consolidate critical concepts from Days 1-6',
    'Assess retention of key anatomical and physiological principles',
    'Understand how to effectively use spaced repetition for long-term memory',
    'Prepare for Week 2 content'
  ],
  keyTerms: [],
  lessons: [
    {
      id: 'day07-lesson01',
      title: 'Week 1 Comprehensive Review',
      estimatedMinutes: 60,
      sections: [
        {
          type: 'text',
          title: 'Week in Review',
          content: 'Day 1 introduced the ACE IFT Model, the central framework for programming. We learned that the model consists of Cardiorespiratory and Muscular Training, each with four phases. Phase 1 focuses on building an aerobic base and joint stability/mobility. Phase 2 introduces aerobic intervals and bodyweight movement patterns. Phase 3 moves to anaerobic endurance and external load training, while Phase 4 is reserved for anaerobic power and athletic performance. Understanding when and how to progress a client through these phases is the core of the ACE-CPT exam.\n\nDay 2 dove into the skeletal system and biomechanics, emphasizing the three planes of motion: sagittal (flexion/extension), frontal (abduction/adduction), and transverse (rotation). We learned the difference between osteokinematics (visible bone movement) and arthrokinematics (invisible joint surface movement), realizing that healthy joint gliding is required for proper exercise form. We also covered the types of synovial joints, focusing on hinges and ball-and-sockets.\n\nDay 3 focused on upper body muscular anatomy. We explored the concept of muscle roles: prime movers (agonists), opposing muscles (antagonists), assisters (synergists), and fixators (stabilizers). A major focus was the rotator cuff (SITS muscles) and its crucial role in stabilizing the highly mobile shoulder joint. We also examined scapulohumeral rhythm and how force couples (like the upper trap, lower trap, and serratus anterior) work together to produce smooth movement.\n\nDay 4 moved to the powerhouse of the body: the lower body and core. We analyzed the gluteal complex, tight hip flexors (iliopsoas), and the biarticular nature of the hamstrings and gastrocnemius. In the core, we differentiated between deep, local stabilizers (like the TVA and multifidus) that protect the spine, and superficial, global stabilizers (like the rectus abdominis) that produce trunk movement.\n\nDay 5 broke down the physics of exercise. We learned about the three classes of levers, noting that most human joints operate as third-class levers at a mechanical disadvantage. We explored the concept of torque and how manipulating the moment arm (e.g., bending an elbow during a lateral raise) directly impacts the difficulty of an exercise. Finally, we applied Newton\'s laws of motion to lifting mechanics.\n\nDay 6 wrapped up the week with cardiovascular physiology. We traced the path of blood through the four chambers of the heart and followed the electrical conduction system from the SA node down to the Purkinje fibers. We broke down the components of Cardiac Output (HR x SV) and learned the Fick equation (VO2 = CO x a-vO2 diff), understanding how chronic aerobic training leads to adaptations like bradycardia and increased stroke volume.'
        },
        {
          type: 'table',
          title: 'Key Formulas and Relationships Reference',
          content: `| WEEK 1 QUICK REFERENCE |
| --- |
| CARDIAC OUTPUT (CO) = Heart Rate x Stroke Vol. |
| FICK EQUATION (VO2) = CO x (a-vO2 difference) |
| BLOOD PRESSURE = Cardiac Output x Resistance |
| TORQUE = Force (Weight) x Moment Arm |
| PLANES & ACTIONS: |
| Sagittal Plane: Flexion / Extension |
| Frontal Plane: Abduction / Adduction |
| Transverse Plane: Internal / External Rotation |`
        },
        {
          type: 'text',
          title: 'Top 20 Most Testable Facts from Week 1',
          content: '1. Phase 1 of Muscular Training is Stability and Mobility.\n2. Phase 2 of Muscular Training is Movement Training (bodyweight patterns).\n3. The sagittal plane divides the body left/right (flexion/extension).\n4. The frontal plane divides the body front/back (abduction/adduction).\n5. The transverse plane divides the body top/bottom (rotation).\n6. Osteokinematics is bone movement; arthrokinematics is joint surface movement.\n7. The Agonist is the prime mover; the Antagonist opposes it.\n8. The SITS muscles (Rotator Cuff) are Supraspinatus, Infraspinatus, Teres minor, Subscapularis.\n9. The Trapezius and Serratus Anterior form a force couple for scapular upward rotation.\n10. The Iliopsoas is the primary hip flexor and is often tight from sitting.\n11. The Hamstrings and Gastrocnemius are biarticular (cross two joints).\n12. The Transverse Abdominis (TVA) is a deep local stabilizer that increases intra-abdominal pressure.\n13. Most human joints are 3rd class levers (operating at a mechanical disadvantage).\n14. Torque increases as the moment arm lengthens.\n15. The right ventricle pumps to the lungs; the left ventricle pumps to the body.\n16. The SA Node is the heart\'s natural pacemaker.\n17. Stroke Volume is affected by Preload, Contractility, and Afterload.\n18. The Fick Equation determines VO2 max (delivery and extraction).\n19. Chronic aerobic training increases stroke volume and decreases resting heart rate.\n20. You must assess and correct posture (Phase 1) before loading movement patterns (Phase 3).'
        },
        {
          type: 'text',
          title: 'Self-Assessment Quiz',
          content: 'Q1: What are the four phases of the Muscular Training component in the ACE IFT Model?\nA1: 1) Stability and Mobility, 2) Movement, 3) Load, 4) Performance.\n\nQ2: An exercise involving lateral shoulder raises occurs in which plane of motion?\nA2: Frontal plane.\n\nQ3: Name the four muscles of the rotator cuff.\nA3: Supraspinatus, Infraspinatus, Teres minor, Subscapularis.\n\nQ4: What is the primary difference between a local core stabilizer and a global core stabilizer?\nA4: Local stabilizers are deep and provide segmental spinal stability without gross movement (e.g., TVA). Global stabilizers are superficial and produce observable trunk movement (e.g., rectus abdominis).\n\nQ5: Which muscle is the primary hip extensor?\nA5: Gluteus maximus.\n\nQ6: Give an example of a 2nd class lever in the human body.\nA6: A standing calf raise (plantarflexion), where the toes act as the fulcrum, the bodyweight is the load, and the calves provide the force.\n\nQ7: If a client\'s resting heart rate is very low but their cardiac output is normal, what does this indicate about their stroke volume?\nA7: It indicates a high stroke volume, typical of a well-trained endurance athlete.\n\nQ8: What does the a-vO2 difference measure in the Fick equation?\nA8: It measures the amount of oxygen extracted from the blood by the tissues (muscles).\n\nQ9: What happens to the moment arm (and therefore torque) when you bend your elbows 90 degrees during a lateral raise?\nA9: The moment arm decreases, reducing the torque required by the deltoids to lift the weight.\n\nQ10: During a bicep curl, the triceps act in what specific muscle role?\nA10: Antagonist.'
        },
        {
          type: 'text',
          title: 'Spaced Repetition Strategy',
          content: 'You have just consumed a massive amount of information. If you do not review it, the "forgetting curve" dictates you will lose most of it within days. Spaced repetition is the solution. \n\nUse the provided flashcards daily. The system will show you cards you struggle with more frequently, and cards you know well less frequently. Do not just look at the card and think, "Yeah, I know that." Force yourself to say the answer out loud or write it down before flipping the card. This active recall is what strengthens neural pathways and solidifies long-term memory.'
        },
        {
          type: 'text',
          title: 'Preview of Week 2',
          content: 'Next week, we move from the foundational sciences into application. We will dive into the ACE Integrated Fitness Training (IFT) Model in much greater detail. We will cover client interviews, cardiovascular assessments, postural assessments (like the overhead squat), and how to interpret these findings to build safe, effective, and individualized exercise programs. Get ready to put the theory into practice!'
        }
      ]
    }
  ],
  flashcardIds: [],
  questionIds: ['q_review_001', 'q_review_002', 'q_review_003', 'q_review_004', 'q_review_005'],
  reflectionPrompt: 'Look back at your goals for taking this exam. How do you feel after completing Week 1? What area of science was the most challenging for you, and how will you ensure you master it?',
  checklist: [
    'Read all Week 1 review material',
    'Complete the 10-question self-assessment',
    'Review all flashcards from Days 1-6',
    'Take a well-deserved rest day!'
  ],
  confidenceAreas: [
    'Comprehensive Week 1 retention',
    'Application of foundational sciences',
    'Exam readiness for Domain 1 basics'
  ]
};

export default day07;
export { day07 };
