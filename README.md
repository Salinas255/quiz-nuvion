# Nuvion Protocol - Interactive Quiz Funnel with Instant Feedback

A fully-editable, modular quiz funnel with **instant educational feedback** after each answer, designed to educate users about cellular energy, NAD+, and accelerated aging.

## 🎯 Core Feature: Question → Answer → Instant Feedback

**Every answer triggers an educational feedback block** that:
- Educates about cellular energy and NAD+
- Builds awareness about accelerated aging
- Connects symptoms to cellular decline
- Prepares the lead for the final diagnosis + offer

## 📱 Complete Quiz Flow

1. **Welcome Screen** (`/welcome`) - Introduction
2. **Interactive Questions** (`/quiz`) - 7 questions with **instant feedback after each answer**
3. **Basic Info** - Age and biological sex
4. **Processing Screen** (`/processing`) - Animated calculation
5. **Results Page** (`/results`) - Dynamic results + **personalized insights**
6. **Recommendation** (`/recommendation`) - Nuvion Protocol offer

## ✨ Key Features

### Instant Feedback System
- Each answer shows an educational feedback block
- Explains what the answer means in terms of cellular energy
- Connects symptoms to NAD+ decline and mitochondrial function
- Builds awareness and educates the user

### Personalized Insights
- Automatically shows top 3 worst-performing categories
- Custom insights based on user's answers
- Connects symptoms to cellular aging

### Fully Editable
- All content in `config/quizConfig.ts`
- Questions, answers, feedbacks, scoring - everything editable
- Clear comments and instructions

## 🛠️ How to Edit

### ⭐ ALL CONTENT IS IN `config/quizConfig.ts` ⭐

#### 1. Edit Welcome Screen
```typescript
export const welcomeConfig = {
  title: "Discover Your True Cellular Age",
  subtitle: "...",
  description: "...",
  ctaButton: "Start Assessment",
}
```

#### 2. Edit Questions & Feedback
Each question has:
- Question text
- Multiple answer options
- **Feedback block for each answer** (title + educational message)

```typescript
{
  id: "skin-aging",
  category: "Skin Aging / Wrinkles",
  question: "How would you describe your skin's appearance?",
  answers: [
    {
      label: "More wrinkles",
      score: 6,
      feedback: {
        title: "Cellular Energy Decline Affects Collagen",
        message: "When your cells produce less NAD+..."
      }
    },
    // ... more answers
  ]
}
```

#### 3. Edit Scoring Formula
```typescript
export const scoringConfig = {
  ageMultiplier: 0.65, // ⭐ EDIT THIS ⭐
  // Formula: cellularAge = chronologicalAge + (totalScore * multiplier)
}
```

#### 4. Edit Personalized Insights
```typescript
export const insightCategories = {
  "skin-aging": {
    title: "Skin Aging",
    insight: "Your skin health indicates..."
  },
  // ... more categories
}
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

## 📁 Project Structure

```
├── app/
│   ├── welcome/          # Screen 1
│   ├── quiz/             # Screen 2 - Questions with feedback
│   ├── processing/       # Screen 3
│   ├── results/          # Screen 4 - Results + insights
│   └── recommendation/  # Screen 5 - Offer
├── components/quiz/
│   ├── QuestionBlock.tsx      # Question with feedback display
│   ├── FeedbackBlock.tsx      # Educational feedback component
│   ├── BasicInfoBlock.tsx     # Age & sex input
│   ├── ResultWidget.tsx       # Results display
│   └── PersonalizedInsights.tsx # Top 3 insights
├── config/
│   └── quizConfig.ts     # ⭐ ALL EDITABLE CONTENT HERE ⭐
└── store/
    └── quizStore.ts      # State management
```

## 🎨 Design Features

- Clean, modern, high-longevity aesthetic
- Smooth animations with Framer Motion
- Responsive design (mobile & desktop)
- Gradient backgrounds
- Educational feedback blocks with icons

## 📝 Questions Included (All Editable)

1. **Skin Aging / Wrinkles** - With feedback about collagen and NAD+
2. **Daily Energy** - With feedback about mitochondrial function
3. **Sleep Quality** - With feedback about circadian rhythm and NAD+
4. **Metabolism / Weight** - With feedback about ATP production
5. **Strength & Recovery** - With feedback about inflammation and NAD+
6. **Mental Clarity** - With feedback about neuronal energy
7. **Stress & Mood** - With feedback about mitochondrial overload
8. **Basic Info** - Age and biological sex

## 🔧 Customization Guide

### To Edit Feedback Messages:
Edit the `feedback` object in each answer option in `config/quizConfig.ts`

### To Add/Remove Questions:
Edit the `quizQuestions` array in `config/quizConfig.ts`

### To Change Scoring:
Edit `scoringConfig.ageMultiplier` in `config/quizConfig.ts`

### To Modify Insights:
Edit `insightCategories` in `config/quizConfig.ts`

## 🎯 Next Steps

1. Customize all content in `config/quizConfig.ts`
2. Adjust colors/styling in component files
3. Add checkout integration to recommendation page
4. Deploy to production

## 📄 License

MIT
