export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  distractorExplanations: { optionIndex: number; text: string; }[];
  competency: 'professional-responsibilities';
  difficulty: 'easy' | 'medium' | 'hard';
  type: 'conceptual' | 'application' | 'scenario';
  tags: string[];
}

export const professionalResponsibilitiesQuestions: Question[] = [
  // CONCEPTUAL (10)
  {
    id: "q_professional_001",
    text: "Which of the following is strictly outside a personal trainer's scope of practice?",
    options: [
      "Providing basic education about macronutrients",
      "Designing a progressive resistance training program",
      "Recommending specific supplements to cure a deficiency",
      "Using skinfold calipers for body composition analysis"
    ],
    correctIndex: 2,
    explanation: "Personal trainers are not qualified to prescribe diets or recommend specific supplements to treat or cure conditions. This falls under the scope of a registered dietitian or medical professional. Trainers can only share general, evidence-based nutritional guidelines.",
    distractorExplanations: [
      { optionIndex: 0, text: "Basic nutritional education is within the scope of practice." },
      { optionIndex: 1, text: "Designing exercise programs is the primary role of a trainer." },
      { optionIndex: 3, text: "Body composition assessments are standard fitness evaluations within scope." }
    ],
    competency: "professional-responsibilities",
    difficulty: "easy",
    type: "conceptual",
    tags: ["scope-of-practice", "nutrition"]
  },
  {
    id: "q_professional_002",
    text: "What are the four essential elements required to establish a claim of negligence?",
    options: [
      "Duty, breach of duty, proximate cause, and damages",
      "Duty, violation, intent, and harm",
      "Contract, breach, causation, and injury",
      "Liability, breach, negligence, and damages"
    ],
    correctIndex: 0,
    explanation: "To prove negligence, a plaintiff must establish four elements: that the defendant owed a duty of care, that they breached that duty, that the breach was the proximate cause of the injury, and that actual damages occurred. Without all four, a negligence claim cannot succeed.",
    distractorExplanations: [
      { optionIndex: 1, text: "Intent is not a requirement for negligence; negligence is about failure to act reasonably, not intentional harm." },
      { optionIndex: 2, text: "Negligence is a tort, not necessarily dependent on a formal contract." },
      { optionIndex: 3, text: "Liability is the result of proven negligence, not an element of it." }
    ],
    competency: "professional-responsibilities",
    difficulty: "medium",
    type: "conceptual",
    tags: ["negligence", "legal"]
  },
  {
    id: "q_professional_003",
    text: "What is the primary difference between an informed consent form and a liability waiver?",
    options: [
      "Informed consent protects against negligence, while a waiver explains risks.",
      "Informed consent outlines the risks of participation, whereas a waiver releases the trainer from liability for ordinary negligence.",
      "Informed consent is legally binding in all states, but waivers are not.",
      "There is no difference; they are two terms for the exact same document."
    ],
    correctIndex: 1,
    explanation: "An informed consent document ensures the client understands the risks and benefits of the program, but it does not relinquish their right to sue. A liability waiver (or release) is a legal contract where the client gives up the right to sue the trainer for ordinary negligence.",
    distractorExplanations: [
      { optionIndex: 0, text: "This reverses the definitions. Informed consent explains risks, waivers protect against negligence claims." },
      { optionIndex: 2, text: "The legal enforceability of both varies by state, but waivers are generally scrutinized more strictly." },
      { optionIndex: 3, text: "They serve distinct legal purposes and should both be utilized." }
    ],
    competency: "professional-responsibilities",
    difficulty: "medium",
    type: "conceptual",
    tags: ["legal", "documentation"]
  },
  {
    id: "q_professional_004",
    text: "In the SOAP note acronym, what does the 'A' stand for?",
    options: [
      "Action",
      "Analysis",
      "Assessment",
      "Application"
    ],
    correctIndex: 2,
    explanation: "In SOAP notes, 'A' stands for Assessment. This section involves the trainer's professional interpretation of the Subjective (client's feelings/reports) and Objective (measurable data) information gathered during the session.",
    distractorExplanations: [
      { optionIndex: 0, text: "Action is not part of the standard SOAP acronym." },
      { optionIndex: 1, text: "While it involves analysis, the formal term is Assessment." },
      { optionIndex: 3, text: "Application is incorrect; the final step is Plan (P)." }
    ],
    competency: "professional-responsibilities",
    difficulty: "easy",
    type: "conceptual",
    tags: ["soap-notes", "documentation"]
  },
  {
    id: "q_professional_005",
    text: "Which of the following is a key component of a facility's Emergency Action Plan (EAP)?",
    options: [
      "Client payment schedules",
      "Locations of automated external defibrillators (AEDs)",
      "Detailed workout routines for injured clients",
      "Marketing strategies for CPR classes"
    ],
    correctIndex: 1,
    explanation: "An Emergency Action Plan must include specific details on how to handle medical emergencies, including the exact locations of all emergency equipment such as AEDs, first aid kits, and exits. It ensures a rapid and coordinated response to crises.",
    distractorExplanations: [
      { optionIndex: 0, text: "Payment schedules are administrative, not part of emergency protocols." },
      { optionIndex: 2, text: "Workout routines are programmatic, not emergency response related." },
      { optionIndex: 3, text: "Marketing has no place in an operational emergency response document." }
    ],
    competency: "professional-responsibilities",
    difficulty: "easy",
    type: "conceptual",
    tags: ["eap", "safety"]
  },
  {
    id: "q_professional_006",
    text: "According to professional ethics, how should a personal trainer handle client confidentiality?",
    options: [
      "Share progress details on social media as long as the last name is omitted.",
      "Discuss a client's health conditions with other gym members to crowdsource solutions.",
      "Maintain strict confidentiality of all client records and personal information unless required by law.",
      "Keep information confidential only if the client explicitly requests it."
    ],
    correctIndex: 2,
    explanation: "Trainers are bound by ethical guidelines to protect client confidentiality strictly. Personal, health, and fitness data must never be shared without explicit written consent, unless a legal mandate requires disclosure (like a court order).",
    distractorExplanations: [
      { optionIndex: 0, text: "Social media sharing without explicit consent is a breach of confidentiality, even if anonymized poorly." },
      { optionIndex: 1, text: "Discussing clients with other members is a severe ethical and professional violation." },
      { optionIndex: 3, text: "Confidentiality is the default expectation; it doesn't need to be specifically requested." }
    ],
    competency: "professional-responsibilities",
    difficulty: "easy",
    type: "conceptual",
    tags: ["ethics", "confidentiality"]
  },
  {
    id: "q_professional_007",
    text: "When is a medical referral absolutely necessary before beginning an exercise program?",
    options: [
      "When a client wants to lose more than 20 pounds.",
      "When a client presents with a known cardiovascular disease and is symptomatic.",
      "When a client has never exercised before.",
      "When a client reports feeling sore after their last workout."
    ],
    correctIndex: 1,
    explanation: "According to risk stratification guidelines, individuals with known cardiovascular, metabolic, or renal disease who are experiencing signs or symptoms must obtain medical clearance before starting or progressing an exercise program.",
    distractorExplanations: [
      { optionIndex: 0, text: "Weight loss goals alone do not require medical clearance unless accompanied by high-risk symptoms." },
      { optionIndex: 2, text: "Sedentary individuals can start light-to-moderate exercise without clearance if asymptomatic." },
      { optionIndex: 3, text: "Delayed onset muscle soreness is normal and does not require medical referral." }
    ],
    competency: "professional-responsibilities",
    difficulty: "medium",
    type: "conceptual",
    tags: ["referral", "safety"]
  },
  {
    id: "q_professional_008",
    text: "What is the primary purpose of maintaining thorough client documentation?",
    options: [
      "To guarantee the trainer gets paid on time.",
      "To provide a defense against potential negligence claims and track client progress.",
      "To share with other trainers to compare client performances.",
      "To meet the requirements of local tax authorities."
    ],
    correctIndex: 1,
    explanation: "Accurate and detailed documentation (like informed consent, waivers, assessments, and SOAP notes) is a trainer's best defense in a liability lawsuit. It proves that the trainer acted professionally, followed standards of care, and logically progressed the client.",
    distractorExplanations: [
      { optionIndex: 0, text: "While billing records matter, health and fitness documentation is primarily for legal protection and programming." },
      { optionIndex: 2, text: "Sharing client details without consent violates confidentiality." },
      { optionIndex: 3, text: "Tax authorities do not require health or fitness progress notes." }
    ],
    competency: "professional-responsibilities",
    difficulty: "medium",
    type: "conceptual",
    tags: ["documentation", "legal"]
  },
  {
    id: "q_professional_009",
    text: "Which of the following is a classic sign of heat stroke, requiring immediate emergency medical intervention?",
    options: [
      "Profuse sweating and pale, clammy skin",
      "Muscle spasms in the calves",
      "Hot, dry skin and an altered mental state",
      "Mild dizziness that resolves with water"
    ],
    correctIndex: 2,
    explanation: "Heat stroke is a life-threatening emergency characterized by a failure of the body's cooling mechanisms. Classic signs include a very high core temperature, hot and often dry/red skin (sweating may stop), and central nervous system dysfunction like confusion or unconsciousness.",
    distractorExplanations: [
      { optionIndex: 0, text: "These are symptoms of heat exhaustion, which is serious but precedes heat stroke." },
      { optionIndex: 1, text: "Muscle spasms indicate heat cramps, the mildest form of heat illness." },
      { optionIndex: 3, text: "Mild, resolving dizziness is likely mild dehydration, not heat stroke." }
    ],
    competency: "professional-responsibilities",
    difficulty: "hard",
    type: "conceptual",
    tags: ["heat-illness", "safety", "eap"]
  },
  {
    id: "q_professional_010",
    text: "Which action constitutes a clear violation of professional boundaries between a trainer and a client?",
    options: [
      "Attending a client's amateur sporting event to show support.",
      "Entering into a romantic and sexual relationship with an active client.",
      "Adjusting a client's posture using proper tactile cueing.",
      "Listening to a client vent about a stressful day at work for 5 minutes."
    ],
    correctIndex: 1,
    explanation: "Engaging in intimate, romantic, or sexual relationships with active clients creates a massive conflict of interest, compromises objective professional judgment, and is a severe violation of professional codes of ethics.",
    distractorExplanations: [
      { optionIndex: 0, text: "Occasional supportive attendance at public events is generally acceptable if boundaries are maintained." },
      { optionIndex: 2, text: "Appropriate, consented tactile cueing is a standard instructional technique." },
      { optionIndex: 3, text: "Briefly listening to stress is normal rapport-building, provided the trainer doesn't act as a psychologist." }
    ],
    competency: "professional-responsibilities",
    difficulty: "easy",
    type: "conceptual",
    tags: ["ethics", "boundaries"]
  },

  // APPLICATION (10)
  {
    id: "q_professional_011",
    text: "A client complains of sharp, shooting pain in their lower back during deadlifts. How should the trainer apply their scope of practice?",
    options: [
      "Perform a diagnostic test to check for a herniated disc.",
      "Recommend a specific foam rolling routine to fix the pinched nerve.",
      "Stop the exercise, assess the pain, and refer the client to a medical professional.",
      "Lower the weight and tell the client to push through the discomfort."
    ],
    correctIndex: 2,
    explanation: "Diagnosing injuries or treating pain is outside a trainer's scope. The appropriate action is to cease the aggravating activity immediately, document the incident, and refer the client to a qualified healthcare provider for proper diagnosis and treatment.",
    distractorExplanations: [
      { optionIndex: 0, text: "Trainers cannot diagnose medical conditions like herniated discs." },
      { optionIndex: 1, text: "Prescribing a routine to 'fix' an undiagnosed nerve issue is practicing physical therapy without a license." },
      { optionIndex: 3, text: "Pushing through sharp, shooting pain can cause severe injury and constitutes negligence." }
    ],
    competency: "professional-responsibilities",
    difficulty: "medium",
    type: "application",
    tags: ["scope-of-practice", "safety"]
  },
  {
    id: "q_professional_012",
    text: "A trainer fails to spot a client during a heavy bench press, resulting in the client dropping the bar and fracturing ribs. Which legal concept best applies?",
    options: [
      "Contributory negligence",
      "Breach of duty (Negligence)",
      "Breach of contract",
      "Assumption of risk"
    ],
    correctIndex: 1,
    explanation: "The trainer owed a duty to provide a safe environment (spotting heavy lifts). By failing to spot, the trainer breached that duty, directly causing the injury (damages). This fits the definition of negligence.",
    distractorExplanations: [
      { optionIndex: 0, text: "Contributory negligence implies the client was at fault, but the trainer's failure to spot is the primary issue here." },
      { optionIndex: 2, text: "This is a tort (negligence) issue involving personal injury, not just a broken business contract." },
      { optionIndex: 3, text: "Clients assume inherent risks, but dropping a bar due to lack of a required spotter is not an assumed risk of properly supervised training." }
    ],
    competency: "professional-responsibilities",
    difficulty: "medium",
    type: "application",
    tags: ["negligence", "legal"]
  },
  {
    id: "q_professional_013",
    text: "You are setting up a new independent training business. Which documents must you have every client sign before their first physical assessment?",
    options: [
      "A PAR-Q+ and an informed consent/liability waiver",
      "A medical clearance form from their doctor",
      "A dietary habits questionnaire and a contract",
      "A HIPAA release and a SOAP note"
    ],
    correctIndex: 0,
    explanation: "Before any physical activity, clients must complete a health screening tool (like the PAR-Q+) to identify risk factors, and sign informed consent and liability waivers to protect the trainer legally.",
    distractorExplanations: [
      { optionIndex: 1, text: "Medical clearance is only required if the screening identifies specific high-risk conditions, not for every single client." },
      { optionIndex: 2, text: "Dietary questionnaires are optional intake forms, not strict legal/safety prerequisites for physical assessments." },
      { optionIndex: 3, text: "SOAP notes are written by the trainer after sessions; HIPAA applies to healthcare providers, not typically independent trainers." }
    ],
    competency: "professional-responsibilities",
    difficulty: "easy",
    type: "application",
    tags: ["documentation", "screening"]
  },
  {
    id: "q_professional_014",
    text: "A client tells you they have been feeling unusually fatigued and stressed at work. In a SOAP note, where does this information go?",
    options: [
      "Subjective (S)",
      "Objective (O)",
      "Assessment (A)",
      "Plan (P)"
    ],
    correctIndex: 0,
    explanation: "The Subjective (S) section of a SOAP note is for information provided by the client, such as their feelings, symptoms, stress levels, and self-reported diet or sleep patterns. It is their personal perspective.",
    distractorExplanations: [
      { optionIndex: 1, text: "Objective is for measurable data collected by the trainer, like heart rate or weight lifted." },
      { optionIndex: 2, text: "Assessment is the trainer's professional evaluation of how the client is doing based on S and O." },
      { optionIndex: 3, text: "Plan outlines future workouts and modifications." }
    ],
    competency: "professional-responsibilities",
    difficulty: "medium",
    type: "application",
    tags: ["soap-notes", "documentation"]
  },
  {
    id: "q_professional_015",
    text: "During an outdoor boot camp, a participant collapses and is unresponsive. Applying an EAP, what is the very first step?",
    options: [
      "Check the client's pulse for 60 seconds.",
      "Call emergency medical services (911) and direct someone to get an AED.",
      "Begin chest compressions immediately without checking surroundings.",
      "Drag the client to the shade and offer them water."
    ],
    correctIndex: 1,
    explanation: "Activating the Emergency Medical System (calling 911) and retrieving an AED are the most critical first steps in the chain of survival for an unresponsive person. Delaying this to do other tasks drastically reduces survival chances.",
    distractorExplanations: [
      { optionIndex: 0, text: "Pulse checks should take no more than 10 seconds; 60 seconds wastes vital time." },
      { optionIndex: 2, text: "You must first ensure the scene is safe and activate EMS before beginning CPR." },
      { optionIndex: 3, text: "You never offer water to an unresponsive person due to choking hazards, and dragging them could worsen spine injuries." }
    ],
    competency: "professional-responsibilities",
    difficulty: "medium",
    type: "application",
    tags: ["eap", "safety", "emergency"]
  },
  {
    id: "q_professional_016",
    text: "A client asks you to design a meal plan to help them manage their newly diagnosed Type 2 diabetes. How should you respond?",
    options: [
      "Create a low-carb meal plan and monitor their blood sugar during sessions.",
      "Provide them with generic FDA nutritional guidelines.",
      "Explain that prescribing a meal plan for a medical condition is outside your scope, and refer them to a Registered Dietitian.",
      "Tell them to completely eliminate sugar and carbs from their diet."
    ],
    correctIndex: 2,
    explanation: "Managing medical conditions (Medical Nutrition Therapy) through diet is strictly the domain of Registered Dietitians and medical professionals. A trainer must recognize this boundary and refer the client out.",
    distractorExplanations: [
      { optionIndex: 0, text: "Creating specific meal plans for diseases is practicing dietetics without a license." },
      { optionIndex: 1, text: "While FDA guidelines are general, they are not sufficient for a specific medical diagnosis like Type 2 diabetes." },
      { optionIndex: 3, text: "Giving specific dietary prescriptions or restrictions is outside the scope of practice." }
    ],
    competency: "professional-responsibilities",
    difficulty: "easy",
    type: "application",
    tags: ["ethics", "scope-of-practice", "referral"]
  },
  {
    id: "q_professional_017",
    text: "A client who recently had knee surgery provides a note from their physical therapist clearing them for exercise, with a list of contraindicated movements. How do you apply this?",
    options: [
      "Ignore the note; trainers are the experts in exercise.",
      "Follow the guidelines exactly and design a program that avoids all contraindicated movements.",
      "Test the contraindicated movements carefully to see if the therapist was right.",
      "Refer the client back to the therapist since they are too fragile to train."
    ],
    correctIndex: 1,
    explanation: "Trainers must work collaboratively with healthcare providers. When a medical professional provides contraindications (movements to avoid), the trainer must strictly adhere to those restrictions while designing the fitness program.",
    distractorExplanations: [
      { optionIndex: 0, text: "Ignoring medical advice is negligent and dangerous." },
      { optionIndex: 2, text: "Testing contraindicated movements could re-injure the client and lead to a lawsuit." },
      { optionIndex: 3, text: "If they are cleared for exercise, you can train them safely by avoiding the restricted movements." }
    ],
    competency: "professional-responsibilities",
    difficulty: "easy",
    type: "application",
    tags: ["referral", "safety"]
  },
  {
    id: "q_professional_018",
    text: "You notice a piece of cardiovascular equipment has a frayed power cord. Applying risk management strategies, what is the best immediate action?",
    options: [
      "Put a piece of tape over it and continue using it.",
      "Unplug the machine, place an 'Out of Order' sign on it, and report it to management.",
      "Wait until the end of the shift to tell a manager.",
      "Tell your clients to just be careful not to touch the cord."
    ],
    correctIndex: 1,
    explanation: "Proactive risk management requires immediately removing known hazards. Unplugging and clearly marking the equipment prevents use, and reporting it ensures it gets professionally repaired, protecting against negligence.",
    distractorExplanations: [
      { optionIndex: 0, text: "Taping a frayed cord is an improper fix and leaves the hazard active." },
      { optionIndex: 2, text: "Delaying action leaves other members at risk of electric shock during the shift." },
      { optionIndex: 3, text: "Warning clients does not remove the hazard and leaves the facility liable." }
    ],
    competency: "professional-responsibilities",
    difficulty: "easy",
    type: "application",
    tags: ["risk-management", "safety"]
  },
  {
    id: "q_professional_019",
    text: "During an outdoor training session on a hot, humid day, your client stops sweating, becomes confused, and feels very hot to the touch. What is your immediate application of first aid?",
    options: [
      "Have them sit in the shade and drink a sports drink slowly.",
      "Call 911 immediately and aggressively cool their body with cold water or ice packs.",
      "Have them walk slowly to cool down and stretch.",
      "Offer them salt tablets and wait 10 minutes to see if they improve."
    ],
    correctIndex: 1,
    explanation: "The client is showing signs of heat stroke (cessation of sweating, confusion, hot skin), which is a medical emergency. You must call 911 immediately and begin rapid whole-body cooling to prevent organ damage or death.",
    distractorExplanations: [
      { optionIndex: 0, text: "This is a treatment for heat exhaustion; heat stroke requires emergency medical intervention and rapid external cooling." },
      { optionIndex: 2, text: "Continuing any activity, even walking, generates heat and worsens the condition." },
      { optionIndex: 3, text: "Waiting is dangerous; heat stroke requires immediate, aggressive cooling." }
    ],
    competency: "professional-responsibilities",
    difficulty: "hard",
    type: "application",
    tags: ["heat-illness", "emergency", "eap"]
  },
  {
    id: "q_professional_020",
    text: "A client frequently invites you out for drinks and makes sexually suggestive comments during sessions. How should you apply professional boundary guidelines?",
    options: [
      "Accept the drinks but ignore the comments to keep their business.",
      "Joke back so things don't get awkward.",
      "Firmly re-establish professional boundaries, and if the behavior continues, terminate the training relationship.",
      "Charge them a higher hourly rate for the inconvenience."
    ],
    correctIndex: 2,
    explanation: "Trainers must maintain a safe, professional environment. If a client crosses boundaries, the trainer must clearly communicate the boundaries. If the client refuses to respect them, the trainer has an ethical obligation to terminate the relationship.",
    distractorExplanations: [
      { optionIndex: 0, text: "Accepting dates blurs lines and encourages the inappropriate behavior." },
      { optionIndex: 1, text: "Joking back can be construed as reciprocating and fails to establish clear boundaries." },
      { optionIndex: 3, text: "Charging more is unethical and does not solve the boundary violation." }
    ],
    competency: "professional-responsibilities",
    difficulty: "medium",
    type: "application",
    tags: ["ethics", "boundaries"]
  },

  // SCENARIO (10)
  {
    id: "q_professional_021",
    text: "Scenario: A personal trainer is working with a pregnant client. The client complains of severe calf pain, swelling, and redness. The trainer massages the calf deeply to relieve the tension. The client later suffers a pulmonary embolism from a dislodged blood clot. \n\nWhich element of negligence is most clearly demonstrated by the trainer's action?",
    options: [
      "Duty of care",
      "Breach of duty",
      "Contributory negligence",
      "Assumption of risk"
    ],
    correctIndex: 1,
    explanation: "The trainer breached the standard of care by massaging a swollen, red, painful calf (classic signs of deep vein thrombosis). Diagnosing or treating such symptoms is outside the scope of practice; deep massage of a DVT is highly contraindicated and negligent.",
    distractorExplanations: [
      { optionIndex: 0, text: "While a duty existed, the specific action of massaging the clot was the breach of that duty." },
      { optionIndex: 2, text: "The client did not cause the embolism; the trainer's improper action dislodged the clot." },
      { optionIndex: 3, text: "Clients do not assume the risk of a trainer acting outside their scope and causing harm." }
    ],
    competency: "professional-responsibilities",
    difficulty: "hard",
    type: "scenario",
    tags: ["negligence", "scope-of-practice", "safety"]
  },
  {
    id: "q_professional_022",
    text: "Scenario: A new client signs a waiver of liability. During their first session, the trainer leaves a pair of heavy dumbbells directly in the walking path. The client trips over them, falls, and breaks their wrist. \n\nWill the waiver likely protect the trainer from a lawsuit?",
    options: [
      "Yes, waivers cover all forms of injury that happen in the gym.",
      "Yes, because the client should have been looking where they were going.",
      "No, because waivers cannot protect against gross negligence or failure to maintain a safe environment.",
      "No, waivers are completely legally useless in all 50 states."
    ],
    correctIndex: 2,
    explanation: "Waivers generally protect against inherent risks of exercise (like pulling a muscle during a lift). However, leaving equipment in walkways is a failure to maintain a safe environment (ordinary or potentially gross negligence). Waivers rarely protect against a trainer creating obvious hazards.",
    distractorExplanations: [
      { optionIndex: 0, text: "Waivers do not provide blanket immunity, especially against the trainer's own negligence in facility safety." },
      { optionIndex: 1, text: "The primary responsibility for a clear, safe environment falls on the trainer, not the client's vigilance." },
      { optionIndex: 3, text: "Waivers do hold legal weight in many states for inherent risks, they are not completely useless." }
    ],
    competency: "professional-responsibilities",
    difficulty: "medium",
    type: "scenario",
    tags: ["legal", "waivers", "safety"]
  },
  {
    id: "q_professional_023",
    text: "Scenario: You are conducting an initial assessment. The client's blood pressure reads 150/96 mmHg. They admit they forgot to take their hypertension medication this morning. \n\nWhat is the most appropriate professional course of action?",
    options: [
      "Proceed with a maximal exertion treadmill test to see how their heart responds.",
      "Cancel the physical assessment, advise them to take their medication, and require them to return another day.",
      "Give them a cup of coffee to stabilize their pressure before testing.",
      "Perform only heavy strength training, avoiding cardiovascular work."
    ],
    correctIndex: 1,
    explanation: "A resting blood pressure of 150/96 is elevated (Stage 2 hypertension). Since they missed their medication, exercising them is unsafe. The session must be postponed until their blood pressure is controlled and they have taken prescribed medication.",
    distractorExplanations: [
      { optionIndex: 0, text: "Maximal exertion is contraindicated and highly dangerous for uncontrolled hypertension." },
      { optionIndex: 2, text: "Coffee is a stimulant and can further increase blood pressure." },
      { optionIndex: 3, text: "Heavy strength training (especially with the Valsalva maneuver) spikes blood pressure dramatically and is dangerous here." }
    ],
    competency: "professional-responsibilities",
    difficulty: "medium",
    type: "scenario",
    tags: ["safety", "screening", "referral"]
  },
  {
    id: "q_professional_024",
    text: "Scenario: A trainer writes the following note: 'Client arrived 10 mins late. Did 3 sets of 10 squats at 135lbs. Client is lazy today. Need to push them harder next time.' \n\nWhat is fundamentally wrong with this SOAP note?",
    options: [
      "It forgets to mention the client's heart rate.",
      "It includes subjective, unprofessional judgments ('lazy') rather than objective assessments.",
      "It does not list the exact time the session ended.",
      "It uses pounds instead of kilograms for the weight."
    ],
    correctIndex: 1,
    explanation: "SOAP notes, specifically the Assessment section, must remain professional and objective. Labeling a client 'lazy' is a subjective insult, not a clinical assessment. If a client is unmotivated, it should be documented factually (e.g., 'Client reported fatigue and required longer rest periods').",
    distractorExplanations: [
      { optionIndex: 0, text: "While heart rate is good data, its absence doesn't make the note fundamentally wrong." },
      { optionIndex: 2, text: "Exact timestamps are not strictly required in standard SOAP note formats." },
      { optionIndex: 3, text: "Pounds or kilograms can be used as long as they are consistent." }
    ],
    competency: "professional-responsibilities",
    difficulty: "easy",
    type: "scenario",
    tags: ["soap-notes", "professionalism", "documentation"]
  },
  {
    id: "q_professional_025",
    text: "Scenario: During a session, a client suddenly grasps their chest, turns pale, and drops to the floor unconscious. \n\nFollowing the EAP, after you confirm they are unresponsive and tell a bystander to call 911, what is your immediate next step?",
    options: [
      "Wait for EMS to arrive so you don't do further damage.",
      "Check for normal breathing and a pulse for no more than 10 seconds.",
      "Administer rescue breaths before chest compressions.",
      "Elevate their legs to return blood to the heart."
    ],
    correctIndex: 1,
    explanation: "According to CPR/AED protocols (a core component of an EAP), once EMS is activated, you must assess the victim by simultaneously checking for normal breathing and a pulse for 5 to 10 seconds. If absent, begin chest compressions immediately.",
    distractorExplanations: [
      { optionIndex: 0, text: "Waiting without rendering aid drastically decreases survival rates for cardiac arrest." },
      { optionIndex: 2, text: "Current AHA guidelines emphasize CAB (Compressions, Airway, Breathing). Compressions come first." },
      { optionIndex: 3, text: "Elevating legs (treating for shock) is not the protocol for cardiac arrest." }
    ],
    competency: "professional-responsibilities",
    difficulty: "hard",
    type: "scenario",
    tags: ["emergency", "eap", "cpr"]
  },
  {
    id: "q_professional_026",
    text: "Scenario: A client brings in a bottle of a new fat-burning supplement and asks if they should take it. \n\nHow should a personal trainer legally and ethically respond?",
    options: [
      "Read the label and tell them it looks safe based on the ingredients.",
      "Sell them a different supplement that the gym sponsors instead.",
      "Educate them on the fact that supplements are loosely regulated and advise them to consult their physician.",
      "Tell them to take half the recommended dose to be safe."
    ],
    correctIndex: 2,
    explanation: "Recommending, prescribing, or verifying the safety of specific supplements is outside a trainer's scope of practice. Trainers should educate clients that supplements lack strict FDA oversight and refer them to a doctor or Registered Dietitian for specific advice.",
    distractorExplanations: [
      { optionIndex: 0, text: "Verifying safety is acting as a medical/nutritional authority, which is out of scope." },
      { optionIndex: 1, text: "Pushing a different supplement still violates the scope of practice regarding prescription." },
      { optionIndex: 3, text: "Adjusting dosages is prescribing, which is strictly prohibited." }
    ],
    competency: "professional-responsibilities",
    difficulty: "medium",
    type: "scenario",
    tags: ["scope-of-practice", "supplements", "ethics"]
  },
  {
    id: "q_professional_027",
    text: "Scenario: A trainer is working at a commercial gym. They notice a large puddle of water near the water fountain. Instead of wiping it up, they move their client to the other side of the room. Another gym member slips on the puddle and gets a concussion. \n\nIs the trainer liable?",
    options: [
      "No, because the injured person was not their client.",
      "No, because cleaning is the janitor's responsibility.",
      "Yes, through omission. They identified a hazard but failed to remove it or warn others.",
      "Yes, but only if they were the one who spilled the water."
    ],
    correctIndex: 2,
    explanation: "Negligence can occur through omission (failing to act). As an employee and professional, the trainer has a duty of care to ensure a safe environment. Seeing a hazard and ignoring it is a breach of that duty, making them potentially liable for the resulting injury.",
    distractorExplanations: [
      { optionIndex: 0, text: "Facility staff owe a duty of care to all patrons, not just their direct clients." },
      { optionIndex: 1, text: "While janitors clean, immediate hazard mitigation (wiping it up or placing a wet floor sign) is everyone's responsibility." },
      { optionIndex: 3, text: "You can be liable for failing to address a hazard, even if you didn't create it." }
    ],
    competency: "professional-responsibilities",
    difficulty: "hard",
    type: "scenario",
    tags: ["negligence", "risk-management", "legal"]
  },
  {
    id: "q_professional_028",
    text: "Scenario: You are an independent contractor trainer. A client texts you asking for a copy of their latest fitness assessment to give to their physical therapist. \n\nHow should you handle this request?",
    options: [
      "Text a photo of the assessment to the physical therapist directly.",
      "Provide a secure copy of the assessment directly to the client.",
      "Refuse, as assessment records are the intellectual property of the trainer.",
      "Post it on a shared Google Drive for all their healthcare providers."
    ],
    correctIndex: 1,
    explanation: "Clients have a right to their own health and fitness records. The most secure and appropriate method is to provide the records directly to the client, allowing them to control who they share it with (like their PT).",
    distractorExplanations: [
      { optionIndex: 0, text: "Sending it to a third party without formal written release from the client violates confidentiality." },
      { optionIndex: 2, text: "Clients have a legal right to their personal health/fitness data." },
      { optionIndex: 3, text: "A shared drive poses massive security and confidentiality risks." }
    ],
    competency: "professional-responsibilities",
    difficulty: "medium",
    type: "scenario",
    tags: ["documentation", "confidentiality", "ethics"]
  },
  {
    id: "q_professional_029",
    text: "Scenario: A client is training for a marathon. During a treadmill run in a warm gym, they complain of headache, nausea, and feeling chilled despite sweating heavily. \n\nWhat is the most likely issue, and what should the trainer do?",
    options: [
      "Heat stroke; call 911 immediately.",
      "Heat exhaustion; stop the exercise, move to a cooler area, and hydrate.",
      "Hypoglycemia; give them a sugary snack and keep running.",
      "Dehydration; tell them to drink water while finishing the run."
    ],
    correctIndex: 1,
    explanation: "Heavy sweating, headache, nausea, and chills are classic signs of heat exhaustion. The immediate response must be to stop exercising, move to a cool environment, lay the client down (elevating feet), and provide fluids.",
    distractorExplanations: [
      { optionIndex: 0, text: "With heat stroke, sweating typically stops, and severe central nervous system changes (confusion, unconsciousness) occur." },
      { optionIndex: 2, text: "While nausea can occur with low blood sugar, the context of heat and sweating points to heat exhaustion. Continuing to run is dangerous." },
      { optionIndex: 3, text: "Continuing to run will worsen heat exhaustion and can push the client into fatal heat stroke." }
    ],
    competency: "professional-responsibilities",
    difficulty: "hard",
    type: "scenario",
    tags: ["heat-illness", "safety", "eap"]
  },
  {
    id: "q_professional_030",
    text: "Scenario: A successful trainer starts a side business selling multi-level marketing (MLM) diet shakes. They tell all their current clients that they must buy the shakes to continue training with them. \n\nWhich professional guideline is being violated?",
    options: [
      "Scope of practice regarding diagnosing diseases.",
      "HIPAA privacy rules.",
      "Professional ethics regarding conflicts of interest and coercion.",
      "The Good Samaritan law."
    ],
    correctIndex: 2,
    explanation: "Coercing clients to buy outside products as a condition of their training is a massive conflict of interest and an abuse of the trainer's position of authority. It is highly unethical and violates professional codes of conduct.",
    distractorExplanations: [
      { optionIndex: 0, text: "They aren't diagnosing a disease, they are aggressively pushing supplements." },
      { optionIndex: 1, text: "HIPAA relates to patient data privacy, not sales tactics." },
      { optionIndex: 3, text: "Good Samaritan laws protect people rendering emergency aid; they have nothing to do with sales." }
    ],
    competency: "professional-responsibilities",
    difficulty: "easy",
    type: "scenario",
    tags: ["ethics", "boundaries", "professionalism"]
  }
];
