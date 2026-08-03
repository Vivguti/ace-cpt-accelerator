import type { StudyDay } from '@/types';

const day30: StudyDay = {
  dayNumber: 30,
  title: 'Final Review & Exam Readiness',
  week: 4,
  subtitle: 'The Finish Line',
  estimatedMinutes: 120,
  topics: ['Top 50 Must-Know Concepts', 'Formula Quick Reference', 'Risk Stratification Flowchart', 'Exam Day Checklists'],
  objectives: [
    'Review the 50 highest-yield concepts for the ACE-CPT exam.',
    'Consolidate knowledge of essential formulas.',
    'Prepare logistically and mentally for exam day.'
  ],
  keyTerms: [],
  lessons: [
    {
      id: 'd30_l1',
      title: 'Top 50 Must-Know Concepts',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
*(A summary checklist of high-yield facts)*
1. **Sagittal Plane:** Flexion/Extension.
2. **Frontal Plane:** Abduction/Adduction.
3. **Transverse Plane:** Rotation.
4. **Agonist:** Prime mover.
5. **Antagonist:** Opposing muscle.
6. **Synergist:** Assisting muscle.
7. **ATP-PC System:** 0-10 seconds, high intensity.
8. **Glycolysis:** 10s-2 mins, moderate-high intensity.
9. **Oxidative System:** >2 mins, endurance.
10. **Type I Fibers:** Slow-twitch, endurance.
11. **Type II Fibers:** Fast-twitch, power/strength.
12. **Cardiac Output (Q):** HR x Stroke Volume.
13. **Systolic BP:** Contraction phase (top number).
14. **Diastolic BP:** Relaxation phase (bottom number).
15. **Normal BP:** <120/80.
16. **Lordosis:** Anterior pelvic tilt (tight hip flexors).
17. **Kyphosis:** Rounding of thoracic spine (tight chest).
18. **Scoliosis:** Lateral spinal curvature.
19. **Autogenic Inhibition:** GTO senses tension, relaxes muscle (static stretching).
20. **Reciprocal Inhibition:** Contracting agonist relaxes antagonist.
21. **Transtheoretical Model:** Precontemplation, Contemplation, Preparation, Action, Maintenance.
22. **SMART Goals:** Specific, Measurable, Attainable, Relevant, Time-bound.
23. **OARS:** Open-ended, Affirmations, Reflections, Summaries.
24. **Right Atrium/Ventricle:** Pumps deoxygenated blood to lungs.
25. **Left Atrium/Ventricle:** Pumps oxygenated blood to body.
26. **ACE IFT Base Training:** Aerobic base, talk test.
27. **ACE IFT Fitness Training:** VT1 to VT2 focus.
28. **ACE IFT Performance Training:** Anaerobic power, >VT2.
29. **Functional Training:** Posture and joint stability/mobility.
30. **Movement Training:** 5 primary movements (bend/lift, single-leg, push, pull, rotate).
31. **Load/Speed Training:** Strength, power, agility, plyometrics.
32. **Carbs:** 4 cal/g.
33. **Protein:** 4 cal/g.
34. **Fat:** 9 cal/g.
35. **Beta-blockers:** Lower HR; use RPE.
36. **Hypoglycemia:** <70 mg/dL; use 15-15 rule.
37. **Pregnancy:** No supine exercise after 1st trimester.
38. **Youth:** Safe to lift, avoid 1RM/growth plate stress.
39. **Osteoporosis:** Weight-bearing exercise, avoid high impact.
40. **Sarcopenia:** Age-related muscle loss.
41. **McGill's Big 3:** Curl-up, Side plank, Bird dog.
42. **Scope of Practice:** Do not diagnose or prescribe.
43. **Negligence:** Duty, Breach, Causation, Harm.
44. **EAP:** Emergency Action Plan.
45. **SOAP Notes:** Subjective, Objective, Assessment, Plan.
46. **Valsalva Maneuver:** Breath holding, dangerous for HTN.
47. **Heat Stroke:** Hot, dry skin, medical emergency.
48. **BMI Overweight:** 25.0 - 29.9.
49. **VT1:** Talk test becomes slightly challenging.
50. **VT2:** Talk test is impossible; high intensity.
      `
        }
      ]
    },
    {
      id: 'd30_l2',
      title: 'Formula Quick Reference',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### Cardiac Output (Q)
$$ Q = HR \\times SV $$
*(Heart Rate $\\times$ Stroke Volume)*

### VO2 (Fick Equation)
$$ VO_2 = Q \\times (a-vO_2 \\text{ difference}) $$
*(Cardiac Output $\\times$ arteriovenous oxygen difference)*

### Target Heart Rate (Karvonen Method)
$$ THR = ((HR_{max} - HR_{rest}) \\times \\%\\text{Intensity}) + HR_{rest} $$

### Estimated Max Heart Rate
$$ HR_{max} = 208 - (0.7 \\times \\text{Age}) $$

### Body Mass Index (BMI)
$$ BMI = \\frac{\\text{Weight (kg)}}{\\text{Height (m)}^2} $$

### Metabolic Equivalent (MET)
$$ 1 \\text{ MET} = 3.5 \\text{ ml } O_2 / \\text{kg} / \\text{min} $$

### Epley 1RM Estimate
$$ 1RM = \\text{Weight} \\times (1 + \\frac{\\text{Reps}}{30}) $$
      `
        }
      ]
    },
    {
      id: 'd30_l3',
      title: 'Risk Stratification Flowchart',
      estimatedMinutes: 45,
      sections: [
        {
          type: 'diagram',
          content: `flowchart TD
    A["📚 Key Concept"] --> B["Core Principle"]
    B --> C["Application"]
    C --> D["Outcome"]
    style A fill:#00d4aa,color:#000`
        }
      ]
    },
    {
      id: 'd30_l4',
      title: 'Exam Day Checklists',
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
### The Night-Before Checklist
1. [ ] Lay out your valid, unexpired government-issued Photo ID.
2. [ ] Confirm the exact Pearson VUE testing center address and your appointment time.
3. [ ] Plan your driving route (account for morning traffic).
4. [ ] Eat a healthy, balanced dinner.
5. [ ] Pack a water bottle and a small snack (to eat before you go in).
6. [ ] Review the Top 50 Concepts list one last time.
7. [ ] NO late-night cramming. Close the books by 8 PM.
8. [ ] Do a 10-minute relaxation or breathing exercise.
9. [ ] Set TWO alarms.
10. [ ] Get at least 8 hours of sleep.

### The Morning-Of Checklist
1. [ ] Wake up on the first alarm.
2. [ ] Eat a solid breakfast (protein + complex carbs for sustained energy).
3. [ ] Double-check you have your Photo ID in your pocket/purse.
4. [ ] Leave early to arrive 30 minutes before your appointment.
5. [ ] Listen to music or a podcast that puts you in a positive, confident mood.
6. [ ] Avoid drinking excessive caffeine right before (you don't want to be jittery).
7. [ ] Use the restroom before checking in.
8. [ ] Remember the testing strategies (process of elimination, read carefully).
9. [ ] Take a deep breath before hitting "Start".
10. [ ] Trust your preparation.
      `
        }
      ]
    },
    {
      id: 'd30_l5',
      title: "You've Got This",
      estimatedMinutes: 45,
      sections: [
        {
          type: "text",
          content: `
Take a moment to recognize what you have accomplished over the last 30 days. You didn't just passively read; you immersed yourself in anatomy, biomechanics, exercise physiology, behavior change, and program design. You've tackled the complexities of human movement, learned how to safely adapt exercises for special populations, and mastered the professional standards required to protect both yourself and your future clients.

The exam in front of you is not a test of your worth, nor is it a trick designed to make you fail. It is simply an opportunity to celebrate and validate the knowledge you have worked so hard to acquire. You are prepared. You know the "Trainer Answer." You understand the ACE IFT Model and the nuances of the coaching relationship.

*"Success is the sum of small efforts, repeated day in and day out."* 
You have put in the daily effort. Now, walk into that testing center with your head held high, read the questions carefully, trust your gut, and go claim your certification.

**You have completed the ACE-CPT 30-Day Exam Accelerator. All 30 days. You are ready.**
      `
        }
      ]
    }
  ],
  flashcardIds: [],
  questionIds: [],
  reflectionPrompt: 'Take a deep breath. You are ready. Write down one promise you make to yourself as a future ACE Certified Personal Trainer.',
  checklist: [
    'Review the Top 50 Concepts.',
    'Complete the Night-Before Checklist.',
    'Get a good night\'s sleep.'
  ],
  confidenceAreas: ['Everything', 'Ready for Exam']
};

export default day30;
export { day30 };
