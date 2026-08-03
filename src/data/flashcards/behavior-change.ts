import { Flashcard } from '../../types'; // Assuming types are exported somewhere, or we can just define them locally if needed. We'll use the types given in the prompt.

export type Difficulty = 'easy' | 'medium' | 'hard';
export type Competency = 'exercise-science' | 'anatomy-biomechanics' | 'fitness-assessment' | 'program-design' | 'behavior-change' | 'special-populations' | 'professional-responsibilities';



export const behaviorChangeFlashcards: Flashcard[] = [
  {
    id: "fc_behavior_001",
    front: "What are the five stages of the Transtheoretical Model (TTM) of behavior change?",
    back: "1. Precontemplation\n2. Contemplation\n3. Preparation\n4. Action\n5. Maintenance",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["TTM", "Stages of Change"],
    hint: "Think PCPAM."
  },
  {
    id: "fc_behavior_002",
    front: "In which stage of change is a client who is inactive and does not intend to start exercising in the next 6 months?",
    back: "Precontemplation",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["TTM", "Precontemplation"]
  },
  {
    id: "fc_behavior_003",
    front: "In which stage of change is a client who is inactive but is thinking about becoming more active within the next 6 months?",
    back: "Contemplation",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["TTM", "Contemplation"]
  },
  {
    id: "fc_behavior_004",
    front: "A client is occasionally active but not consistently. Which stage of change are they likely in?",
    back: "Preparation",
    competency: "behavior-change",
    difficulty: "medium",
    tags: ["TTM", "Preparation"]
  },
  {
    id: "fc_behavior_005",
    front: "How long must a person be engaging in regular physical activity to be considered in the Maintenance stage?",
    back: "At least 6 months",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["TTM", "Maintenance"]
  },
  {
    id: "fc_behavior_006",
    front: "What is self-efficacy?",
    back: "The belief in one's own capability to successfully engage in a physical-activity program.",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["Self-Efficacy", "Motivation"]
  },
  {
    id: "fc_behavior_007",
    front: "What is the most powerful determinant of self-efficacy?",
    back: "Past performance experience.",
    competency: "behavior-change",
    difficulty: "medium",
    tags: ["Self-Efficacy", "Determinants"],
    hint: "Think about what happened last time."
  },
  {
    id: "fc_behavior_008",
    front: "What does the OARS acronym stand for in Motivational Interviewing?",
    back: "Open-ended questions\nAffirmations\nReflective listening\nSummarizing",
    competency: "behavior-change",
    difficulty: "medium",
    tags: ["Motivational Interviewing", "OARS"]
  },
  {
    id: "fc_behavior_009",
    front: "Give an example of an open-ended question.",
    back: "\"What are your thoughts about starting an exercise program?\" (Any question that cannot be answered with a simple 'yes' or 'no').",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["Motivational Interviewing", "Communication"]
  },
  {
    id: "fc_behavior_010",
    front: "What is the purpose of reflective listening?",
    back: "To show that the trainer is listening and understanding, and to help the client hear their own thoughts and feelings to resolve ambivalence.",
    competency: "behavior-change",
    difficulty: "medium",
    tags: ["Communication", "Reflective Listening"]
  },
  {
    id: "fc_behavior_011",
    front: "What is motivational interviewing?",
    back: "A client-centered, directive method for enhancing intrinsic motivation to change by exploring and resolving ambivalence.",
    competency: "behavior-change",
    difficulty: "medium",
    tags: ["Motivational Interviewing", "Psychology"]
  },
  {
    id: "fc_behavior_012",
    front: "What are the components of a SMART goal?",
    back: "Specific, Measurable, Attainable (or Achievable), Relevant, Time-bound",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["Goal Setting", "SMART"]
  },
  {
    id: "fc_behavior_013",
    front: "Provide an example of a SMART goal.",
    back: "I will run on the treadmill for 30 minutes at a moderate intensity, 3 days a week, for the next month.",
    competency: "behavior-change",
    difficulty: "medium",
    tags: ["Goal Setting", "SMART"]
  },
  {
    id: "fc_behavior_014",
    front: "What is intrinsic motivation?",
    back: "Motivation that comes from internal states, such as enjoyment or personal satisfaction from the exercise itself.",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["Motivation", "Intrinsic"]
  },
  {
    id: "fc_behavior_015",
    front: "What is extrinsic motivation?",
    back: "Motivation that comes from external factors, such as rewards, praise, or avoiding punishment.",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["Motivation", "Extrinsic"]
  },
  {
    id: "fc_behavior_016",
    front: "What is a 'process goal'?",
    back: "A goal focused on the actions or processes that lead to an outcome, rather than the outcome itself (e.g., attending three workouts this week).",
    competency: "behavior-change",
    difficulty: "medium",
    tags: ["Goal Setting"]
  },
  {
    id: "fc_behavior_017",
    front: "What is a 'product goal'?",
    back: "A goal focused on the end result or outcome (e.g., losing 10 pounds, lowering blood pressure).",
    competency: "behavior-change",
    difficulty: "medium",
    tags: ["Goal Setting"]
  },
  {
    id: "fc_behavior_018",
    front: "What is Decisional Balance?",
    back: "The number of pros and cons an individual perceives regarding adopting and/or maintaining an activity program.",
    competency: "behavior-change",
    difficulty: "medium",
    tags: ["TTM", "Psychology"]
  },
  {
    id: "fc_behavior_019",
    front: "What happens to Decisional Balance as a person moves from precontemplation to action?",
    back: "The pros of changing behavior begin to outweigh the cons.",
    competency: "behavior-change",
    difficulty: "hard",
    tags: ["TTM", "Decisional Balance"]
  },
  {
    id: "fc_behavior_020",
    front: "What is self-determination theory?",
    back: "A theory that suggests people are motivated to grow and change by three innate psychological needs: competence, relatedness, and autonomy.",
    competency: "behavior-change",
    difficulty: "hard",
    tags: ["Psychology", "Motivation"]
  },
  {
    id: "fc_behavior_021",
    front: "Define 'Autonomy' in the context of Self-Determination Theory.",
    back: "The feeling that one is in control of their own actions and choices.",
    competency: "behavior-change",
    difficulty: "medium",
    tags: ["Motivation", "SDT"]
  },
  {
    id: "fc_behavior_022",
    front: "What is operant conditioning?",
    back: "A learning process through which the strength of a behavior is modified by reward or punishment (antecedents, behaviors, consequences).",
    competency: "behavior-change",
    difficulty: "medium",
    tags: ["Psychology", "Learning"]
  },
  {
    id: "fc_behavior_023",
    front: "What is positive reinforcement?",
    back: "The presentation of a positive stimulus after a behavior to increase the likelihood of that behavior occurring again.",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["Operant Conditioning"]
  },
  {
    id: "fc_behavior_024",
    front: "What is negative reinforcement?",
    back: "The removal of an aversive stimulus after a behavior to increase the likelihood of that behavior occurring again.",
    competency: "behavior-change",
    difficulty: "medium",
    tags: ["Operant Conditioning"],
    hint: "It is NOT punishment."
  },
  {
    id: "fc_behavior_025",
    front: "What is shaping?",
    back: "The process of using reinforcements to gradually achieve a target behavior (starting with a simple task and gradually increasing difficulty).",
    competency: "behavior-change",
    difficulty: "hard",
    tags: ["Behavior Change", "Shaping"]
  },
  {
    id: "fc_behavior_026",
    front: "What is observational learning?",
    back: "Learning behavior by watching the actions of others and the consequences of those actions.",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["Learning", "Psychology"]
  },
  {
    id: "fc_behavior_027",
    front: "Identify the four stages of the client-trainer relationship.",
    back: "1. Rapport\n2. Investigation\n3. Planning\n4. Action",
    competency: "behavior-change",
    difficulty: "medium",
    tags: ["Client-Trainer Relationship"]
  },
  {
    id: "fc_behavior_028",
    front: "What is the primary focus of the Rapport stage?",
    back: "Building trust, mutual understanding, and a positive relationship with the client.",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["Rapport"]
  },
  {
    id: "fc_behavior_029",
    front: "What happens during the Investigation stage of the client-trainer relationship?",
    back: "Gathering information, including medical history, lifestyle, and exercise preferences.",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["Investigation"]
  },
  {
    id: "fc_behavior_030",
    front: "What is self-monitoring in behavior change?",
    back: "The practice of keeping track of one's own behaviors, such as logging workouts, tracking food intake, or monitoring daily steps.",
    competency: "behavior-change",
    difficulty: "easy",
    tags: ["Self-Monitoring"]
  }
];
