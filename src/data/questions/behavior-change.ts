export const behaviorChangeQuestions = [
  // Conceptual Questions (1-10)
  {
    id: "q_behavior_001",
    text: "Which of the following is considered the core component of the Transtheoretical Model of Behavior Change (TTM) that helps individuals progress through the stages?",
    options: [
      "Decisional balance",
      "Self-efficacy",
      "Processes of change",
      "Extrinsic motivation"
    ],
    correctIndex: 2,
    explanation: "The processes of change are the covert and overt activities that people use to progress through the stages. Decisional balance and self-efficacy are constructs of the TTM, but the processes of change act as the engine that drives progress. Understanding and applying the right processes at the right stage is crucial for trainers. Extrinsic motivation is not a core construct of the TTM.",
    distractorExplanations: [
      { optionIndex: 0, text: "Decisional balance is a construct of TTM, but it refers to the weighing of pros and cons, not the active processes that drive change." },
      { optionIndex: 1, text: "Self-efficacy is the belief in one's ability to succeed, which is important but represents a state of mind rather than the activities used to progress." },
      { optionIndex: 3, text: "Extrinsic motivation is derived from external rewards and is not a core component of the Transtheoretical Model." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "conceptual",
    tags: ["TTM", "stages of change"]
  },
  {
    id: "q_behavior_002",
    text: "According to the self-efficacy theory, which of the following represents the most powerful source of self-efficacy?",
    options: [
      "Vicarious experience",
      "Verbal persuasion",
      "Physiological state",
      "Past performance experience"
    ],
    correctIndex: 3,
    explanation: "Past performance experience, or mastery experiences, is the most influential source of self-efficacy information. Successfully performing a behavior builds a strong belief in personal capability. Vicarious experiences, verbal persuasion, and physiological states also contribute but are generally less impactful. Trainers should design initial programs to guarantee early success to build this foundation.",
    distractorExplanations: [
      { optionIndex: 0, text: "Vicarious experience (seeing others succeed) helps build self-efficacy, but it is not as powerful as personal success." },
      { optionIndex: 1, text: "Verbal persuasion (encouragement from others) provides a temporary boost but lacks the lasting impact of personal achievement." },
      { optionIndex: 2, text: "Physiological states (like feeling energized or anxious) affect self-efficacy but are less predictable and powerful than direct experience." }
    ],
    competency: "behavior-change",
    difficulty: "easy",
    type: "conceptual",
    tags: ["self-efficacy", "theory"]
  },
  {
    id: "q_behavior_003",
    text: "In the context of motivational interviewing, what does the acronym OARS stand for?",
    options: [
      "Open-ended questions, Affirmations, Reflective listening, Summarizing",
      "Objective analysis, Affirmations, Rationalization, Summarizing",
      "Open-ended questions, Assessments, Reflective listening, Strategizing",
      "Observation, Affirmations, Relational empathy, Strategizing"
    ],
    correctIndex: 0,
    explanation: "OARS stands for Open-ended questions, Affirmations, Reflective listening, and Summarizing. These are the core communication skills used in motivational interviewing to help clients explore and resolve ambivalence. Using these skills helps build rapport and encourages the client to verbalize their own reasons for change. Alternative acronyms do not accurately reflect the established OARS framework.",
    distractorExplanations: [
      { optionIndex: 1, text: "Objective analysis and Rationalization are not components of the OARS communication framework." },
      { optionIndex: 2, text: "Assessments and Strategizing are important in training but are not part of the OARS acronym." },
      { optionIndex: 3, text: "Observation and Relational empathy are useful skills but do not correspond to the letters in OARS." }
    ],
    competency: "behavior-change",
    difficulty: "easy",
    type: "conceptual",
    tags: ["motivational interviewing", "OARS"]
  },
  {
    id: "q_behavior_004",
    text: "Which of the following definitions best describes 'sustain talk' in the context of behavior change?",
    options: [
      "Client statements that favor the status quo rather than making a change",
      "Client statements indicating a strong desire and commitment to change",
      "Trainer statements used to encourage a client to maintain their current progress",
      "Trainer strategies aimed at ensuring long-term adherence to a fitness program"
    ],
    correctIndex: 0,
    explanation: "Sustain talk refers to client statements that argue against change or favor maintaining the current behavior (status quo). It is the opposite of change talk, which indicates a desire or commitment to change. Recognizing sustain talk allows trainers to adjust their approach and avoid creating resistance. It is a natural part of ambivalence and should be explored gently.",
    distractorExplanations: [
      { optionIndex: 1, text: "Statements indicating a desire to change are known as 'change talk', not sustain talk." },
      { optionIndex: 2, text: "Sustain talk originates from the client, not the trainer, and it refers to maintaining unhealthy behaviors, not progress." },
      { optionIndex: 3, text: "Strategies for long-term adherence are maintenance strategies, not sustain talk." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "conceptual",
    tags: ["motivational interviewing", "sustain talk"]
  },
  {
    id: "q_behavior_005",
    text: "The 'R' in SMART goals stands for:",
    options: [
      "Rigorous",
      "Relevant",
      "Reliable",
      "Routine"
    ],
    correctIndex: 1,
    explanation: "In the SMART goal framework, 'R' typically stands for Relevant (though sometimes Realistic). A relevant goal aligns with the client's broader values, needs, and long-term objectives. This ensures that working towards the goal remains meaningful to the client, thereby sustaining motivation. Goals that are not relevant are easily abandoned when challenges arise.",
    distractorExplanations: [
      { optionIndex: 0, text: "While goals require effort, 'Rigorous' is not part of the SMART acronym." },
      { optionIndex: 2, text: "Reliability is an important concept in assessments, but it does not represent the 'R' in SMART." },
      { optionIndex: 3, text: "Establishing a routine is helpful, but 'Routine' is not a component of the SMART goal criteria." }
    ],
    competency: "behavior-change",
    difficulty: "easy",
    type: "conceptual",
    tags: ["SMART goals", "goal setting"]
  },
  {
    id: "q_behavior_006",
    text: "According to Self-Determination Theory (SDT), which three innate psychological needs must be satisfied to foster intrinsic motivation?",
    options: [
      "Autonomy, Competence, Relatedness",
      "Action, Commitment, Rewards",
      "Achievement, Consistency, Recognition",
      "Ability, Control, Reinforcement"
    ],
    correctIndex: 0,
    explanation: "SDT posits that humans have three basic psychological needs: Autonomy (feeling in control of one's behaviors), Competence (feeling capable and effective), and Relatedness (feeling connected to and understood by others). Satisfying these needs is essential for developing autonomous or intrinsic motivation. Trainers should design environments that support these three elements to enhance client adherence.",
    distractorExplanations: [
      { optionIndex: 1, text: "Action, commitment, and rewards are not the core psychological needs identified by SDT." },
      { optionIndex: 2, text: "Achievement, consistency, and recognition may be desirable but are not the foundational needs of SDT." },
      { optionIndex: 3, text: "While ability and control relate to competence and autonomy, reinforcement is an extrinsic concept, counter to SDT's focus." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "conceptual",
    tags: ["SDT", "motivation"]
  },
  {
    id: "q_behavior_007",
    text: "Which of the following is a primary characteristic of a client in the contemplation stage of change?",
    options: [
      "They have no intention of changing their behavior in the foreseeable future.",
      "They are aware of the benefits of change but are highly ambivalent about taking action.",
      "They have begun to take small, sporadic steps toward behavior change.",
      "They have been consistently engaging in the new behavior for less than six months."
    ],
    correctIndex: 1,
    explanation: "Individuals in the contemplation stage are considering change (usually within the next six months) and are aware of the pros, but they are equally aware of the cons. This results in ambivalence, making them feel stuck. They are not yet taking action but are weighing their options. Trainers should help them explore the pros of changing to tip the decisional balance.",
    distractorExplanations: [
      { optionIndex: 0, text: "Having no intention to change characterizes the precontemplation stage." },
      { optionIndex: 2, text: "Taking small, sporadic steps describes the preparation stage." },
      { optionIndex: 3, text: "Engaging in the behavior consistently for less than six months describes the action stage." }
    ],
    competency: "behavior-change",
    difficulty: "easy",
    type: "conceptual",
    tags: ["stages of change", "contemplation"]
  },
  {
    id: "q_behavior_008",
    text: "What is the primary purpose of 'reflective listening' in a coaching session?",
    options: [
      "To provide the client with immediate solutions to their problems",
      "To accurately restate the client's words to demonstrate understanding and empathy",
      "To analyze the client's psychological barriers to exercise",
      "To transition the conversation quickly to goal setting"
    ],
    correctIndex: 1,
    explanation: "Reflective listening involves making statements that mirror or rephrase what the client has said, showing empathy and deep understanding. It encourages the client to continue exploring their thoughts and feelings without feeling judged. It is not about providing solutions or analyzing barriers prematurely. Effective reflection helps clients hear their own motivations and resolve ambivalence.",
    distractorExplanations: [
      { optionIndex: 0, text: "Providing immediate solutions is contrary to the collaborative spirit of motivational interviewing and reflective listening." },
      { optionIndex: 2, text: "Reflective listening is about understanding the client's perspective, not performing psychological analysis." },
      { optionIndex: 3, text: "While it can eventually lead to goal setting, the primary purpose is to build understanding, not rush the process." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "conceptual",
    tags: ["communication", "reflective listening"]
  },
  {
    id: "q_behavior_009",
    text: "Which type of goal focuses on the steps or actions necessary to achieve a desired outcome, rather than the outcome itself?",
    options: [
      "Product goal",
      "Performance goal",
      "Process goal",
      "Objective goal"
    ],
    correctIndex: 2,
    explanation: "Process goals focus on the behaviors, actions, and habits required to reach a larger objective. Because clients have a high degree of control over their actions (e.g., attending three workouts a week), process goals build self-efficacy more effectively than outcome goals. Focusing solely on outcomes can lead to frustration if progress is slow. Therefore, process goals are heavily emphasized in behavior change.",
    distractorExplanations: [
      { optionIndex: 0, text: "A product goal focuses on the final outcome or result (e.g., losing 10 pounds), not the actions taken to get there." },
      { optionIndex: 1, text: "A performance goal focuses on achieving a specific standard (e.g., lifting a certain weight), which is outcome-oriented." },
      { optionIndex: 3, text: "An objective goal is measurable, but the term does not specify a focus on the action steps like a process goal does." }
    ],
    competency: "behavior-change",
    difficulty: "easy",
    type: "conceptual",
    tags: ["goal setting", "process goals"]
  },
  {
    id: "q_behavior_010",
    text: "What distinguishes intrinsic motivation from extrinsic motivation?",
    options: [
      "Intrinsic motivation is driven by external rewards; extrinsic motivation is driven by fear of punishment.",
      "Intrinsic motivation relies on social support; extrinsic motivation relies on tangible rewards.",
      "Intrinsic motivation comes from the inherent pleasure of the activity; extrinsic motivation comes from external outcomes.",
      "Intrinsic motivation is short-term; extrinsic motivation leads to long-term adherence."
    ],
    correctIndex: 2,
    explanation: "Intrinsic motivation refers to engaging in an activity for its own sake, because it is inherently enjoyable, interesting, or satisfying. Extrinsic motivation involves participating in an activity to obtain a separable outcome, such as losing weight, winning a prize, or avoiding health issues. Long-term adherence is most strongly associated with intrinsic motivation. Trainers should aim to help clients discover the joy of movement.",
    distractorExplanations: [
      { optionIndex: 0, text: "Both external rewards and fear of punishment are forms of extrinsic motivation." },
      { optionIndex: 1, text: "While social support can influence motivation, intrinsic motivation is specifically about internal enjoyment, not social factors." },
      { optionIndex: 3, text: "Intrinsic motivation is actually associated with long-term adherence, while extrinsic motivation tends to be short-term." }
    ],
    competency: "behavior-change",
    difficulty: "easy",
    type: "conceptual",
    tags: ["motivation", "intrinsic vs extrinsic"]
  },

  // Application Questions (11-20)
  {
    id: "q_behavior_011",
    text: "A client states, 'I know I need to exercise to manage my blood pressure, but by the time I get home from work, I'm just too exhausted.' Which stage of change does this client most likely occupy?",
    options: [
      "Precontemplation",
      "Contemplation",
      "Preparation",
      "Action"
    ],
    correctIndex: 1,
    explanation: "The client is in the contemplation stage. They acknowledge the need for change (managing blood pressure) and the benefits, but they are presenting a strong barrier (exhaustion) that keeps them from acting. This represents the classic ambivalence of the contemplation stage. They are weighing the pros against the cons and feeling stuck.",
    distractorExplanations: [
      { optionIndex: 0, text: "A precontemplator would not acknowledge that they need to exercise to manage their blood pressure." },
      { optionIndex: 2, text: "Someone in preparation would be taking active steps, like packing a gym bag, despite the exhaustion." },
      { optionIndex: 3, text: "An individual in the action stage would already be exercising consistently." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "application",
    tags: ["stages of change", "contemplation"]
  },
  {
    id: "q_behavior_012",
    text: "A trainer wants to help a client in the Preparation stage transition to the Action stage. Which of the following strategies is most appropriate?",
    options: [
      "Providing detailed educational materials on the risks of inactivity",
      "Exploring the client's deeply held values and ambivalence",
      "Assisting the client in developing a specific plan and anticipating barriers",
      "Focusing exclusively on relapse prevention strategies"
    ],
    correctIndex: 2,
    explanation: "Clients in the preparation stage are ready to start acting soon and have often taken small steps. The best strategy is to help them formulate a concrete, actionable plan (e.g., setting SMART goals, scheduling workouts) and identifying potential barriers before they arise. This practical support turns their intention into sustained action. Educational materials are more useful in earlier stages.",
    distractorExplanations: [
      { optionIndex: 0, text: "Providing information on risks is a strategy better suited for precontemplators who lack awareness." },
      { optionIndex: 1, text: "Exploring ambivalence is the primary goal for clients in the contemplation stage, not those already preparing to act." },
      { optionIndex: 3, text: "Relapse prevention is a primary focus for clients in the maintenance or action stages, not those just preparing to start." }
    ],
    competency: "behavior-change",
    difficulty: "hard",
    type: "application",
    tags: ["stages of change", "trainer strategies"]
  },
  {
    id: "q_behavior_013",
    text: "A client successfully completed two workouts this week, just as they planned. The trainer wants to use this to build the client's self-efficacy. What is the best approach?",
    options: [
      "Tell the client that two workouts are good, but they need to aim for four next week.",
      "Highlight the client's success and discuss the specific strategies they used to make it happen.",
      "Remind the client of how poorly they did the previous month to show contrast.",
      "Suggest they try a much harder workout next time since they handled this week well."
    ],
    correctIndex: 1,
    explanation: "Highlighting success and analyzing how it was achieved leverages past performance experience (mastery) to build self-efficacy. By discussing the strategies used, the client realizes they have the tools to succeed, boosting their confidence for the future. Raising the bar too quickly or focusing on past failures can diminish this newly built confidence.",
    distractorExplanations: [
      { optionIndex: 0, text: "Immediately increasing the demand minimizes the current achievement and can induce anxiety, lowering self-efficacy." },
      { optionIndex: 2, text: "Focusing on past failures detracts from the current mastery experience and harms self-belief." },
      { optionIndex: 3, text: "Suggesting a much harder workout prematurely can set the client up for failure, undermining the mastery just achieved." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "application",
    tags: ["self-efficacy", "mastery experience"]
  },
  {
    id: "q_behavior_014",
    text: "A client says, 'I want to lose weight for my daughter's wedding in three months.' Which of the following trainer responses represents a 'complex reflection'?",
    options: [
      "You want to lose weight in three months for the wedding.",
      "Are you saying you want to lose weight to look good at the wedding?",
      "It sounds like being healthy and present for your family is deeply important to you.",
      "That's a great goal! We can definitely get you ready in three months."
    ],
    correctIndex: 2,
    explanation: "A complex reflection goes beyond simply restating what the client said; it adds depth, meaning, or emotion to the statement. By connecting the weight loss goal to the underlying value of being healthy for family, the trainer deepens the conversation. This encourages the client to explore their intrinsic motivations, rather than just the extrinsic goal of the event.",
    distractorExplanations: [
      { optionIndex: 0, text: "This is a simple reflection; it merely repeats the client's statement without adding meaning." },
      { optionIndex: 1, text: "This is a closed-ended question, not a reflection, and it makes an assumption about the client's motives." },
      { optionIndex: 3, text: "This is an affirmation and a statement of support, but it is not a reflective listening response." }
    ],
    competency: "behavior-change",
    difficulty: "hard",
    type: "application",
    tags: ["motivational interviewing", "OARS", "reflective listening"]
  },
  {
    id: "q_behavior_015",
    text: "A trainer is helping a client rewrite a vague goal. The client says, 'I want to get stronger.' Which of the following is the best example of a SMART goal based on this desire?",
    options: [
      "I will increase the amount of weight I can lift as soon as possible.",
      "I will perform resistance training focusing on major muscle groups twice a week.",
      "I will do a 135 lb barbell back squat for 3 sets of 10 reps within 8 weeks.",
      "I will try to lift heavier weights every time I come to the gym."
    ],
    correctIndex: 2,
    explanation: "This goal is Specific (135 lb barbell back squat for 3 sets of 10), Measurable (the weight and reps are tracked), Attainable and Relevant (assuming baseline assessment), and Time-bound (within 8 weeks). The other options lack specific metrics, timeframes, or clear actionability. A SMART goal provides a clear target for both trainer and client.",
    distractorExplanations: [
      { optionIndex: 0, text: "This goal lacks specificity regarding the exercise, measurable targets, and a definite timeframe." },
      { optionIndex: 1, text: "This is a good process goal, but it lacks the measurable outcome metric of 'getting stronger' and a time-bound element." },
      { optionIndex: 3, text: "This statement is vague ('try to lift heavier') and lacks a measurable end-point and a timeline." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "application",
    tags: ["SMART goals", "goal setting"]
  },
  {
    id: "q_behavior_016",
    text: "During a session, a client engages in 'change talk' by stating, 'If I could just wake up earlier, I know I'd have time to work out.' What is the most effective way for the trainer to respond to encourage this?",
    options: [
      "Point out that waking up earlier just requires setting an alarm and going to bed sooner.",
      "Reflect the statement by saying, 'You've identified that mornings are the key to finding time for your health.'",
      "Ask the client why they haven't been able to wake up earlier in the past.",
      "Tell the client about another client who successfully started waking up early."
    ],
    correctIndex: 1,
    explanation: "Reflecting change talk is the best way to reinforce it. By acknowledging and reflecting the client's realization that mornings are key, the trainer validates their thought process and encourages them to elaborate on how they might achieve it. Offering unsolicited advice or focusing on past failures can stifle the positive momentum of change talk.",
    distractorExplanations: [
      { optionIndex: 0, text: "This response offers unsolicited advice and minimizes the client's challenge, which can create resistance." },
      { optionIndex: 2, text: "Focusing on past failures or asking 'why' can make the client defensive and elicit sustain talk." },
      { optionIndex: 3, text: "While an example might be inspiring later, the immediate response should focus on validating the client's own realization." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "application",
    tags: ["motivational interviewing", "change talk"]
  },
  {
    id: "q_behavior_017",
    text: "A trainer provides a client with choices for their warm-up routine and allows them to decide the order of exercises during the workout. Which psychological need from Self-Determination Theory is the trainer primarily supporting?",
    options: [
      "Competence",
      "Relatedness",
      "Autonomy",
      "Mastery"
    ],
    correctIndex: 2,
    explanation: "By providing choices and allowing the client to make decisions regarding their workout, the trainer is supporting the need for Autonomy. Autonomy involves the feeling that one's behavior is self-endorsed and volitional. When clients feel they have a say in their programming, their intrinsic motivation to participate increases.",
    distractorExplanations: [
      { optionIndex: 0, text: "Competence is supported by providing the right level of challenge and positive feedback, not primarily by offering choices." },
      { optionIndex: 1, text: "Relatedness is supported by building strong rapport and connection, not specifically by offering workout choices." },
      { optionIndex: 3, text: "Mastery is a concept related to self-efficacy, not one of the three core needs of Self-Determination Theory." }
    ],
    competency: "behavior-change",
    difficulty: "easy",
    type: "application",
    tags: ["SDT", "autonomy"]
  },
  {
    id: "q_behavior_018",
    text: "A client who has been exercising consistently for 8 months expresses boredom with their routine and mentions they skipped two workouts last week. Which stage of change are they in, and what is the primary risk?",
    options: [
      "Action stage; risk of burnout",
      "Maintenance stage; risk of relapse",
      "Preparation stage; risk of overtraining",
      "Contemplation stage; risk of sustain talk"
    ],
    correctIndex: 1,
    explanation: "The client is in the maintenance stage (consistently exercising for more than 6 months). The primary risk in this stage is relapse, often triggered by boredom, loss of motivation, or life changes. Trainers must employ maintenance strategies, such as varying the routine, setting new goals, or finding new sources of enjoyment, to prevent a complete return to old habits.",
    distractorExplanations: [
      { optionIndex: 0, text: "The action stage applies to those exercising consistently for less than 6 months. This client has been exercising for 8 months." },
      { optionIndex: 2, text: "They are far past the preparation stage, and skipping workouts indicates low motivation, not overtraining." },
      { optionIndex: 3, text: "They are not in contemplation, as they have already successfully adopted the behavior for an extended period." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "application",
    tags: ["stages of change", "maintenance"]
  },
  {
    id: "q_behavior_019",
    text: "When evaluating a client's readiness for change, what does the 'confidence ruler' primarily assess?",
    options: [
      "The client's perceived importance of the goal on a scale of 1 to 10",
      "The client's self-efficacy regarding their ability to make the change",
      "The client's level of knowledge about exercise science",
      "The trainer's confidence in the client's ultimate success"
    ],
    correctIndex: 1,
    explanation: "The confidence ruler (asking 'On a scale of 1 to 10, how confident are you that you can make this change?') is a tool used in motivational interviewing to assess self-efficacy. It gauges the client's belief in their ability to succeed. Following up by asking why the number isn't lower helps elicit change talk and reveals strengths.",
    distractorExplanations: [
      { optionIndex: 0, text: "Assessing importance is done with an 'importance ruler', which is a separate tool from the confidence ruler." },
      { optionIndex: 2, text: "The ruler measures subjective belief in ability, not objective knowledge of exercise science." },
      { optionIndex: 3, text: "The tool measures the client's confidence, not the trainer's assessment of the client." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "application",
    tags: ["motivational interviewing", "self-efficacy", "assessment"]
  },
  {
    id: "q_behavior_020",
    text: "A client repeatedly uses phrases like 'I should,' 'I have to,' and 'My doctor told me to' when discussing exercise. This language is indicative of which type of motivation?",
    options: [
      "Autonomous motivation",
      "Intrinsic motivation",
      "Controlled (extrinsic) motivation",
      "Amotivation"
    ],
    correctIndex: 2,
    explanation: "Phrases like 'should' or 'have to' indicate controlled or extrinsic motivation, specifically introjected or external regulation. The behavior is driven by external pressure, guilt, or compliance with an authority figure (doctor). Behaviors driven by controlled motivation are difficult to sustain long-term. Trainers should help shift the focus toward autonomous, internally valued reasons for exercise.",
    distractorExplanations: [
      { optionIndex: 0, text: "Autonomous motivation is characterized by choice and personal endorsement (e.g., 'I want to')." },
      { optionIndex: 1, text: "Intrinsic motivation involves engaging in the activity for pure enjoyment, not obligation." },
      { optionIndex: 3, text: "Amotivation is a complete lack of intention or motivation to act, whereas this client is motivated, but for external reasons." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "application",
    tags: ["motivation", "extrinsic motivation", "SDT"]
  },

  // Scenario Questions (21-30)
  {
    id: "q_behavior_021",
    text: "Sarah is a new client who signed up for personal training because her employer offers a premium discount for participating. During the consultation, she says, 'I really don't like going to gyms, but I need to save money on my insurance.' What is the most appropriate initial strategy for the trainer to use with Sarah?",
    options: [
      "Explain the severe health consequences of inactivity to increase her intrinsic motivation.",
      "Focus on finding physical activities outside the gym that she might actually enjoy.",
      "Push her through a high-intensity gym workout to show her she is capable of it.",
      "Design a strict gym-based program and hold her accountable to attending three times a week."
    ],
    correctIndex: 1,
    explanation: "Sarah is highly extrinsically motivated (insurance discount) and dislikes the gym environment. Pushing a gym-based routine will likely result in low adherence. The best strategy is to foster intrinsic motivation by exploring activities she might find inherently enjoyable, even if they aren't in a traditional gym setting. This supports her autonomy and helps shift her motivation along the continuum.",
    distractorExplanations: [
      { optionIndex: 0, text: "Using scare tactics or emphasizing negative health consequences rarely builds intrinsic motivation and can cause resistance." },
      { optionIndex: 2, text: "A high-intensity workout for someone who dislikes gyms is likely to reinforce negative feelings and decrease self-efficacy." },
      { optionIndex: 3, text: "Forcing a strict gym program ignores her stated preferences and thwarts her need for autonomy, reducing adherence." }
    ],
    competency: "behavior-change",
    difficulty: "hard",
    type: "scenario",
    tags: ["motivation", "SDT", "trainer strategies"]
  },
  {
    id: "q_behavior_022",
    text: "Mark has been attending training sessions sporadically for three weeks. He often cancels, stating he is too busy with work. When he does attend, he complains about the difficulty. He is currently in the contemplation stage. What is the BEST approach for his trainer to take?",
    options: [
      "Implement a strict cancellation policy with financial penalties to force attendance.",
      "Spend the next session exploring his ambivalence and the pros and cons of prioritizing exercise.",
      "Increase the intensity of the workouts when he does attend to maximize his limited time.",
      "Drop him as a client because he is not fully committed to the process."
    ],
    correctIndex: 1,
    explanation: "Mark's behavior and complaints indicate he is struggling with ambivalence, typical of the contemplation stage. Rather than punishing him or ignoring the issue, the trainer should use motivational interviewing techniques to explore his ambivalence. Discussing the decisional balance (pros and cons) helps Mark vocalize his own reasons for change and clarifies the barriers he faces.",
    distractorExplanations: [
      { optionIndex: 0, text: "Financial penalties are a punitive extrinsic motivator that does not resolve his underlying ambivalence or build commitment." },
      { optionIndex: 2, text: "Increasing intensity when he already complains about difficulty will lower self-efficacy and increase the likelihood of quitting." },
      { optionIndex: 3, text: "Dropping him is a failure to utilize behavior change skills; ambivalence is a normal part of the process that trainers must navigate." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "scenario",
    tags: ["stages of change", "ambivalence", "contemplation"]
  },
  {
    id: "q_behavior_023",
    text: "Jessica is a client in the action stage. She has been walking for 30 minutes, 4 days a week for the past two months. Recently, it has started getting dark earlier, and she feels unsafe walking outside in the evening. She missed two walks last week. How should the trainer intervene?",
    options: [
      "Tell her she needs to wake up at 5:00 AM to walk instead.",
      "Help her identify alternative, safe indoor activities or adjust her schedule.",
      "Remind her that missing workouts will stall her weight loss progress.",
      "Re-administer a baseline fitness assessment to show her the progress she is risking."
    ],
    correctIndex: 1,
    explanation: "Jessica is facing an environmental barrier that threatens her consistency in the action stage. The trainer's role is to facilitate problem-solving. By collaboratively identifying alternative indoor activities or adjusting her schedule, the trainer empowers her to overcome the barrier, thereby preventing a relapse and maintaining self-efficacy.",
    distractorExplanations: [
      { optionIndex: 0, text: "Dictating a 5:00 AM schedule ignores her autonomy and may not be realistic or appealing to her." },
      { optionIndex: 2, text: "Using guilt regarding weight loss is a negative extrinsic motivator and does not address the practical barrier of safety." },
      { optionIndex: 3, text: "Re-assessing does not solve the immediate environmental problem preventing her from exercising safely." }
    ],
    competency: "behavior-change",
    difficulty: "easy",
    type: "scenario",
    tags: ["stages of change", "action", "barriers"]
  },
  {
    id: "q_behavior_024",
    text: "David wants to improve his nutrition but feels overwhelmed by the idea of meal prepping for the whole week. He says, 'It's just too much work, I'll never stick to it.' Which response utilizes the OARS skill of Affirmation?",
    options: [
      "Why don't we just start with prepping one meal a day instead of the whole week?",
      "It sounds like the thought of prepping all your meals at once is causing a lot of stress.",
      "You've shown great dedication in your workouts; you have the discipline to tackle this too.",
      "Let's summarize: you want to eat better, but meal prepping takes up too much time."
    ],
    correctIndex: 2,
    explanation: "An affirmation involves acknowledging a client's strengths, efforts, or past successes. By highlighting David's dedication in his workouts, the trainer affirms his inherent discipline and capabilities. This builds self-efficacy and reframes his self-perception, making the new challenge seem more manageable.",
    distractorExplanations: [
      { optionIndex: 0, text: "This is offering a solution or advice, not an affirmation of the client's strengths." },
      { optionIndex: 1, text: "This is a reflective listening statement, identifying his feeling of stress, but it is not an affirmation." },
      { optionIndex: 3, text: "This is a summary statement, gathering the points of the conversation, not an affirmation." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "scenario",
    tags: ["motivational interviewing", "OARS", "affirmation"]
  },
  {
    id: "q_behavior_025",
    text: "During a goal-setting session, Maria sets a goal to 'run a marathon in 3 years.' While this is a great long-term vision, the trainer knows she needs more immediate focus. What is the most appropriate next step for the trainer?",
    options: [
      "Tell her that a 3-year goal is too far away and she must choose a 3-month goal instead.",
      "Accept the goal as is and begin training her as a marathon runner immediately.",
      "Help her break down the long-term vision into short-term SMART process goals.",
      "Ask her to focus on strength training first before considering any running goals."
    ],
    correctIndex: 2,
    explanation: "Long-term goals are inspiring, but they lack the immediacy required to drive daily behavior. The trainer should use the long-term vision to collaboratively create short-term, actionable process goals (e.g., 'run 3 times this week for 20 minutes'). This connects daily actions to the long-term vision, ensuring continuous progress and motivation.",
    distractorExplanations: [
      { optionIndex: 0, text: "Dismissing her long-term vision can damage rapport; the trainer should guide her, not dictate timelines." },
      { optionIndex: 1, text: "Training exclusively for a marathon without setting intermediate goals can lead to burnout or loss of focus over a 3-year span." },
      { optionIndex: 3, text: "Redirecting her entirely to strength training ignores her stated desire and violates the principle of client autonomy." }
    ],
    competency: "behavior-change",
    difficulty: "easy",
    type: "scenario",
    tags: ["goal setting", "process goals"]
  },
  {
    id: "q_behavior_026",
    text: "Tom, a 55-year-old client, is very nervous about using free weights. He says, 'I'm afraid I'm going to hurt my back like I did ten years ago.' According to self-efficacy theory, how should the trainer structure his first few sessions?",
    options: [
      "Have him watch videos of other clients his age lifting heavy weights safely.",
      "Explain the biomechanics of lifting to assure him his back is safe.",
      "Start with very light, highly controlled machine exercises to ensure immediate, pain-free success.",
      "Encourage him verbally by constantly saying, 'You can do this, it's perfectly safe!'"
    ],
    correctIndex: 2,
    explanation: "Tom's self-efficacy is low due to a negative past experience. The most powerful way to build self-efficacy is through mastery experiences (past performance). By starting with highly controlled, safe exercises that guarantee success without pain, the trainer replaces the old, negative memory with a new, positive mastery experience, building his confidence to progress.",
    distractorExplanations: [
      { optionIndex: 0, text: "Vicarious experience (watching others) is helpful, but less powerful than his own direct mastery experience." },
      { optionIndex: 1, text: "Education (verbal persuasion) is rational but often fails to overcome deep-seated emotional fears." },
      { optionIndex: 3, text: "Verbal persuasion provides a temporary boost but does not substitute for the physical proof of a mastery experience." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "scenario",
    tags: ["self-efficacy", "mastery experience"]
  },
  {
    id: "q_behavior_027",
    text: "Lisa mentions, 'I really enjoy how energized I feel after our morning sessions, but I hate missing out on late-night TV shows.' She is exhibiting ambivalence. Which motivational interviewing technique is BEST suited to address this specific statement?",
    options: [
      "A double-sided reflection",
      "An open-ended question about her favorite TV shows",
      "Directing her to record her favorite shows to watch later",
      "Asking her to rate the importance of energy versus television"
    ],
    correctIndex: 0,
    explanation: "A double-sided reflection is the perfect tool for addressing ambivalence. The trainer reflects both sides of the client's statement: 'On the one hand, you love the energy you get from morning workouts, and on the other hand, it's hard to give up your late-night shows.' This highlights the discrepancy without judgment, prompting the client to evaluate their priorities.",
    distractorExplanations: [
      { optionIndex: 1, text: "Asking about TV shows distracts from the core issue of behavior change and ambivalence." },
      { optionIndex: 2, text: "Offering a solution (recording shows) bypasses the client's process of resolving their own ambivalence." },
      { optionIndex: 3, text: "While an importance ruler is a tool, a double-sided reflection is a more natural conversational response to a direct statement of ambivalence." }
    ],
    competency: "behavior-change",
    difficulty: "hard",
    type: "scenario",
    tags: ["motivational interviewing", "reflective listening", "ambivalence"]
  },
  {
    id: "q_behavior_028",
    text: "After 6 weeks, a client complains they haven't lost the 10 pounds they set as an outcome goal. They have, however, perfectly executed their goal of working out 3 times a week. How should the trainer reframe this situation?",
    options: [
      "Agree that progress is slow and drastically cut their daily caloric intake.",
      "Shift the focus to the successful execution of their process goals and the behavioral changes made.",
      "Tell them that outcome goals are actually useless and they should never have set one.",
      "Apologize for the lack of results and offer a free training session."
    ],
    correctIndex: 1,
    explanation: "When outcome goals lag, it's crucial to focus on process goals. The client successfully adopted the behavior (working out 3x/week). The trainer must reframe the narrative from 'failure to lose weight' to 'success in building a healthy habit.' Celebrating this mastery experience builds self-efficacy and encourages adherence, which will eventually lead to the outcome.",
    distractorExplanations: [
      { optionIndex: 0, text: "Drastically cutting calories is a reactive physiological approach that ignores the psychological need to validate their behavioral success." },
      { optionIndex: 2, text: "Outcome goals are not useless; they provide direction. Telling a client they were wrong to set one diminishes their autonomy and rapport." },
      { optionIndex: 3, text: "Apologizing implies the trainer is entirely responsible for the physiological outcome, ignoring the client's successful behavioral changes." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "scenario",
    tags: ["goal setting", "process goals", "reframing"]
  },
  {
    id: "q_behavior_029",
    text: "A client in the precontemplation stage attends a free consultation at the urging of their spouse. They state, 'I don't see why I need a trainer; I feel fine.' What is the most appropriate goal for this session?",
    options: [
      "To convince them to sign a 6-month contract before they leave.",
      "To provide compelling statistics on morbidity rates associated with inactivity.",
      "To build rapport and increase their awareness of the benefits of physical activity without pressure.",
      "To perform a rigorous fitness assessment to prove how unfit they actually are."
    ],
    correctIndex: 2,
    explanation: "For a client in precontemplation (not intending to change), pressure or argument will only build resistance. The primary goal is to establish trust, build rapport, and gently plant seeds of awareness regarding the benefits of change. The trainer should aim to make the client feel heard and respected, which may move them toward contemplation.",
    distractorExplanations: [
      { optionIndex: 0, text: "Pressuring a precontemplator into a commitment will likely result in immediate drop-out or refusal." },
      { optionIndex: 1, text: "While education is part of this stage, aggressively using statistics can be perceived as lecturing, causing defensiveness." },
      { optionIndex: 3, text: "A rigorous assessment aimed at proving them wrong will damage self-efficacy and destroy any potential for a coaching relationship." }
    ],
    competency: "behavior-change",
    difficulty: "easy",
    type: "scenario",
    tags: ["stages of change", "precontemplation"]
  },
  {
    id: "q_behavior_030",
    text: "During a workout, a trainer notices their client, John, is pushing himself extremely hard, to the point of form breakdown, because he is constantly comparing himself to a younger, fitter gym member nearby. How can the trainer best intervene using principles of self-efficacy?",
    options: [
      "Encourage John to lift even heavier so he can beat the younger member.",
      "Redirect John's focus to his own past performance improvements and current form.",
      "Tell John that the other member is likely using performance-enhancing drugs.",
      "Stop the workout immediately and make John stretch for the remainder of the session."
    ],
    correctIndex: 1,
    explanation: "John is negatively using vicarious experience (comparison to others) which is causing detrimental behavior. The trainer must redirect his focus back to his own mastery experiences (past performance improvements). By focusing on his personal progress and the process of maintaining good form, the trainer grounds John in intrinsic metrics of success rather than external comparisons.",
    distractorExplanations: [
      { optionIndex: 0, text: "Encouraging competition when form is breaking down is dangerous and reinforces negative extrinsic motivation." },
      { optionIndex: 2, text: "Making assumptions about others is unprofessional and doesn't teach John healthy self-regulation." },
      { optionIndex: 3, text: "Stopping the workout entirely is a punitive measure that doesn't address the psychological root of the issue." }
    ],
    competency: "behavior-change",
    difficulty: "medium",
    type: "scenario",
    tags: ["self-efficacy", "vicarious experience"]
  }
];
