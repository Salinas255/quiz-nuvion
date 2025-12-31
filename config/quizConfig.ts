// ============================================
// QUIZ CONFIGURATION - FULLY EDITABLE
// ============================================
// ⭐ EDIT ALL CONTENT, QUESTIONS, ANSWERS, FEEDBACKS, AND LOGIC HERE ⭐

// ============================================
// WELCOME SCREEN - EDITABLE
// ============================================
export const welcomeConfig = {
  title: "Discover How Fast Your Body Is Really Aging",
  subtitle:
    "Wrinkled skin, low energy, poor sleep, libido changes and stubborn weight gain are not random. They are signals that your cells may be aging faster than they should.",
  description:
    "In less than a minute, this clinical-style questionnaire connects your day‑to‑day symptoms with what is happening inside your cells and reveals an estimated \"Cellular Age\" for your body.",
  ctaButton: "Start Cellular Checkup",
}

// ============================================
// QUESTION & FEEDBACK SYSTEM - EDITABLE
// ============================================
// Each question has answers with scores and personalized feedback blocks

export interface AnswerOption {
  label: string
  score: number // Points assigned (higher = worse cellular energy)
  feedback: {
    title: string
    message: string // Educational content about cellular aging & energy (no NAD+ mention here)
  }
  image?: {
    src: string
    alt?: string
  }
}

export interface QuestionBlock {
  id: string
  category: string
  question: string
  answers: AnswerOption[]
  // Optional: branching rules (for future expansion)
  branching?: {
    condition: string
    goTo?: string
  }
}

