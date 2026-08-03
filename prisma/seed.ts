import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')

  // Clean existing data
  await prisma.reviewHistory.deleteMany()
  await prisma.progress.deleteMany()
  await prisma.flashcard.deleteMany()
  await prisma.question.deleteMany()
  await prisma.lesson.deleteMany()
  await prisma.module.deleteMany()
  await prisma.studyDay.deleteMany()
  await prisma.studyPlan.deleteMany()
  await prisma.user.deleteMany()

  // Create single user (Viv)
  const user = await prisma.user.create({
    data: {
      email: 'viv@example.com',
      name: 'Viv',
      studyStreak: 12,
      targetExamDate: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000), // 18 days from now
    },
  })

  // Create Study Plan
  const plan = await prisma.studyPlan.create({
    data: {
      userId: user.id,
      startDate: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000), // Started 11 days ago (so today is Day 12)
      status: 'ACTIVE',
    },
  })

  // Generate 30 days
  for (let i = 1; i <= 30; i++) {
    const isCompleted = i < 12; // Days 1-11 completed
    const day = await prisma.studyDay.create({
      data: {
        planId: plan.id,
        dayNumber: i,
        dateTarget: new Date(plan.startDate.getTime() + (i - 1) * 24 * 60 * 60 * 1000),
        isCompleted: isCompleted,
      }
    })

    // Add content for Day 12 (Current Day)
    if (i === 12) {
      const mod1 = await prisma.module.create({
         data: {
           dayId: day.id,
           title: "Read Chapter 3: Muscle Physiology",
           type: "LESSON",
           isCompleted: true,
           timeEstimate: 30
         }
      })
      await prisma.lesson.create({
        data: {
          moduleId: mod1.id,
          title: "Introduction to Sliding Filament Theory",
          content: "# The Sliding Filament Theory\n\nMuscles contract when myosin heads bind to actin filaments, pulling them toward the center of the sarcomere."
        }
      })

      await prisma.module.create({
         data: {
           dayId: day.id,
           title: "Review 25 Flashcards",
           type: "FLASHCARDS",
           isCompleted: true,
           timeEstimate: 10
         }
      })

      await prisma.module.create({
        data: {
          dayId: day.id,
          title: "Take Muscle Actions Quiz",
          type: "QUIZ",
          isCompleted: false,
          timeEstimate: 15
        }
      })
      
      await prisma.module.create({
        data: {
          dayId: day.id,
          title: "Anatomy Lab: Agonist & Antagonist",
          type: "LESSON",
          isCompleted: false,
          timeEstimate: 20
        }
      })
    }
  }

  // Create Flashcards
  const flashcards = [
    { front: "What is the primary action of the Pectoralis Major?", back: "Shoulder flexion, internal rotation, and horizontal adduction.", category: "Anatomy", difficulty: "MEDIUM" },
    { front: "Define 'Agonist' in a movement.", back: "The prime mover muscle that creates the main force for a specific movement.", category: "Anatomy", difficulty: "EASY" },
    { front: "What plane of motion does a standard bicep curl occur in?", back: "Sagittal Plane.", category: "Biomechanics", difficulty: "EASY" },
    { front: "What is the antagonist muscle during a seated leg extension?", back: "Hamstrings.", category: "Anatomy", difficulty: "MEDIUM" },
    { front: "Describe the Transverse Plane.", back: "Divides the body into upper and lower halves. Involves rotational movements.", category: "Biomechanics", difficulty: "MEDIUM" },
    { front: "Which muscle group is the primary antagonist during a barbell bench press?", back: "Latissimus Dorsi and Rhomboids (posterior shoulder musculature).", category: "Anatomy", difficulty: "HARD" },
  ];

  for (const fc of flashcards) {
    await prisma.flashcard.create({ data: fc })
  }

  // Create Questions
  const questions = [
    { 
      text: "Which of the following is a characteristic of Type I muscle fibers?",
      options: JSON.stringify(["Fast twitch", "High fatigue resistance", "Anaerobic", "Large motor neuron size"]),
      correctOption: 1,
      explanation: "Type I fibers (slow-twitch) are highly oxidative and resistant to fatigue, making them ideal for endurance activities.",
      category: "Exercise Science",
      difficulty: "HARD"
    },
    {
      text: "During a concentric muscle action, what happens to the muscle?",
      options: JSON.stringify(["It lengthens", "It remains the same length", "It shortens", "It relaxes"]),
      correctOption: 2,
      explanation: "A concentric contraction involves the muscle shortening while generating force to overcome resistance.",
      category: "Exercise Science",
      difficulty: "EASY"
    }
  ]

  for (const q of questions) {
    await prisma.question.create({ data: q })
  }

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
