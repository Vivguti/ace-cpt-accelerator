import type { StudyDay } from '@/types';

const day06: StudyDay = {
  dayNumber: 6,
  title: 'Exercise Physiology — Cardiovascular System',
  week: 1,
  subtitle: 'The engine that drives human performance',
  estimatedMinutes: 120,
  topics: ['Heart Anatomy', 'Cardiac Conduction', 'Cardiac Output', 'Stroke Volume', 'Blood Pressure', 'Fick Equation'],
  objectives: [
    'Describe the flow of blood through the four chambers of the heart',
    'Trace the electrical conduction system of the heart',
    'Understand and calculate cardiac output and blood pressure variables',
    'Explain acute responses and chronic adaptations to cardiovascular exercise'
  ],
  keyTerms: [
    {
      term: 'Cardiac output (CO)',
      definition: 'Cardiac output is the total volume of blood pumped by the heart per minute. It is calculated by multiplying heart rate (beats per minute) by stroke volume (blood pumped per beat). A typical resting cardiac output is around 5 liters per minute, but during intense exercise in elite athletes, it can rise to 30-40 liters per minute to meet the massive oxygen demands of working muscles.'
    },
    {
      term: 'Stroke volume (SV)',
      definition: 'Stroke volume is the amount of blood ejected from the left ventricle with each beat of the heart. It is influenced by three main factors: preload (the volume of blood in the ventricle just before contraction), contractility (the forcefulness of the contraction), and afterload (the resistance the heart must overcome to push blood into the aorta). Increasing stroke volume is a primary chronic adaptation to regular aerobic exercise.'
    },
    {
      term: 'Preload',
      definition: 'Preload is the degree of stretch of the cardiac muscle fibers at the end of diastole (the filling phase) just before contraction. According to the Frank-Starling mechanism, an increased volume of blood entering the heart stretches the ventricular walls, causing the muscle fibers to contract more forcefully, thus increasing stroke volume. It is often referred to as end-diastolic volume (EDV).'
    },
    {
      term: 'Afterload',
      definition: 'Afterload is the resistance or pressure that the left ventricle must overcome to eject blood out through the aortic valve and into the systemic circulation. If blood pressure in the aorta is high (hypertension), afterload is increased, forcing the heart to work much harder to pump the same amount of blood. Over time, high afterload can lead to left ventricular hypertrophy, but unlike the healthy enlargement seen in athletes, this is a pathological adaptation.'
    },
    {
      term: 'Fick equation',
      definition: 'The Fick equation states that VO2 (oxygen consumption) equals Cardiac Output (HR x SV) multiplied by the arterial-venous oxygen difference (a-vO2 diff). It mathematically represents how oxygen delivery and oxygen utilization determine a person\'s maximal aerobic capacity (VO2max). It shows that to improve cardiovascular fitness, one must improve either the heart\'s ability to pump blood or the muscles\' ability to extract oxygen from it.'
    },
    {
      term: 'a-vO2 difference',
      definition: 'The arterial-venous oxygen difference represents the amount of oxygen extracted from the blood by the tissues (like skeletal muscle). It is the difference in oxygen content between the arterial blood (coming from the lungs, highly oxygenated) and the venous blood (returning to the heart, oxygen depleted). During exercise, working muscles extract much more oxygen, causing the a-vO2 difference to increase significantly.'
    }
  ],
  lessons: [
    {
      id: 'day06-lesson01',
      title: 'Cardiovascular Physiology',
      estimatedMinutes: 60,
      sections: [
        {
          type: 'table',
          title: 'Heart Anatomy & Blood Flow',
          content: `| THE HEART AND VALVES |
| --- |
| [Body] -> Superior/Inferior Vena Cava |
| v |
| +-----------------+ |
| Right Atrium |
| +--------+--------+ |
| <-- Tricuspid Valve |
| v |
| +-----------------+ |
| Right Ventricle |
| +--------+--------+ |
| <-- Pulmonic Valve |
| v |
| [Lungs] <-- Pulmonary Artery / Vein --> [Lungs] |
| v |
| +-----------------+ |
| Left Atrium |
| +--------+--------+ |
| <-- Bicuspid (Mitral) |
| v |
| +-----------------+ |
| Left Ventricle |
| +--------+--------+ |
| <-- Aortic Valve |
| v |
| [Body] <-- Aorta |`
        },
        {
          type: 'text',
          title: 'Heart Anatomy',
          content: 'The heart is a muscular pump divided into four chambers. The right side (Right Atrium and Right Ventricle) handles deoxygenated blood returning from the body, pumping it to the lungs. The left side (Left Atrium and Left Ventricle) receives oxygenated blood from the lungs and pumps it out to the entire body. \n\nBecause the left ventricle must pump blood against the resistance of the entire systemic circulation, its muscular wall is significantly thicker and stronger than the right ventricle\'s. One-way valves ensure blood flows in the correct direction: Tricuspid (between right atrium/ventricle), Pulmonic (to lungs), Bicuspid/Mitral (between left atrium/ventricle), and Aortic (to body).'
        },
        {
          type: 'table',
          title: 'Cardiac Conduction System',
          content: `| ELECTRICAL PATHWAY OF THE HEART |
| --- |
| 1. SA Node (Sinoatrial) - "The Pacemaker" |
| (Located in upper right atrium) |
| v |
| 2. AV Node (Atrioventricular) |
| (Delays signal so atria can empty) |
| v |
| 3. Bundle of His |
| (Travels down the ventricular septum) |
| v |
| 4. Purkinje Fibers |
| (Spread signal through ventricular walls |
| causing forceful contraction) |`
        },
        {
          type: 'text',
          title: 'Cardiac Output and Stroke Volume',
          content: 'Cardiac Output (CO) = Heart Rate (HR) x Stroke Volume (SV).\n\nStroke volume is determined by Preload, Contractility, and Afterload. Think of the heart like a water balloon used as a pump. \n- Preload is how much water you fill the balloon with before squeezing it. The more water (blood volume returning to the heart), the more the rubber stretches, and the harder it snaps back (Frank-Starling mechanism).\n- Contractility is how hard your hand physically squeezes the balloon. Sympathetic nervous system activation (adrenaline) increases this squeezing force.\n- Afterload is the nozzle on the balloon. If the nozzle is tiny or blocked (high blood pressure in the arteries), you have to squeeze much harder to get the water out.'
        },
        {
          type: 'text',
          title: 'The Fick Equation',
          content: 'VO2 = CO x a-vO2 difference.\n\nThis equation is the Holy Grail of cardiovascular physiology. It tells us that our maximal ability to consume oxygen (VO2max) depends on two things: Delivery and Extraction.\n- Delivery is CO (Heart Rate x Stroke Volume). Does the heart pump enough oxygen-rich blood to the muscles?\n- Extraction is the a-vO2 difference. When the blood gets to the muscles, can the muscles actually pull the oxygen out and use it? \n\nWhen a client trains aerobically for months, their VO2max increases. Why? Because their left ventricle gets stronger (increasing SV and CO) and their muscles build more capillaries and mitochondria (increasing a-vO2 difference).'
        },
        {
          type: 'table',
          title: 'Chronic Adaptations Table',
          content: `| Variable | Untrained Person | Trained Athlete |
| --- | --- | --- |
| (at REST) |  |  |
| Heart Rate | ~70-80 bpm | ~40-50 bpm |
| (Bradycardia) |  |  |
| Stroke Volume | ~60-70 mL/beat | ~100+ mL/beat |
| Cardiac Output | ~5 L/min | ~5 L/min |
| (HR is high, SV is low) | (HR low, SV high) |  |
| Blood Volume | Normal | Increased |`
        },
        {
          type: 'text',
          title: 'Mnemonic & Client Example',
          content: 'Mnemonic for the Fick Equation:\n"VCA" -> VO2 = Cardiac output x A-vO2 diff.\n\nClient Example: Explaining Cardio Benefits\nClient Background: Robert hates cardio because he doesn\'t understand what it does besides make him sweaty.\nTrainer\'s Thought Process: \n"Robert, right now your heart is like a small car engine. It has to rev very fast (high resting heart rate) just to keep you idling. By doing this aerobic training, we are physically remodeling your heart, making the left ventricle larger and stronger (increasing stroke volume). In a few months, your heart will be like a massive truck engine. It will pump more blood with every single beat, meaning it won\'t have to beat as fast while you rest (bradycardia). It saves your heart millions of beats over a lifetime."'
        }
      ]
    }
  ],
  flashcardIds: ['fc_day06_001', 'fc_day06_002', 'fc_day06_003', 'fc_day06_004'],
  questionIds: ['q_day06_001', 'q_day06_002', 'q_day06_003'],
  reflectionPrompt: 'Take your resting heart rate right now (count beats for 15 seconds, multiply by 4). Knowing what you now know about stroke volume, what does your resting HR tell you about your cardiovascular fitness level?',
  checklist: [
    'Read lesson content',
    'Review key terms',
    'Memorize the flow of blood through the heart',
    'Understand the components of the Fick equation'
  ],
  confidenceAreas: [
    'Heart anatomy',
    'Cardiac output mechanics',
    'Physiological adaptations to exercise'
  ]
};

export default day06;
export { day06 };