// ============================================
// QUIZ QUESTIONS WITH FEEDBACK - EDITABLE
// ============================================
export const quizQuestions: QuestionBlock[] = [
  {
    id: "skin-aging",
    category: "Skin Aging / Wrinkles",
    question: "How would you describe the appearance of your skin over the past 12 months?",
    answers: [
      {
        label: "More wrinkles and fine lines",
        score: 6,
        feedback: {
          title: "Your Skin Is Signaling That Cellular Repair Is Slowing Down",
          message:
            "A fast increase in wrinkles usually means the cells that rebuild collagen and elastin are working slower. Your skin is behaving as if it belonged to an older body – a clear sign that your Cellular Age is running ahead of your real age.",
        },
        image: {
          src: "/images/skin-wrinkles-heavy.png",
          alt: "Visible wrinkles and fine lines"
        },
      },
      {
        label: "Loss of firmness and elasticity",
        score: 5,
        feedback: {
          title: "When Skin Loses Firmness, It's Not Just About Creams",
          message:
            "When skin feels looser and less elastic, the deeper layers are not renewing at the same speed as before. It means your internal \"construction team\" is slowing down and your biological aging is advancing faster than the calendar.",
        },
        image: {
          src: "/images/skin-loss-firmness.png",
          alt: "Loss of skin firmness"
        },
      },
      {
        label: "Looks about the same",
        score: 2,
        feedback: {
          title: "Stable Skin Today Doesn't Mean Aging Is On Pause",
          message:
            "If your skin looks similar, that is positive – but it doesn't mean aging has stopped. After your 30s, skin renewal slows down every year, so this is the ideal moment to act before faster aging becomes clearly visible.",
        },
        image: {
          src: "/images/skin-stable.png",
          alt: "Stable skin appearance"
        },
      },
      {
        label: "Actually improved or stayed very smooth",
        score: 0,
        feedback: {
          title: "Your Skin Is Behaving Younger Than Your Age",
          message:
            "Very smooth, firm skin suggests your cells are still renewing and repairing damage efficiently. Here, your body is aging more slowly; the goal of this assessment is to see whether the rest of your systems are keeping the same pace.",
        },
        image: {
          src: "/images/skin-smooth.png",
          alt: "Smooth, youthful skin"
        },
      },
    ],
  },
  {
    id: "daily-energy",
    category: "Daily Energy",
    question: "How often do you feel your energy \"crash\" during the day?",
    answers: [
      {
        label: "Rarely - I have consistent energy throughout the day",
        score: 0,
        feedback: {
          title: "Your Cells Are Still Powering You Well",
          message:
            "Stable energy from morning to night means your cells are still turning food and oxygen into energy efficiently. The \"power stations\" inside your cells are keeping up with your lifestyle – a pattern of slower aging.",
        },
      },
      {
        label: "Sometimes - A few times per week",
        score: 3,
        feedback: {
          title: "Occasional Energy Dips Are an Early Warning Sign",
          message:
            "Energy crashes a few times per week often mean your cells are starting to struggle with daily demands. It's an early sign that your internal \"battery\" is not charging as well as it used to and that Cellular Age is beginning to accelerate.",
        },
      },
      {
        label: "Often - Most days I feel tired",
        score: 5,
        feedback: {
          title: "Frequent Fatigue Means Your Cells Are Running on Low Power",
          message:
            "When tiredness is part of your routine, it usually means many of your cells are not producing enough energy to support you. This is exactly how a body that is biologically older than its real age behaves.",
        },
      },
      {
        label: "Always - I'm constantly exhausted",
        score: 7,
        feedback: {
          title: "Constant Exhaustion Is a Sign of Advanced Cellular Aging",
          message:
            "Living in constant exhaustion is more than being busy – it means your cells are no longer keeping up with basic energy needs. Day‑to‑day life feels heavier because your Cellular Age is already well ahead of your chronological age.",
        },
      },
    ],
  },
  {
    id: "sleep-quality",
    category: "Sleep Quality",
    question: "How has your sleep been in the last few months?",
    answers: [
      {
        label: "Excellent - I wake up refreshed and restored",
        score: 0,
        feedback: {
          title: "Your Night Is Still Repairing Your Day",
          message:
            "Waking up refreshed means your nights are still repairing, cleaning and resetting your cells. This pattern usually keeps your Cellular Age close to – or even below – the age on your ID.",
        },
      },
      {
        label: "Good - Mostly restful with occasional issues",
        score: 2,
        feedback: {
          title: "Small Cracks in Your Nighttime Repair Process",
          message:
            "Occasional trouble falling or staying asleep is an early sign that your nights are no longer fully restorative. Over time, these small cracks in sleep push your cells to age faster than the calendar suggests.",
        },
      },
      {
        label: "Fair - I often wake up tired",
        score: 4,
        feedback: {
          title: "If You Wake Up Tired, Your Cells Didn’t Fully Recover",
          message:
            "Waking up tired is a clear sign that your body is not entering deep, restorative sleep. Your cells start a new day still carrying yesterday’s damage – a direct accelerator of biological aging.",
        },
      },
      {
        label: "Poor - I rarely sleep well or feel rested",
        score: 6,
        feedback: {
          title: "Chronic Poor Sleep Ages Every System in Your Body",
          message:
            "When good sleep becomes the exception, your cells live in constant \"repair debt\". Hormones, mood, skin, metabolism and immunity all suffer, powerfully driving your Cellular Age upward.",
        },
      },
    ],
  },
  {
    id: "metabolism",
    category: "Metabolism / Weight",
    question: "How does your body respond when you change your diet or activity level?",
    answers: [
      {
        label: "Easy to maintain - My weight is stable",
        score: 0,
        feedback: {
          title: "Your Metabolism Is Still Listening to You",
          message:
            "When weight stays stable and responds to small changes in food or movement, your metabolism is still flexible. Your cells are listening to your lifestyle – a sign that your biological age is under better control.",
        },
      },
      {
        label: "Moderate - Some fluctuations but manageable",
        score: 2,
        feedback: {
          title: "Your Metabolism Is Starting to Slow Down",
          message:
            "If controlling weight is slightly harder than a few years ago, it usually means your metabolism is losing speed. Your cells are not converting calories into energy as efficiently, and internal aging is gaining pace.",
        },
      },
      {
        label: "Difficult - Hard to control my weight",
        score: 5,
        feedback: {
          title: "When Weight Doesn’t Move, It’s a Sign of Metabolic Aging",
          message:
            "Struggling to lose weight even when you “do everything right” is a classic sign of metabolic aging. Your body is storing more and burning less, just like we see when Cellular Age is higher than chronological age.",
        },
      },
      {
        label: "Very difficult - Constant struggle with weight",
        score: 7,
        feedback: {
          title: "A Stubborn Metabolism Is a Red Flag for Accelerated Aging",
          message:
            "When your body almost ignores your efforts, it usually means your metabolic machinery is deeply slowed down. Your cells are behaving like those of a much older body – burning fewer calories and storing more fat.",
        },
      },
    ],
  },
  {
    id: "recovery",
    category: "Strength & Recovery",
    question: "How does your body feel after physical effort or a busy day?",
    answers: [
      {
        label: "Quick - I recover within hours",
        score: 0,
        feedback: {
          title: "Your Body Still Bounces Back Like It Should",
          message:
            "Recovering quickly after effort means your muscles, joints and cells are still repairing daily micro‑damage efficiently – the typical response of a body whose Cellular Age matches or is below its chronological age.",
        },
      },
      {
        label: "Moderate - 1-2 days to fully recover",
        score: 3,
        feedback: {
          title: "Slower Recovery Is a Subtle Sign of Cellular Wear",
          message:
            "Needing one or two days to feel normal again after effort shows that your repair systems are slower than before. This delay is typical of a body whose internal aging is starting to accelerate.",
        },
      },
      {
        label: "Slow - 3-4 days or more",
        score: 5,
        feedback: {
          title: "Taking Several Days to Recover Ages Your Muscles Faster",
          message:
            "If simple efforts leave you sore and drained for days, your cells are taking much longer to repair damage and clear inflammation. This keeps your body in a constant state of “catching up”, raising your Cellular Age.",
        },
      },
      {
        label: "Very slow - Persistent soreness and fatigue",
        score: 7,
        feedback: {
          title: "When Your Body Never Fully Recovers, Aging Accelerates",
          message:
            "Persistent soreness and fatigue even after rest mean your body is not closing the repair cycle. Each new day starts on top of yesterday’s wear and tear – a fast track to an older Cellular Age.",
        },
      },
    ],
  },
  {
    id: "mental-clarity",
    category: "Motivation / Mental Clarity",
    question: "How would you describe your focus, memory and mental clarity?",
    answers: [
      {
        label: "Most of the time - Sharp and clear",
        score: 0,
        feedback: {
          title: "Your Brain Is Still Firing Like It Should",
          message:
            "Feeling mentally sharp most of the time means your brain cells are still communicating quickly and efficiently – a sign that your nervous system is aging well and keeping your Cellular Age in a healthier range.",
        },
      },
      {
        label: "Often - But occasional brain fog",
        score: 2,
        feedback: {
          title: "Those \"Foggy\" Moments Are Not Just in Your Head",
          message:
            "Occasional brain fog, slower thinking or forgetfulness are early signs that your brain cells are not using energy as efficiently. These subtle changes are part of the same process that accelerates aging in the rest of the body.",
        },
      },
      {
        label: "Sometimes - Frequent mental fog",
        score: 4,
        feedback: {
          title: "Frequent Brain Fog Is a Sign of an Aging Brain",
          message:
            "When lack of focus and mental slowness become frequent, your brain is no longer keeping its old rhythm. At the cellular level, this is what we see in a nervous system that is biologically older than the date on your documents.",
        },
      },
      {
        label: "Rarely - Constant brain fog and slow thinking",
        score: 6,
        feedback: {
          title: "A Constantly Tired Mind Points to Advanced Cellular Aging",
          message:
            "Living with constant brain fog and slow thinking strongly suggests your nervous system has entered an advanced aging stage – exactly what we see when the brain’s Cellular Age is many years ahead of the person’s real age.",
        },
      },
    ],
  },
  {
    id: "stress-mood",
    category: "Stress & Mood",
    question: "How often do you feel emotionally drained, overwhelmed or \"on edge\"?",
    answers: [
      {
        label: "Rarely - I handle stress well",
        score: 0,
        feedback: {
          title: "Your Emotional System Still Recovers Well",
          message:
            "Experiencing stress and then returning to balance shows your emotional and hormonal systems are still regulating themselves efficiently. This resilience usually matches a more “youthful” internal age.",
        },
      },
      {
        label: "Sometimes - Occasional stress",
        score: 2,
        feedback: {
          title: "Occasional Emotional Overload Is an Early Sign",
          message:
            "Feeling more reactive or sensitive to stress from time to time means your body is spending more resources than it can replenish to keep you balanced. Over the years, this fuels faster aging of your nervous and hormonal systems.",
        },
      },
      {
        label: "Often - Frequent stress and anxiety",
        score: 5,
        feedback: {
          title: "Living Under Constant Pressure Exhausts Your Cells",
          message:
            "Frequent stress and anxiety keep your body in permanent \"alert\" mode. Over time, this exhausts your cells and accelerates wear in the brain, heart and hormones – exactly what we see when Cellular Age advances too quickly.",
        },
      },
      {
        label: "Always - Constant stress and emotional exhaustion",
        score: 7,
        feedback: {
          title: "Emotional Exhaustion Is a Strong Marker of Accelerated Aging",
          message:
            "Feeling emotionally drained most of the time is not just psychological – it is biological. It means your body no longer has the cellular resources to handle and recover from stress, a clear real‑life sign of advanced Cellular Age.",
        },
      },
    ],
  },
  {
    id: "emotional-impact",
    category: "Motivation / Mental Clarity",
    question: "When you look in the mirror, how do you feel about your appearance?",
    answers: [
      {
        label: "I feel confident and energized",
        score: 0,
        feedback: {
          title: "Self-Image and Cellular Age Are Connected",
          message:
            "Feeling confident about how you look usually reflects a body that is maintaining itself well. When your appearance aligns with how you feel inside, it often means your cells are still doing their job at a good pace.",
        },
      },
      {
        label: "I notice some changes but feel okay overall",
        score: 2,
        feedback: {
          title: "Small Changes Add Up Over Time",
          message:
            "Noticing gradual changes is normal, but it's also your body's way of signaling that cellular repair is slowing down. This is the perfect moment to act before these changes accelerate.",
        },
      },
      {
        label: "I feel frustrated by visible signs of aging",
        score: 5,
        feedback: {
          title: "Visible Aging Reflects What's Happening Inside",
          message:
            "When appearance concerns grow, it usually means your cells are repairing and regenerating more slowly. This frustration is a signal that your Cellular Age may be advancing faster than you'd like.",
        },
      },
      {
        label: "I avoid looking too closely at my reflection",
        score: 7,
        feedback: {
          title: "Emotional Disconnect From Appearance Shows Deep Impact",
          message:
            "Avoiding your reflection isn't just emotional—it often signals that visible aging has reached a point where cellular repair systems are significantly slowed. This is a strong marker of accelerated biological aging.",
        },
      },
    ],
  },
  {
    id: "previous-solutions",
    category: "Basic Info",
    question: "What have you tried before to feel younger and more energized?",
    answers: [
      {
        label: "💊 Vitamins or supplements",
        score: 0,
        feedback: {
          title: "Most Supplements Miss The Root Cause",
          message:
            "Standard vitamins provide nutrients, but they rarely address why your cells aren't using those nutrients efficiently. Targeting cellular energy production directly is what creates real change.",
        },
      },
      {
        label: "🏋️ Diet and exercise programs",
        score: 0,
        feedback: {
          title: "Lifestyle Changes Work Better With Cellular Support",
          message:
            "Diet and exercise are essential, but when your cells are aging faster than they should, these efforts often feel like swimming upstream. Supporting cellular function amplifies everything else you do.",
        },
      },
      {
        label: "😴 Sleep optimization",
        score: 0,
        feedback: {
          title: "Sleep Quality Depends On Cellular Repair Capacity",
          message:
            "Better sleep habits help, but if your cells aren't repairing efficiently during sleep, you'll still wake up tired. Cellular optimization makes your sleep actually restorative.",
        },
      },
      {
        label: "💉 Medical treatments or procedures",
        score: 0,
        feedback: {
          title: "Surface Treatments Don't Change Internal Aging",
          message:
            "Treatments like botox or fillers address symptoms on the outside, but they don't slow the cellular aging happening beneath the surface. Real change starts at the cellular level.",
        },
      },
      {
        label: "❌ Nothing has worked so far",
        score: 0,
        feedback: {
          title: "There's A Reason Nothing Has Worked",
          message:
            "When nothing seems to help, it's usually because you haven't addressed the root cause: how your cells produce energy, repair damage, and regenerate. This is where real transformation begins.",
        },
      },
      {
        label: "🤷 I haven't tried anything yet",
        score: 0,
        feedback: {
          title: "Perfect Timing To Start At The Root",
          message:
            "Starting fresh means you can target the actual cause of accelerated aging from day one. By focusing on cellular function, you'll see results that last instead of quick fixes that fade.",
        },
      },
    ],
  },
  {
    id: "time-commitment",
    category: "Basic Info",
    question: "How much time can you dedicate to improving your cellular health daily?",
    answers: [
      {
        label: "5 minutes per day",
        score: 0,
        feedback: {
          title: "Even 5 Minutes Can Create Significant Change",
          message:
            "Your personalized protocol is designed to fit into just 5 minutes per day. Small, consistent actions at the cellular level compound into transformative results over time.",
        },
      },
      {
        label: "10-15 minutes per day",
        score: 0,
        feedback: {
          title: "This Is The Sweet Spot For Lasting Results",
          message:
            "With 10-15 minutes daily, you can implement your protocol fully and create sustainable cellular changes. This amount of time is enough to see real, measurable improvements.",
        },
      },
      {
        label: "30+ minutes per day",
        score: 0,
        feedback: {
          title: "Your Commitment Sets You Up For Exceptional Results",
          message:
            "Having 30+ minutes daily means you can optimize every aspect of your cellular health protocol. This level of dedication typically produces the fastest and most dramatic transformations.",
        },
      },
      {
        label: "I'm not sure yet",
        score: 0,
        feedback: {
          title: "Your Protocol Will Be Flexible To Your Schedule",
          message:
            "Even if you're unsure about time commitment, your protocol can adapt. The key is consistency, not duration. Even small daily actions create powerful cellular changes.",
        },
      },
    ],
  },
  {
    id: "upcoming-event",
    category: "Basic Info",
    question: "Do you have an upcoming event that motivates you?",
    answers: [
      {
        label: "💍 Wedding or Anniversary",
        score: 0,
        feedback: {
          title: "Special Moments Deserve Your Best Self",
          message:
            "Your celebration is the perfect goal post. We'll factor your timeline into your protocol so you can show up feeling vibrant, energized, and confident.",
        },
      },
      {
        label: "🎉 Reunion or Special Celebration",
        score: 0,
        feedback: {
          title: "Reunions Are More Enjoyable When You Feel Great",
          message:
            "Seeing people after time apart is motivation to be at your best. Your protocol will be timed to help you feel noticeably different by your event.",
        },
      },
      {
        label: "🏖️ Vacation or Photo Shoot",
        score: 0,
        feedback: {
          title: "Look And Feel Your Best For Those Memories",
          message:
            "Whether it's a vacation or photos, you want to feel confident. We'll structure your protocol to maximize visible results by your date.",
        },
      },
      {
        label: "💼 Professional Milestone",
        score: 0,
        feedback: {
          title: "Career Moments Benefit From Peak Energy",
          message:
            "Professional success requires mental clarity and physical presence. Your cellular protocol will optimize both for your important milestone.",
        },
      },
      {
        label: "✨ I just want to feel like myself again",
        score: 0,
        feedback: {
          title: "Feeling Like Yourself Is The Most Important Goal",
          message:
            "You don't need a special event to deserve feeling vibrant and alive. Your protocol focuses on helping you reclaim that daily energy and confidence.",
        },
      },
      {
        label: "❌ No specific event",
        score: 0,
        feedback: {
          title: "Your Health Is Reason Enough",
          message:
            "The best motivation is wanting to live better every single day. Your protocol will be designed for sustainable, long-term cellular optimization.",
        },
      },
    ],
  },
  {
    id: "basic-info",
    category: "Basic Info",
    question: "Please provide your basic information",
    answers: [
      {
        label: "Age",
        score: 0, // Age handled separately
        feedback: {
          title: "",
          message: "",
        },
      },
      {
        label: "Biological sex",
        score: 0, // Sex handled separately
        feedback: {
          title: "",
          message: "",
        },
      },
    ],
  },
]

