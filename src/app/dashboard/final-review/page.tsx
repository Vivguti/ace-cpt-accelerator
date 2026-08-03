'use client';
import { useState } from 'react';
import { finalReviewData } from '@/data/final-review';
import { studyDays } from '@/data/curriculum';
import { flashcards } from '@/data/flashcards';
import {
  Star, BookOpen, Calculator, GitBranch, AlertTriangle,
  CheckCircle2, Users, Brain, ClipboardCheck
} from 'lucide-react';
import Link from 'next/link';

type Tab = 'concepts' | 'formulas' | 'flowcharts' | 'populations' | 'traps' | 'checklist';

const tabs: { id: Tab; label: string; icon: typeof Star }[] = [
  { id: 'concepts', label: 'Key Concepts', icon: Brain },
  { id: 'formulas', label: 'Formulas', icon: Calculator },
  { id: 'flowcharts', label: 'Flowcharts', icon: GitBranch },
  { id: 'populations', label: 'Special Populations', icon: Users },
  { id: 'traps', label: 'Exam Traps', icon: AlertTriangle },
  { id: 'checklist', label: 'Day-Before Checklist', icon: ClipboardCheck },
];

const dayBeforeChecklist = [
  'Review all 7 competency flashcard decks (quick pass)',
  'Re-read your Week 4 key terms summary',
  'Go through the "common exam traps" section one more time',
  'Pack valid government-issued photo ID for exam day',
  'Confirm your Pearson VUE test center address and arrival time',
  'Set two alarms for exam day morning',
  'Prepare a healthy, protein-rich breakfast plan',
  'Get 8+ hours of sleep — do NOT stay up cramming',
  'Review the ACE IFT Model phases one final time',
  'Remind yourself: You have studied for 30 days. You are ready.',
];

