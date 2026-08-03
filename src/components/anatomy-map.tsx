"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const anatomyData = [
  { id: "pectoralis-major", name: "Pectoralis Major", origin: "Clavicle, sternum, and cartilage of ribs 1-6.", insertion: "Crest of the greater tubercle of the humerus.", action: "Shoulder flexion, internal rotation, horizontal adduction.", exercises: "Bench press, push-ups, chest flys" },
  { id: "latissimus-dorsi", name: "Latissimus Dorsi", origin: "Spinous processes of T7-L5, thoracolumbar fascia, iliac crest.", insertion: "Intertubercular groove of the humerus.", action: "Shoulder extension, adduction, and internal rotation.", exercises: "Pull-ups, lat pulldowns, rows" },
  { id: "deltoid", name: "Deltoid (Ant, Lat, Post)", origin: "Lateral clavicle, acromion, and spine of scapula.", insertion: "Deltoid tuberosity of the humerus.", action: "Shoulder abduction (lateral), flexion (anterior), extension (posterior).", exercises: "Overhead press, lateral raises" },
  { id: "rectus-abdominis", name: "Rectus Abdominis", origin: "Pubic crest and symphysis.", insertion: "Xiphoid process and costal cartilages of ribs 5-7.", action: "Spinal flexion, posterior pelvic tilt.", exercises: "Crunches, leg raises" },
  { id: "gluteus-maximus", name: "Gluteus Maximus", origin: "Posterior ilium, sacrum, and coccyx.", insertion: "Gluteal tuberosity of femur and iliotibial (IT) tract.", action: "Hip extension, external rotation.", exercises: "Squats, deadlifts, hip thrusts" },
  { id: "quadriceps", name: "Quadriceps Femoris", origin: "AIIS (Rectus Femoris) and proximal femur.", insertion: "Tibial tuberosity via the patellar ligament.", action: "Knee extension; Rectus Femoris also assists in hip flexion.", exercises: "Squats, leg extensions, lunges" },
  { id: "hamstrings", name: "Hamstrings", origin: "Ischial tuberosity.", insertion: "Head of fibula and medial condyle of tibia.", action: "Knee flexion, hip extension.", exercises: "Romanian deadlifts, leg curls" },
  { id: "biceps-brachii", name: "Biceps Brachii", origin: "Coracoid process and supraglenoid tubercle of scapula.", insertion: "Radial tuberosity and bicipital aponeurosis.", action: "Elbow flexion, forearm supination.", exercises: "Bicep curls, chin-ups" },
  { id: "triceps-brachii", name: "Triceps Brachii", origin: "Infraglenoid tubercle of scapula and posterior humerus.", insertion: "Olecranon process of ulna.", action: "Elbow extension.", exercises: "Tricep pushdowns, skull crushers, dips" }
];

export function AnatomyMap() {
  const [selectedMuscle, setSelectedMuscle] = useState(anatomyData[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMuscles = anatomyData.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="grid lg:grid-cols-12 gap-8 h-[calc(100vh-160px)] min-h-[600px]">
      <Card className="lg:col-span-5 h-full flex flex-col shadow-sm border-stone-200 bg-white">
        <CardHeader className="pb-4">
          <CardTitle>Muscle Groups</CardTitle>
          <div className="relative mt-2">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            <Input 
              type="text" 
              placeholder="Search muscles..." 
              className="pl-9 rounded-full bg-stone-50 border-stone-200 focus-visible:ring-primary/20"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto px-4 pb-4">
          <div className="space-y-2">
            {filteredMuscles.map(muscle => (
              <button
                key={muscle.id}
                onClick={() => setSelectedMuscle(muscle)}
                className={`w-full text-left px-4 py-3.5 rounded-xl transition-all border ${selectedMuscle.id === muscle.id ? 'bg-primary/5 border-primary ring-1 ring-primary text-primary font-bold shadow-sm' : 'bg-white border-stone-100 text-stone-700 hover:bg-stone-50 hover:border-stone-200 font-medium'}`}
              >
                {muscle.name}
              </button>
            ))}
            {filteredMuscles.length === 0 && (
              <div className="text-center p-6 text-stone-500 text-sm font-medium">
                No muscles found matching "{searchQuery}"
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-7 h-full shadow-sm border-stone-200 bg-white relative overflow-hidden flex flex-col">
        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <CardHeader className="pb-2 pt-10 px-10 relative z-10 shrink-0">
           <span className="text-[10px] uppercase font-bold tracking-widest text-primary mb-2 block">Origin / Insertion / Action</span>
           <CardTitle className="text-4xl text-stone-900 tracking-tight">{selectedMuscle.name}</CardTitle>
        </CardHeader>
        <CardContent className="px-10 py-8 relative z-10 flex-1 overflow-y-auto">
           <AnimatePresence mode="wait">
             <motion.div
               key={selectedMuscle.id}
               initial={{ opacity: 0, y: 15 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -15 }}
               transition={{ duration: 0.25, ease: "easeOut" }}
               className="space-y-8"
             >
               <div>
                  <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Origin</h3>
                  <p className="text-lg font-medium text-stone-800 leading-relaxed">{selectedMuscle.origin}</p>
               </div>
               
               <div>
                  <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Insertion</h3>
                  <p className="text-lg font-medium text-stone-800 leading-relaxed">{selectedMuscle.insertion}</p>
               </div>

               <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10 shadow-sm my-8">
                  <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-2 flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary animate-pulse" /> Primary Action
                  </h3>
                  <p className="text-2xl font-semibold text-stone-900 leading-tight">{selectedMuscle.action}</p>
               </div>

               <div>
                  <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Common Exercises</h3>
                  <div className="flex flex-wrap gap-2">
                     {selectedMuscle.exercises.split(', ').map(ex => (
                       <span key={ex} className="px-4 py-1.5 bg-stone-100 text-stone-700 text-sm font-semibold rounded-full border border-stone-200">
                          {ex}
                       </span>
                     ))}
                  </div>
               </div>
             </motion.div>
           </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}