// ============================================
// SCORING LOGIC - EDITABLE
// ============================================
// ⭐ EDIT THE MULTIPLIER TO ADJUST HOW SCORE AFFECTS CELLULAR AGE ⭐
export const scoringConfig = {
  // Formula: cellularAge = chronologicalAge + (totalScore * multiplier)
  // Higher multiplier = score has more impact on age
  // Lower multiplier = score has less impact on age
  ageMultiplier: 0.65, // ⭐ EDIT THIS VALUE ⭐
  
  // Score ranges for result categorization
  scoreRanges: {
    optimal: { min: 0, max: 10 },      // 0-10 points
    moderate: { min: 11, max: 25 },   // 11-25 points
    high: { min: 26, max: 40 },      // 26-40 points
    veryHigh: { min: 41, max: 100 }, // 41+ points
  },
}

// ============================================
// PROCESSING SCREEN - EDITABLE
// ============================================
export const processingConfig = {
  messages: [
    "Reading the signals your body has been sending…",
    "Connecting your symptoms with your internal aging speed…",
    "Estimating your current Cellular Age…",
  ],
  duration: 3000, // milliseconds per message
}

// ============================================
// TRANSITION SCREENS - MOTIVATIONAL
// ============================================
export const transitionScreens = {
  afterQuestion2: {
    emoji: "💪",
    title: "You're on the right track!",
    message: "Most people don't realize that daily symptoms like poor sleep and low energy are actually cellular aging signals. You're taking the first step to reverse them.",
  },
  afterQuestion4: {
    emoji: "✅",
    title: "Great progress!",
    message: "Based on your answers so far, you're a perfect candidate for a personalized cellular health protocol.",
  },
  afterQuestion6: {
    emoji: "🎯",
    title: "Almost there!",
    message: "Your answers are painting a clear picture of your cellular health. Just a few more questions to create your personalized protocol.",
  },
}

