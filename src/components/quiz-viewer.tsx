"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, ArrowRight, BrainCircuit } from "lucide-react";
import Link from "next/link";

interface Question {
  id: string;
  text: string;
  options: string; // JSON string
  correctOption: number;
  explanation: string;
  category: string;
}

export function QuizViewer({ questions }: { questions: Question[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!questions || questions.length === 0) return <div>No questions available.</div>;

  if (isFinished) {
    return (
      <div className="w-full max-w-2xl mx-auto text-center mt-12 bg-white p-12 rounded-3xl border border-stone-200 shadow-sm">
        <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-primary/10 text-primary mb-6">
          <BrainCircuit className="h-12 w-12" />
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-stone-900 mb-4">Practice Complete!</h2>
        <p className="text-xl text-stone-600 mb-8">You scored <span className="font-bold text-primary">{score}</span> out of {questions.length}.</p>
        
        <Link href="/dashboard/question-bank">
          <Button size="lg" className="rounded-full px-8 font-semibold">Return to Question Bank</Button>
        </Link>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  let parsedOptions: string[] = [];
  try {
    parsedOptions = JSON.parse(currentQ.options);
  } catch(e) {
    parsedOptions = ["Error loading options"];
  }
  
  const isCorrect = selectedOption === currentQ.correctOption;

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
    if (selectedOption === currentQ.correctOption) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(c => c + 1);
    } else {
      setIsFinished(true);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-stone-400 bg-white px-3 py-1 rounded-full border shadow-sm">{currentQ.category}</span>
        <span className="text-sm font-bold text-stone-500 bg-white px-3 py-1 rounded-full border shadow-sm">Q {currentIndex + 1} of {questions.length}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <Card className="shadow-sm border-stone-200 bg-white">
            <CardHeader className="pb-6 pt-8 px-8">
              <CardTitle className="text-2xl leading-relaxed text-stone-900">{currentQ.text}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 px-8 pb-8">
              {parsedOptions.map((opt, idx) => {
                let borderClass = "border-stone-200 hover:border-primary/40 hover:bg-stone-50";
                let icon = null;

                if (isSubmitted) {
                  if (idx === currentQ.correctOption) {
                    borderClass = "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500";
                    icon = <CheckCircle2 className="h-5 w-5 text-emerald-600" />;
                  } else if (idx === selectedOption) {
                    borderClass = "border-rose-500 bg-rose-50 ring-1 ring-rose-500";
                    icon = <XCircle className="h-5 w-5 text-rose-600" />;
                  } else {
                    borderClass = "border-stone-100 opacity-40 bg-stone-50/50";
                  }
                } else if (selectedOption === idx) {
                  borderClass = "border-primary bg-primary/5 ring-1 ring-primary";
                }

                return (
                  <button
                    key={idx}
                    disabled={isSubmitted}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-left p-4 md:p-5 rounded-xl border-2 transition-all flex items-center justify-between group ${borderClass}`}
                  >
                    <span className={`font-semibold ${isSubmitted && idx === currentQ.correctOption ? 'text-emerald-900' : 'text-stone-700 group-hover:text-stone-900'}`}>{opt}</span>
                    {icon}
                  </button>
                );
              })}
            </CardContent>
          </Card>

          {isSubmitted && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.1 }}
              className={`mt-6 p-6 rounded-2xl border shadow-sm ${isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}
            >
              <h3 className={`font-bold text-lg mb-2 flex items-center gap-2 ${isCorrect ? 'text-emerald-800' : 'text-rose-800'}`}>
                {isCorrect ? <><CheckCircle2 className="h-5 w-5"/> Correct!</> : <><XCircle className="h-5 w-5"/> Incorrect</>}
              </h3>
              <p className={`font-medium leading-relaxed ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                {currentQ.explanation}
              </p>
            </motion.div>
          )}

          <div className="mt-8 flex justify-end">
            {!isSubmitted ? (
              <Button 
                size="lg" 
                onClick={handleSubmit} 
                disabled={selectedOption === null}
                className="rounded-full px-8 shadow-sm font-bold tracking-wide"
              >
                Check Answer
              </Button>
            ) : (
              <Button 
                size="lg" 
                onClick={handleNext}
                className="rounded-full px-8 shadow-sm group font-bold tracking-wide"
              >
                {currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Practice'}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
