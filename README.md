# BFit BJNM — FitQuest

FitQuest is a personalised fitness companion that turns building healthy habits into an engaging daily quest. It helps users create an AI-assisted workout routine, track their progress, keep a streak alive, and stay motivated through friendly competition.

## The problem

Starting a fitness routine is easy; maintaining one is difficult. Generic plans can feel overwhelming, progress is easy to lose sight of, and motivation often fades without a sense of momentum or community.

## Our solution

FitQuest combines a simple personal dashboard with Gemini-powered fitness guidance. Users can choose a training focus, receive a beginner-friendly session, record completed workouts, and see their consistency turn into visible progress.

## Highlights

- Personal onboarding and a dashboard tailored to the user
- Gemini fitness coach for questions about workouts, nutrition, recovery, and wellness
- On-demand four-day workout split: upper body, lower body, core & cardio, and full body
- AI-generated beginner-friendly routines with warm-ups, exercises, rest times, cool-downs, and form tips
- Streaks, XP, weekly quests, fitness score, activity chart, and habit tracker to maintain momentum
- Motivational daily quotes and fitness tips
- Community leaderboard for friendly accountability
- Light/dark theme and responsive desktop/mobile layouts

## Tech stack

- React 19 + Vite
- React Router
- Google Gemini API (`@google/genai`)
- Framer Motion, Canvas Confetti, Lucide React, React Hot Toast
- Browser `localStorage` for local progress persistence

## Run locally

```bash
npm install
```

Create a `.env` file in the project root to enable Gemini features:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key
```

Then start the app:

```bash
npm run dev
```

To create a production build:

```bash
npm run build
```

> The core interface can still be explored without a Gemini key; AI coach and generated-plan requests will require one.

## Hackathon pitch

FitQuest makes fitness feel less like a task to restart and more like a quest worth continuing: personalised guidance, measurable momentum, and a community reason to show up again tomorrow.