// ============================================
// LOADING MESSAGES - FOR TRANSITIONS
// ============================================
export const loadingMessages = {
  analyzing: "⏳ Analyzing your cellular indicators...",
  calculating: "⏳ Calculating your biological age markers...",
  preparing: "⏳ Preparing your personalized protocol...",
}

// ============================================
// TESTIMONIALS BY CATEGORY - PERSONALIZED
// ============================================
export const testimonialsByCategory = {
  'Skin Aging / Wrinkles': {
    high: {
      name: "Jennifer K.",
      age: 51,
      location: "Miami, FL",
      headline: "My skin looks 7 years younger in 90 days!",
      before: "Deep wrinkles, dull skin, sagging",
      after: "Firm skin, radiant, reduced fine lines",
      quote: "I was watching my skin age rapidly, with deeper wrinkles every month. After understanding my cellular age and following the personalized protocol, my skin is firmer, more radiant, and my friends say I look 7 years younger!",
      image: "/images/testimonial-jennifer.jpg"
    },
    moderate: {
      name: "Lisa M.",
      age: 44,
      location: "Austin, TX",
      headline: "My skin finally stopped looking tired",
      before: "Fine lines appearing, uneven tone",
      after: "Smoother texture, even complexion",
      quote: "I started noticing lines that weren't there before. The personalized approach helped me understand what was happening at the cellular level. Now my skin looks refreshed and people ask what I'm doing differently!",
      image: "/images/testimonial-lisa.jpg"
    },
  },
  'Daily Energy': {
    high: {
      name: "Rachel S.",
      age: 47,
      location: "Seattle, WA",
      headline: "I finally have energy to play with my kids again",
      before: "Exhausted by 2pm, constantly tired",
      after: "Consistent energy all day, feeling vibrant",
      quote: "I was dragging through every afternoon, relying on coffee just to function. After learning about my cellular age and implementing the protocol, I have steady energy from morning to night. I feel like myself again!",
      image: "/images/testimonial-rachel-portrait.jpeg"
    },
    moderate: {
      name: "Amanda T.",
      age: 42,
      location: "Portland, OR",
      headline: "No more afternoon crashes",
      before: "Energy dips, needed naps",
      after: "Stable energy, productive afternoons",
      quote: "Those 3pm energy crashes were ruining my productivity. Understanding my cellular health gave me a roadmap. Now I power through the whole day without needing that second (or third) coffee!",
      image: "/images/testimonial-woman.jpg"
    },
  },
  'Sleep Quality': {
    high: {
      name: "Michelle W.",
      age: 49,
      location: "Boston, MA",
      headline: "Sleeping through the night for the first time in years",
      before: "Waking up 3-4 times, exhausted mornings",
      after: "Deep sleep, waking refreshed",
      quote: "I hadn't slept a full night in 5 years. I was irritable, foggy, and aging fast. The cellular protocol helped me understand why. Now I sleep deeply and wake up feeling 10 years younger!",
      image: "/images/testimonial-michelle.jpg"
    },
    moderate: {
      name: "Sarah L.",
      age: 43,
      location: "Denver, CO",
      headline: "Finally waking up refreshed",
      before: "Restless sleep, tired mornings",
      after: "Better sleep quality, energized mornings",
      quote: "My sleep was okay but not restorative. I'd wake up tired. Learning about cellular repair during sleep was eye-opening. Now my sleep actually recharges me!",
      image: "/images/testimonial-sarah.jpg"
    },
  },
  'Metabolism / Weight': {
    high: {
      name: "Karen D.",
      age: 52,
      location: "Phoenix, AZ",
      headline: "Lost 18 pounds after years of struggling",
      before: "Weight gain despite diet, slow metabolism",
      after: "Steady weight loss, improved energy",
      quote: "Nothing worked anymore. I was eating less and gaining weight. Understanding my cellular metabolism changed everything. I've lost 18 pounds and my energy is back!",
      image: "/images/testimonial-karen-portrait.jpeg"
    },
    moderate: {
      name: "Nicole P.",
      age: 45,
      location: "San Diego, CA",
      headline: "My metabolism finally responds again",
      before: "Slow weight loss, stubborn areas",
      after: "Consistent progress, feeling lighter",
      quote: "My metabolism had slowed to a crawl. The cellular approach helped me understand why traditional diets weren't working. Now my body responds like it did in my 30s!",
      image: "/images/testimonial-nicole-beach.jpg"
    },
  },
  'Strength & Recovery': {
    high: {
      name: "Diana R.",
      age: 50,
      location: "Chicago, IL",
      headline: "No more constant muscle soreness",
      before: "Sore for days, slow recovery",
      after: "Quick recovery, stronger workouts",
      quote: "Exercise left me sore for days. I thought it was just my age. Learning about cellular recovery capacity changed my approach. Now I bounce back fast and feel strong!",
      image: "/images/testimonial-diana.jpg"
    },
    moderate: {
      name: "Jessica H.",
      age: 46,
      location: "Nashville, TN",
      headline: "Recovering faster from workouts",
      before: "Slower recovery, lingering soreness",
      after: "Faster bounce-back, less soreness",
      quote: "Recovery was taking longer than it used to. The cellular protocol helped me understand the repair process. Now I can work out consistently without feeling beat up!",
      image: "/images/testimonial-jessica.jpg"
    },
  },
  'Motivation / Mental Clarity': {
    high: {
      name: "Patricia B.",
      age: 48,
      location: "Minneapolis, MN",
      headline: "Brain fog completely lifted",
      before: "Foggy thinking, poor memory",
      after: "Sharp focus, clear thinking",
      quote: "I was forgetting things, couldn't focus, felt like my brain was aging faster than my body. The cellular approach targeted brain energy. Now I'm sharp, focused, and confident again!",
      image: "/images/testimonial-patricia-portrait.jpeg"
    },
    moderate: {
      name: "Emily C.",
      age: 41,
      location: "Atlanta, GA",
      headline: "My mental clarity is back",
      before: "Occasional brain fog, slow thinking",
      after: "Clear mind, quick recall",
      quote: "I'd have these foggy moments where I just couldn't think clearly. Understanding cellular energy in the brain made sense. Now my mind feels sharp and quick like it used to!",
      image: "/images/testimonial-emily-portrait.jpeg"
    },
  },
  'Stress & Mood': {
    high: {
      name: "Rebecca V.",
      age: 53,
      location: "Dallas, TX",
      headline: "Emotional resilience I thought I'd lost forever",
      before: "Overwhelmed, irritable, anxious",
      after: "Calm, balanced, resilient",
      quote: "Small stresses felt overwhelming. I was snapping at everyone. Learning about cellular stress regulation gave me hope. Now I feel emotionally balanced and can handle life's challenges!",
      image: "/images/testimonial-rebecca.jpg"
    },
    moderate: {
      name: "Laura G.",
      age: 44,
      location: "San Francisco, CA",
      headline: "Feeling more emotionally balanced",
      before: "Mood swings, stress sensitivity",
      after: "Stable mood, better stress response",
      quote: "My moods were up and down, and stress hit me harder than before. The cellular protocol helped me understand the connection. Now I feel more balanced and resilient!",
      image: "/images/testimonial-laura.jpg"
    },
  },
}