export default function FinalReviewPage() {
  const [activeTab, setActiveTab] = useState<Tab>('concepts');
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  // Gather real key terms from the curriculum as "concepts"
  const keyConcepts = studyDays.flatMap(day =>
    day.keyTerms.map(kt => ({
      id: `${day.dayNumber}-${kt.term}`,
      term: kt.term,
      definition: kt.definition,
      domain: `Week ${day.week} — ${day.title}`,
      dayNumber: day.dayNumber
    }))
  );

  return (
    <div className="space-y-8 animate-fade-up">
      <div>
        <h1 className="text-3xl font-black mb-2">Final Review Hub 🎓</h1>
        <p className="text-muted-foreground">
          Everything you need the week before your ACE-CPT exam. {flashcards.length} cards reviewed,{' '}
          {keyConcepts.length} concepts mastered.
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 text-center">
          <div className="text-2xl font-black text-primary mb-1">{studyDays.length}</div>
          <div className="text-xs text-muted-foreground">Days of Content</div>
        </div>
        <div className="glass-panel p-4 text-center">
          <div className="text-2xl font-black text-primary mb-1">{keyConcepts.length}</div>
          <div className="text-xs text-muted-foreground">Key Concepts</div>
        </div>
        <div className="glass-panel p-4 text-center">
          <div className="text-2xl font-black text-[#6B3A8A] mb-1">{flashcards.length}</div>
          <div className="text-xs text-muted-foreground">Flashcards</div>
        </div>
        <div className="glass-panel p-4 text-center">
          <div className="text-2xl font-black text-amber-400 mb-1">{finalReviewData.formulas.length}</div>
          <div className="text-xs text-muted-foreground">Key Formulas</div>
        </div>
      </div>

      {/* Tab nav */}
      <div className="flex flex-wrap gap-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-primary text-primary-foreground'
                : 'glass-panel text-muted-foreground hover:text-foreground'
            }`}
          >
            <tab.icon size={15} /> {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="glass-panel p-6">
        {activeTab === 'concepts' && (
          <div>
            <h2 className="text-xl font-bold mb-6">
              {keyConcepts.length} Key Concepts from the 30-Day Curriculum
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {keyConcepts.slice(0, 60).map((concept) => (
                <Link href={`/dashboard/study-plan/${concept.dayNumber}`} key={concept.id} className="p-4 rounded-xl bg-muted/40 border border-border/50 hover:border-primary/50 hover:bg-muted/80 transition-all block group">
                  <div className="flex justify-between items-start">
                    <div className="font-semibold text-primary mb-1 group-hover:underline">{concept.term}</div>
                    <div className="text-xs font-bold text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded-full shrink-0">Day {concept.dayNumber}</div>
                  </div>
                  <div className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {concept.definition}
                  </div>
                  <div className="text-xs text-muted-foreground/60 mt-2">{concept.domain}</div>
                </Link>
              ))}
            </div>
            {keyConcepts.length > 60 && (
              <p className="text-center text-sm text-muted-foreground mt-6">
                Showing 60 of {keyConcepts.length} concepts. Review all concepts in the flashcard deck.
              </p>
            )}
          </div>
        )}

        {activeTab === 'formulas' && (
          <div>
            <h2 className="text-xl font-bold mb-6">Essential Formulas & Equations</h2>
            <div className="space-y-4">
              {[
                { name: 'Cardiac Output', eq: 'CO = HR × SV', app: 'Heart rate times stroke volume gives total blood pumped per minute.', ex: 'At rest: 70 bpm × 70 ml = ~5,000 ml/min', day: 8 },
                { name: 'VO2 (Fick Equation)', eq: 'VO2 = CO × a-vO2 difference', app: 'Measures oxygen consumption — the gold standard of cardiovascular fitness.', ex: 'Higher values = better aerobic fitness', day: 8 },
                { name: 'Karvonen (Target HR)', eq: 'THR = ((HRmax − HRrest) × %intensity) + HRrest', app: 'Heart Rate Reserve method for prescribing exercise intensity.', ex: '60% for 50-yo (HRmax=170, rest=60): ((170-60)×0.60)+60 = 126 bpm', day: 8 },
                { name: 'BMI', eq: 'BMI = weight(kg) / height(m)²', app: 'Rough measure of body composition. Normal: 18.5–24.9.', ex: '70 kg / (1.75m)² = 22.9 — normal range', day: 4 },
                { name: 'MET Calories', eq: 'Kcal/min = MET × 3.5 × weight(kg) / 200', app: 'Estimates caloric expenditure from metabolic equivalent of task.', ex: 'Running (10 MET), 70kg: 10 × 3.5 × 70 / 200 = 12.25 kcal/min', day: 8 },
                { name: '1RM Estimation (Epley)', eq: '1RM = weight × (1 + reps/30)', app: 'Estimates one-repetition maximum without maximal testing.', ex: '100 lbs × 10 reps: 100 × (1 + 10/30) = 133 lbs estimated 1RM', day: 9 },
                { name: 'Heart Rate Max (Age-Predicted)', eq: 'HRmax = 220 − age', app: 'Simple estimate of maximum heart rate. Not perfectly accurate.', ex: '40-year-old: 220 − 40 = 180 bpm', day: 8 },
                { name: 'Blood Pressure (MAP)', eq: 'MAP ≈ DBP + (1/3)(SBP − DBP)', app: 'Mean arterial pressure — average pressure in arteries during one cardiac cycle.', ex: '120/80: 80 + (1/3)(40) = ~93 mmHg', day: 4 },
              ].map((f, i) => (
                <Link href={`/dashboard/study-plan/${f.day}`} key={i} className="p-5 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/50 hover:bg-muted/80 transition-all block group">
                  <div className="flex justify-between items-start mb-1">
                    <div className="font-bold text-primary group-hover:underline">{f.name}</div>
                    <div className="text-xs font-bold text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded-full">Day {f.day}</div>
                  </div>
                  <code className="text-sm bg-black/5 px-3 py-1.5 rounded-lg font-mono block mb-2">{f.eq}</code>
                  <p className="text-sm text-muted-foreground mb-1">{f.app}</p>
                  <p className="text-xs text-muted-foreground/70 italic">Example: {f.ex}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'flowcharts' && (
          <div>
            <h2 className="text-xl font-bold mb-6">Decision Flowcharts</h2>
            <div className="space-y-6">
              {[
                { id: 1, title: 'Postural Assessment Flow', description: 'Step-by-step guide to conducting a postural assessment.', steps: ['Static Posture Analysis', 'Movement Screens', 'Flexibility Testing', 'Core Function'], day: 4 },
                { id: 2, title: 'Cardiorespiratory Training Progression', description: 'The phases of cardiorespiratory training in the ACE IFT Model.', steps: ['Base Training', 'Fitness Training', 'Performance Training'], day: 8 },
                { id: 3, title: 'Muscular Training Progression', description: 'The phases of muscular training in the ACE IFT Model.', steps: ['Functional Training', 'Movement Training', 'Load/Speed Training'], day: 9 },
                { id: 4, title: 'Client Consultation Process', description: 'Initial steps for interviewing and assessing a new client.', steps: ['Pre-participation Screening', 'Health History', 'Lifestyle Questionnaire', 'Goal Setting'], day: 2 }
              ].map(chart => (
                <Link href={`/dashboard/study-plan/${chart.day}`} key={chart.id} className="p-5 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/50 hover:bg-muted/80 transition-all block group">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg group-hover:underline">{chart.title}</h3>
                    <div className="text-xs font-bold text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded-full">Day {chart.day}</div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{chart.description}</p>
                  <div className="flex items-center flex-wrap gap-2">
                    {chart.steps.map((step, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="px-3 py-2 bg-primary/10 border border-primary/20 rounded-lg text-sm font-medium">
                          {step}
                        </div>
                        {i < chart.steps.length - 1 && (
                          <span className="text-primary font-bold">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'populations' && (
          <div>
            <h2 className="text-xl font-bold mb-6">Special Populations Quick Reference</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { pop: 'Older Adults (65+)', guidelines: 'Emphasize balance, stability, and functional movements. Avoid high-impact unless cleared. Progress carefully. Include flexibility work.', key: 'Fall prevention is paramount — train proprioception and balance.', day: 20 },
                { pop: 'Youth (under 18)', guidelines: 'Focus on technique over load. Avoid heavy 1RM testing before skeletal maturity. Fun, varied programming. Cleared by physician for competitive training.', key: 'Bodies are still developing — protect growth plates.', day: 20 },
                { pop: 'Pregnancy', guidelines: 'Avoid supine position after 1st trimester, contact sports, high heat/humidity. Continue prior exercise if uncomplicated pregnancy. Walk, swim, or stationary cycle.', key: 'Medical clearance required. Absolute: no diving, contact sports, high altitude.', day: 20 },
                { pop: 'Obesity (BMI ≥30)', guidelines: 'Start low intensity, progress gradually. Seated or supported exercise reduces joint stress. Monitor BP. Emphasize consistency over intensity.', key: 'Weight-bearing exercise is beneficial but must be progressed carefully.', day: 21 },
                { pop: 'Hypertension', guidelines: 'Avoid Valsalva. Avoid isometric exercise at high intensity. Aerobic exercise is first-line treatment. Monitor BP before, during, after sessions.', key: 'Stop if SBP >220 or DBP >105 during exercise.', day: 21 },
                { pop: 'Type 2 Diabetes', guidelines: 'Monitor blood glucose before, during, after. Have fast-acting carbs available. Regular aerobic + resistance training improves insulin sensitivity.', key: 'Hypoglycemia risk: stop if glucose <70 mg/dL.', day: 21 },
                { pop: 'Osteoporosis', guidelines: 'Weight-bearing aerobic exercise and resistance training improve bone density. Avoid forward spinal flexion under load. Fall prevention critical.', key: 'High-impact exercise can be beneficial but needs clearance.', day: 20 },
                { pop: 'Low Back Pain', guidelines: 'Core stabilization before functional movement. Avoid Valsalva and excessive lumbar flexion under load. Start with low-load, high-rep work.', key: 'McKenzie vs. Williams exercises depend on pain direction preference.', day: 22 },
              ].map((p, i) => (
                <Link href={`/dashboard/study-plan/${p.day}`} key={i} className="p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/50 hover:bg-muted/80 transition-all block group">
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-bold text-primary group-hover:underline">{p.pop}</div>
                    <div className="text-xs font-bold text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded-full shrink-0">Day {p.day}</div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{p.guidelines}</p>
                  <div className="flex items-start gap-2 text-xs text-[#B5651D]">
                    <Star size={12} className="shrink-0 mt-0.5" />
                    {p.key}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'traps' && (
          <div>
            <h2 className="text-xl font-bold mb-6">Common ACE-CPT Exam Traps ⚠️</h2>
            <div className="space-y-3">
              {[
                { trap: 'Lactic acid causes DOMS', truth: 'FALSE. DOMS is caused by microscopic muscle damage from eccentric contractions and inflammation. Lactic acid clears within 30-60 minutes of exercise.', day: 3 },
                { trap: 'A personal trainer can diagnose conditions or prescribe diets', truth: 'FALSE. Diagnosis is outside scope of practice. Trainers provide general nutrition information consistent with dietary guidelines — not specific medical nutrition therapy.', day: 28 },
                { trap: 'Stretching before exercise prevents injury', truth: 'NOT PROVEN. Current evidence does not support static stretching before exercise for injury prevention. Dynamic warm-up is recommended pre-exercise.', day: 17 },
                { trap: 'Muscle soreness = good workout', truth: 'NOT RELIABLE. DOMS is not a reliable indicator of workout quality. Adaptation occurs without soreness once the body is trained.', day: 9 },
                { trap: '"No pain, no gain"', truth: 'DANGEROUS. Pain is a warning signal. Trainers must distinguish between discomfort from effort and pain from potential injury.', day: 28 },
                { trap: 'Spot reduction of fat is possible', truth: 'FALSE. Fat loss is systemic. You cannot target fat loss in specific areas through exercise of those areas.', day: 25 },
                { trap: 'Muscle turns into fat if you stop training', truth: 'FALSE. Muscle and fat are different tissues. Muscle atrophies (shrinks); fat can increase if caloric intake remains high.', day: 25 },
                { trap: 'Crunches are the best core exercise', truth: 'MISLEADING. The ACE model emphasizes deep core stability (TVA activation) before superficial crunch movements, especially for beginners and post-rehab clients.', day: 15 },
                { trap: 'Higher heart rate = better cardio training', truth: 'NOT ALWAYS. Training across multiple intensity zones (including low-intensity Zone 1) is important for aerobic base and recovery. Not all training should be maximum effort.', day: 8 },
                { trap: 'Beginners should train like athletes', truth: 'FALSE. The ACE IFT Model begins at Phase 1 (Stability & Mobility) for a reason. Jumping to Phase 4 exercise with an untrained client increases injury risk.', day: 1 },
              ].map((item, i) => (
                <Link href={`/dashboard/study-plan/${item.day}`} key={i} className="p-4 rounded-xl bg-[#B5651D]/5 border border-[#B5651D]/20 hover:border-[#B5651D]/50 hover:bg-[#B5651D]/10 transition-all block group">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <AlertTriangle size={18} className="text-[#B5651D] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-[#B5651D] mb-1 group-hover:underline">Trap: "{item.trap}"</div>
                        <div className="text-sm text-muted-foreground">{item.truth}</div>
                      </div>
                    </div>
                    <div className="text-xs font-bold text-[#B5651D]/80 bg-[#B5651D]/10 px-2 py-0.5 rounded-full shrink-0">Day {item.day}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'checklist' && (
          <div>
            <h2 className="text-xl font-bold mb-2">Night-Before Exam Checklist ✅</h2>
            <p className="text-muted-foreground text-sm mb-6">
              Check these off the evening before your ACE-CPT exam.
            </p>
            <ul className="space-y-3">
              {dayBeforeChecklist.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 cursor-pointer group"
                  onClick={() => setCheckedItems(prev => ({ ...prev, [i]: !prev[i] }))}
                >
                  {checkedItems[i]
                    ? <CheckCircle2 size={22} className="text-primary shrink-0 mt-0.5" />
                    : <div className="w-5 h-5 rounded-full border-2 border-muted-foreground shrink-0 mt-0.5 group-hover:border-primary transition-colors" />
                  }
                  <span className={`text-base leading-relaxed ${checkedItems[i] ? 'line-through text-muted-foreground' : ''}`}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {Object.values(checkedItems).filter(Boolean).length === dayBeforeChecklist.length && (
              <div className="mt-8 text-center glass-panel p-8 border border-primary/30">
                <div className="text-5xl mb-4">🎓</div>
                <h3 className="text-2xl font-bold text-primary mb-2">You're Ready!</h3>
                <p className="text-muted-foreground">
                  You've completed 30 days of preparation. Trust your preparation.
                  Walk in confident — you've got this!
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