// ============================================
// RESULTS SCREEN - EDITABLE
// ============================================
export const resultsConfig = {
  title: "Here Is How Old Your Body Is Behaving Today",
  // This text appears just below the big number. It should explain that every answer is a signal.
  contextIntro:
    "Every answer you just gave is more than a symptom – it is a signal of how fast your body is really aging inside. When we add all of those signals together, we can estimate how old your body is behaving today compared to the age on your documents.",
  
  // Dynamic messages based on score difference
  messages: {
    optimal: {
      result: "You are aging in a healthy, protected range.",
      description:
        "Your answers suggest that, for now, your body is managing daily stress, repair and energy demands relatively well. In several key areas, your cells are behaving close to – or sometimes younger than – your chronological age.",
    },
    moderate: {
      result: "You are {years} years older than your chronological age.",
      description:
        "Your body is already showing early weight gain, tiredness, sleep, skin or mood patterns that we normally see in people older than you. In other words, your cells are aging slightly faster than your birth date suggests – this is the stage where change is still highly reversible.",
    },
    high: {
      result: "You are {years} years older than your chronological age.",
      description:
        "Several of your answers match what we usually see in bodies that have been aging on \"fast forward\" for some years. Fatigue, recovery, weight, skin and emotional patterns all point to a Cellular Age meaningfully higher than your real age.",
    },
    veryHigh: {
      result: "You are {years} years older than your chronological age.",
      description:
        "Your symptom profile fits what we see in advanced cellular aging: the body struggles to recover, energy is low, weight and skin are harder to manage and mood is more fragile. This means your cells are behaving as if you were many years older than you actually are.",
    },
  },
  
  explanation:
    "What you are seeing here is not a label or a diagnosis, but a mirror of how your day‑to‑day symptoms add up inside your body. At the center of this process is a molecule called NAD+, which your cells use to turn food into energy, repair damage and keep mitochondria efficient. When NAD+ levels decline, your cells repair less, recover more slowly and produce less clean energy — and every system starts to feel older: skin, hormones, sleep, mood, metabolism and even your motivation. This is why problems that seem disconnected on the surface – such as wrinkled skin, low drive, stubborn weight and emotional exhaustion – often come from the same underlying issue: accelerated cellular aging.",
  
  solutionTransition:
    "The good news is that Cellular Age is not fixed. By targeting the root cause – how well your cells repair, protect and energize themselves – it is possible to make your body behave younger again. On the next step, you will see a protocol specifically designed to support this reversal.",
}

// ============================================
// RESULT SCREEN COPY - FOR RESULTS PAGE
// ============================================
export const resultScreenCopy = {
  header: {
    title: "Cellular Age Assessment",
    subtitle: "Estimated age based on your functional symptoms and physiological markers.",
  },

  severityBlocks: {
    optimal: {
      headline: "You are aging in a slow, protected range.",
      body: "Your answers suggest that your cells are still repairing, regenerating and producing energy at a healthy pace. This pattern is associated with slower biological aging and stable mitochondrial function.",
    },
    moderate: {
      headline: "You are {{diffYears}} years older than your chronological age.",
      body: "Your results show patterns — in energy, skin, sleep or metabolism — that are commonly seen in people slightly older than you. This indicates that your cells are repairing and regenerating more slowly than expected for your age. This stage is still highly reversible with the right interventions.",
    },
    high: {
      headline: "You are {{diffYears}} years older than your chronological age.",
      body: "Your answers match clinical patterns seen in individuals who have been aging biologically faster than the calendar for several years. Multiple systems — such as energy, mood, sleep and recovery — are moving slower, indicating reduced cellular repair and mitochondrial output.",
    },
    veryHigh: {
      headline: "You are {{diffYears}} years older than your chronological age.",
      body: "Your results indicate advanced cellular aging. Several key systems — energy, recovery, sleep, metabolism and skin renewal — show significant slowdown. This means your cells are functioning like those of someone many years older, with reduced repair capacity and lower mitochondrial efficiency.",
    },
  },

  domains: {
    skinAging: {
      title: "Skin Aging",
      body: "Visible changes in firmness, texture and wrinkle progression indicate slower cellular turnover. When skin renews itself more slowly, deeper mechanisms — such as collagen synthesis, mitochondrial repair and antioxidant defenses — are also declining. This contributes directly to a higher Cellular Age.",
    },
    energyLevels: {
      title: "Energy Levels",
      body: "When daily energy drops, it is usually a sign of reduced mitochondrial output. Lower cellular energy means your \"internal battery\" isn't generating enough fuel to support normal function. This is one of the strongest clinical indicators of accelerated biological aging.",
    },
    sleepQuality: {
      title: "Sleep Quality",
      body: "Poor or inconsistent sleep disrupts nighttime cellular repair. When your body fails to enter deep restorative phases, cells start the day with unresolved damage, lower energy reserves and weakened hormonal balance — all of which push your Cellular Age upward.",
    },
    metabolism: {
      title: "Metabolism & Weight",
      body: "Difficulty controlling weight often reflects slower metabolic signaling at the cellular level. When cells burn less energy and store more fat, it typically means mitochondrial efficiency is declining — a core driver of faster biological aging.",
    },
    recoveryInflammation: {
      title: "Recovery & Inflammation",
      body: "Slow recovery after effort and persistent soreness indicate that your cells are taking longer to repair micro-damage and calm inflammation. Over time, this creates a chronic internal stress load that accelerates age-related decline.",
    },
    mentalClarity: {
      title: "Mental Clarity",
      body: "Foggy thinking, slower recall and reduced focus often stem from lower neuronal energy production. When brain cells cannot generate clean energy efficiently, cognitive aging accelerates — even if mood and appearance seem unchanged.",
    },
    stressMood: {
      title: "Stress & Mood",
      body: "Frequent emotional exhaustion or heightened stress sensitivity typically reflects hormonal and neural systems under strain. When stress regulation becomes inefficient, it increases inflammation and drains cellular energy, pushing Cellular Age higher.",
    },
  },
}

// ============================================
// PERSONALIZED PROTOCOL - BY SEGMENT
// ============================================
export const personalizedProtocol = {
  optimal: {
    badge: "Maintenance Protocol",
    headline: "Keep Your Youth: Maintain Your Optimal Cellular Age",
    body: "Your results show your body is aging at an optimal pace. This protocol is designed to help you maintain your cellular vitality and prevent future decline.",
    description: "This personalized approach explains how your current habits contribute to your optimal cellular age and reveals a targeted protocol that can help you sustain your youthful cellular function and prevent future decline.",
    videoDescription: "Your personalized maintenance protocol",
    ctaButton: "Access Your Maintenance Protocol",
  },
  moderate: {
    badge: "Reversal Protocol",
    headline: "Reverse the Clock: Restore Your Cellular Youth",
    body: "Your body is aging faster than it should, but this is still highly reversible. This protocol targets the specific patterns identified in your assessment to help restore your cellular age.",
    description: "Based on your answers, we've identified key areas where your cells are aging faster than expected. This targeted approach is designed to support cellular repair, boost energy production, and help reverse these early signs of accelerated aging.",
    videoDescription: "Your personalized reversal protocol",
    ctaButton: "Access Your Reversal Protocol",
  },
  high: {
    badge: "Recovery Protocol",
    headline: "Reclaim Your Energy: Comprehensive Cellular Recovery",
    body: "Your results indicate significant cellular aging across multiple systems. This intensive protocol is specifically designed to address the advanced patterns we identified in your assessment.",
    description: "Your symptoms suggest your cells have been aging on 'fast forward' for several years. This comprehensive protocol targets the root causes of accelerated aging to help your body recover its natural repair and regeneration capacity.",
    videoDescription: "Your personalized recovery protocol",
    ctaButton: "Access Your Recovery Protocol",
  },
  veryHigh: {
    badge: "Intensive Protocol",
    headline: "Transform Your Biology: Intensive Cellular Restoration",
    body: "Your assessment reveals advanced cellular aging that requires focused intervention. This intensive protocol is designed for your specific situation to help restore cellular function and vitality.",
    description: "Your results show significant cellular aging across multiple critical systems. This intensive, personalized protocol addresses the fundamental cellular mechanisms identified in your assessment to support comprehensive biological restoration.",
    videoDescription: "Your personalized intensive protocol",
    ctaButton: "Begin Your Transformation Protocol",
  },
}

// ============================================
// PERSONALIZED INSIGHTS - EDITABLE
// ============================================
// These insights are shown based on user's worst-performing categories
export const insightCategories = {
  "skin-aging": {
    title: "Skin Aging",
    insight:
      "Changes in firmness, texture and the speed at which marks appear show how fast your skin cells are renewing themselves. Faster wrinkles usually mean your Cellular Age is advancing quicker on the outside than on the calendar.",
  },
  "daily-energy": {
    title: "Energy Levels",
    insight:
      "Your energy pattern is one of the clearest windows into how your cells are aging. When everyday tasks feel heavier than they used to, it usually means your internal \"battery\" is not charging and discharging as it should.",
  },
  "sleep-quality": {
    title: "Sleep Quality",
    insight:
      "Your nights reveal how much repair your body is actually doing. Shallow, interrupted or non‑restorative sleep keeps your cells in constant repair debt – a direct accelerator of biological aging.",
  },
  "metabolism": {
    title: "Metabolism",
    insight:
      "Difficulty losing weight or keeping it stable shows that your metabolism is behaving as if it belonged to an older body. This is one of the most visible consequences of accelerated Cellular Age.",
  },
  "recovery": {
    title: "Recovery & Inflammation",
    insight:
      "Slow recovery after effort and persistent soreness indicate that your cells are taking longer to repair and to calm inflammation. Over time, this keeps your body in a state of chronic wear and tear.",
  },
  "mental-clarity": {
    title: "Mental Clarity",
    insight:
      "Brain fog, slower thinking and lack of focus are not just mental – they are biological. They show that your brain is not aging at the same speed as your passport would suggest.",
  },
  "stress-mood": {
    title: "Stress & Mood",
    insight:
      "How you handle stress and emotions is a direct expression of how balanced – or overloaded – your nervous and hormonal systems are. The more exhausted they feel, the more your Cellular Age tends to rise.",
  },
}

// ============================================
// RECOMMENDED INTERVENTION - EDITABLE
// ============================================
export const recommendationConfig = {
  heading: "Recommended intervention",
  subheading: "Based on your assessment results",

  // Base clinical summary shown for all users.
  diagnosticSummary:
    "Your assessment indicates a pattern consistent with reduced cellular energy availability. In practice, this means daily demands may be exceeding your cells’ energetic reserve and that core repair processes are not working at full capacity.",

  // Block B – What this means for you (static, life‑impact oriented)
  whatThisMeansIntro:
    "When cellular energy and repair capacity do not keep pace with your current demands, the effects are often felt in day‑to‑day functioning:",
  whatThisMeansPoints: [
    "Energy can feel less predictable, with more frequent dips or difficulty sustaining focus.",
    "Sleep may become lighter or less restorative, with a sense of not fully recovering overnight.",
    "Skin can gradually lose firmness and luminosity as collagen renewal slows.",
    "Recovery from physical or emotional stress may take longer, with more residual soreness or fatigue.",
  ],

  // Per‑category clinical add‑ons that are appended when that domain scores high.
  // These are used both in the Clinical Summary and in Expected Influence Areas.
  summaryByCategory: {
    "skin-aging":
      "Your report of changes in skin texture, firmness or wrinkle depth is consistent with slower collagen turnover and reduced fibroblast activity, processes that rely heavily on adequate NAD+ and mitochondrial output.",
    "daily-energy":
      "Your description of reduced or fluctuating daytime energy aligns with lower ATP production at the cellular level, a common consequence of diminished NAD+ availability.",
    "sleep-quality":
      "Difficulty achieving restorative sleep or waking unrefreshed often reflects disruption of NAD+-dependent circadian repair cycles and overnight metabolic regulation.",
    metabolism:
      "Challenges with weight stability or metabolic responsiveness suggest reduced mitochondrial flexibility in handling glucose and fatty acids.",
    recovery:
      "Slower recovery and persistent soreness following exertion are compatible with impaired tissue repair capacity and delayed resolution of inflammation.",
    "mental-clarity":
      "Symptoms such as brain fog or reduced focus point toward suboptimal neuronal energy metabolism and synaptic efficiency.",
    "stress-mood":
      "Increased stress reactivity or mood variability frequently accompany strain on cellular systems that regulate neurotransmitters and autonomic balance.",
  },

  // Base clinical rationale describing the causal chain from NAD+ decline to symptoms.
  clinicalRationale:
    "NAD+ is a central cofactor for mitochondrial ATP production, DNA repair enzymes, sirtuin signalling and other pathways that maintain tissue integrity. When NAD+ levels fall, cells produce less ATP, repair accumulated damage more slowly, synthesise less collagen, regulate circadian rhythms less precisely and lose metabolic flexibility. Over time, these combined effects manifest as the types of symptoms you reported in your assessment.",

  // Optional per‑category rationale add‑ons that can be surfaced based on top findings.
  rationaleByCategory: {
    "skin-aging":
      "In the skin, reduced NAD+ impairs fibroblast energy, which can slow collagen synthesis and extracellular matrix renewal, leading to visible acceleration of cutaneous aging.",
    "daily-energy":
      "In muscle and other high‑demand tissues, reduced NAD+ compromises oxidative phosphorylation, lowering ATP output and contributing to fatigue and reduced day‑to‑day resilience.",
    "sleep-quality":
      "Within the central nervous system, NAD+-linked pathways help coordinate circadian clocks; when they are underpowered, sleep–wake timing and depth can become less stable.",
    metabolism:
      "At the metabolic level, NAD+ is integral to redox reactions that govern glucose oxidation and lipid handling, so declines can manifest as reduced metabolic flexibility.",
    recovery:
      "In the context of recovery, impaired NAD+-dependent repair and detoxification pathways can prolong inflammatory signaling after physical or metabolic stress.",
    "mental-clarity":
      "For cognition, diminished neuronal NAD+ and ATP can lower the energetic reserve required for sustained attention and information processing.",
    "stress-mood":
      "In mood and stress regulation, underpowered cellular pathways may affect neurotransmitter balance and the ability of the autonomic nervous system to return to baseline after stressors.",
  },

  interventionTitle: "Recommended intervention: Nuvion Protocol",
  interventionDescription:
    "Based on your profile, the following intervention is considered appropriate to support mitochondrial efficiency and NAD+-dependent repair pathways. It is framed as a structured therapeutic plan aimed at stabilising cellular energy, improving repair capacity and supporting a more favourable aging trajectory.",

  // Per‑category labels that can be referenced in the intervention text
  // to list which domains are most relevant (e.g. “sleep, energy, skin”).
  interventionTagsByCategory: {
    "skin-aging": "skin quality",
    "daily-energy": "daytime energy",
    "sleep-quality": "sleep regulation",
    metabolism: "metabolic stability",
    recovery: "recovery and soreness",
    "mental-clarity": "mental clarity",
    "stress-mood": "stress and mood balance",
  },

  protocolName: "Nuvion Protocol",

  // Therapeutic components – mechanism-focused descriptions.
  products: [
    {
      name: "Nuvion NAD+ Booster",
      description:
        "Provides carefully dosed precursors used by endogenous NAD+ synthesis pathways. By replenishing cellular NAD+ pools, it supports mitochondrial ATP production, DNA repair enzymes, sirtuin signalling and other NAD+-dependent processes involved in tissue maintenance, collagen turnover, circadian regulation and metabolic control.",
    },
    {
      name: "Nuvion Life App",
      description:
        "Acts as a therapeutic adherence and monitoring system, helping to structure sleep, activity, nutrition and stress routines while tracking symptoms and recovery patterns. The aim is to make day‑to‑day behaviours consistently aligned with the biological effects targeted by the protocol.",
    },
  ],

  // More detailed, structured descriptions for each component.
  boosterDetails: {
    whatItIs:
      "A structured NAD+ precursor formulation designed to be absorbed and channelled into your cells’ own NAD+ synthesis pathways.",
    howItWorks:
      "By increasing the availability of NAD+, the booster supports mitochondrial ATP production, DNA repair, sirtuin activity, collagen synthesis and circadian regulation. These pathways sit upstream of how you experience energy, sleep depth, skin quality, metabolic stability and recovery.",
    whatYouMayNotice:
      "Over time many people describe steadier daytime energy, more restorative sleep, gradual improvements in skin texture and firmness, and a greater sense of resilience after physical or emotional demands.",
    image: {
      src: '/images/nuvion-booster.png', // Editable: replace with actual asset or illustration
      alt: 'Illustration of the Nuvion NAD+ Booster component',
    },
  },
  lifeAppDetails: {
    whatItIs:
      "A clinical support application that functions as a therapeutic adherence and feedback system for the protocol.",
    howItWorks:
      "The app helps you organise sleep timing, physical activity, nutrition and stress‑management in a way that reinforces circadian stability and metabolic rhythm. It also allows you to track symptoms and recovery patterns so that adjustments can be made in a structured way.",
    whatYouMayNotice:
      "With consistent use, many individuals find it easier to maintain the routines that support cellular repair, notice earlier when patterns begin to drift, and feel more in control of their progress over weeks and months.",
    image: {
      src: '/images/nuvion-life-app.png', // Editable: replace with actual asset or illustration
      alt: 'Illustration of the Nuvion Life App support system',
    },
  },

  // Expected influence areas – used to generate personalized bullets.
  effectsByCategory: {
    "skin-aging":
      "Dermal matrix renewal and collagen maintenance, which may gradually influence skin firmness and visible aging.",
    "daily-energy":
      "Daytime ATP availability and mitochondrial resilience, with potential for more consistent perceived energy.",
    "sleep-quality":
      "NAD+-linked circadian and repair processes that underpin sleep continuity and overnight restoration.",
    metabolism:
      "Glucose handling, insulin sensitivity and mitochondrial metabolic flexibility in response to diet and activity.",
    recovery:
      "Resolution of post‑exertional inflammation and tissue repair dynamics following physical or metabolic stress.",
    "mental-clarity":
      "Neuronal energy metabolism and synaptic function, which can affect clarity, focus and cognitive endurance.",
    "stress-mood":
      "Cellular pathways involved in neurotransmitter regulation and autonomic balance during and after stress.",
  },

  // Block D – Clinical benefits you can realistically expect
  realisticBenefits: [
    "More predictable daytime energy with fewer pronounced dips.",
    "Improved continuity and depth of sleep.",
    "Gradual improvement in skin tone, texture and firmness.",
    "More efficient recovery from physical or emotional stressors.",
    "Clearer metabolic signals around appetite, glucose handling and weight regulation.",
    "Greater stability in mental clarity and focus.",
  ],

  // Block E – Clinical-style testimonials (matter-of-fact, aggregated experience)
  testimonials: [
    "“Within the first month my afternoon energy dips became less frequent.”",
    "“Sleep felt more continuous, with fewer awakenings.”",
    "“By around week four my skin looked less dull.”",
    "“Recovery after exercise felt more predictable, with less lingering soreness.”",
  ],

  // Block F – Expected timeline of improvements
  timelinePhases: [
    {
      label: "Days 7–14",
      description: "Early functional adjustments",
      points: [
        "Subtle improvements in morning energy stability.",
        "Initial changes in sleep continuity and ease of falling asleep.",
        "A gradual reduction in the sense of “biological fatigue” at baseline.",
      ],
    },
    {
      label: "Weeks 3–6",
      description: "Consolidation of cellular support",
      points: [
        "More consistent daytime energy patterns with fewer pronounced crashes.",
        "Perceptible changes in skin texture, tone and overall radiance as collagen dynamics stabilise.",
        "Improved regularity in metabolic responses, including appetite, weight stability and post‑meal sensations.",
        "Greater resilience to everyday stressors, with quicker return to baseline after demands.",
      ],
    },
    {
      label: "Months 2–3",
      description: "Deeper structural adaptation",
      points: [
        "Ongoing improvements in perceived resilience and capacity to recover from exertion or stress.",
        "Progressive support for collagen remodelling and dermal matrix quality.",
        "A more favourable trajectory of cellular aging as energy and repair pathways remain better resourced over time.",
      ],
    },
  ],

  // Block G – Why starting now matters
  whyNow:
    "The longer key cellular pathways operate with reduced NAD+ and constrained energy, the more repair tends to fall behind and small deficits accumulate. Intervening earlier helps stabilise these processes before they are more firmly established, supporting preservation rather than gradual erosion of energy and resilience.",

  // Block F (summary text, still used in some parts of the UI if needed)
  timeframe:
    "Many individuals begin to notice changes in energy stability, sleep regularity or recovery responsiveness within several weeks as cellular energy pathways are better supported. Structural changes in tissue resilience and metabolic control typically progress more gradually over subsequent months.",

  safetyNote:
    "This protocol is frequently incorporated into longevity‑focused and metabolic health programmes and is generally well tolerated. It is designed to support essential cellular processes; dose, duration and any concomitant therapies should always be reviewed with your healthcare professional.",

  // Block J – Clinical CTA copy (can be customised)
  ctaButton: "Start your cellular restoration plan",
}
