const programDays = {
  'Weight Loss': [
    ['Monday', 'Metabolic strength', 'fullBody'], ['Tuesday', 'Cardio intervals', 'cardio'],
    ['Wednesday', 'Mobility reset', 'mobility'], ['Thursday', 'Full body circuit', 'fullBody'],
    ['Friday', 'Core & conditioning', 'core'], ['Saturday', 'Easy movement', 'recovery'], ['Sunday', 'Rest & recover', 'rest'],
  ],
  'Muscle Gain': [
    ['Monday', 'Upper body build', 'upper'], ['Tuesday', 'Lower body build', 'lower'],
    ['Wednesday', 'Active recovery', 'recovery'], ['Thursday', 'Push strength', 'upper'],
    ['Friday', 'Legs & core', 'lower'], ['Saturday', 'Pull & posture', 'upper'], ['Sunday', 'Rest & recover', 'rest'],
  ],
  'Strength': [
    ['Monday', 'Foundational strength', 'fullBody'], ['Tuesday', 'Lower body strength', 'lower'],
    ['Wednesday', 'Mobility & core', 'mobility'], ['Thursday', 'Upper body strength', 'upper'],
    ['Friday', 'Full body power', 'fullBody'], ['Saturday', 'Zone 2 recovery', 'recovery'], ['Sunday', 'Rest & recover', 'rest'],
  ],
  'Endurance': [
    ['Monday', 'Aerobic base', 'cardio'], ['Tuesday', 'Strength support', 'fullBody'],
    ['Wednesday', 'Tempo intervals', 'cardio'], ['Thursday', 'Mobility reset', 'mobility'],
    ['Friday', 'Long easy session', 'cardio'], ['Saturday', 'Core stability', 'core'], ['Sunday', 'Rest & recover', 'rest'],
  ],
  'Stay Fit': [
    ['Monday', 'Full body flow', 'fullBody'], ['Tuesday', 'Cardio & core', 'cardio'],
    ['Wednesday', 'Mobility reset', 'mobility'], ['Thursday', 'Upper body tone', 'upper'],
    ['Friday', 'Lower body tone', 'lower'], ['Saturday', 'Move for joy', 'recovery'], ['Sunday', 'Rest & recover', 'rest'],
  ],
}

const movementLibraries = {
  gym: ['Goblet squat', 'Dumbbell bench press', 'Cable row', 'Romanian deadlift', 'Lat pulldown', 'Pallof press', 'Incline walk'],
  home: ['Bodyweight squat', 'Incline push-up', 'Glute bridge', 'Reverse lunge', 'Dead bug', 'Plank shoulder tap', 'Brisk walk'],
  running: ['Easy jog', 'Running drill', 'Hill walk', 'Tempo run', 'Walking lunge', 'Calf raise', 'Standing plank'],
  yoga: ['Sun salutation', 'Chair pose', 'Low lunge', 'Warrior II', 'Bridge pose', 'Boat pose', 'Child’s pose'],
  hiit: ['Squat to reach', 'Push-up', 'Alternating lunge', 'High knees', 'Glute bridge', 'Mountain climber', 'Fast walk'],
  strength: ['Back squat', 'Overhead press', 'Bent-over row', 'Romanian deadlift', 'Floor press', 'Farmer carry', 'Dead bug'],
}

const dietMeals = {
  Veg: ['Greek yogurt or besan chilla with fruit', 'Dal, seasonal vegetables, roti and salad', 'Paneer or tofu bowl with millet', 'Fruit with roasted chana'],
  Vegan: ['Overnight oats with soy milk and berries', 'Chickpea quinoa bowl with vegetables', 'Tofu stir-fry with brown rice', 'Apple with peanut butter'],
  'Non-Veg': ['Eggs with whole-grain toast and fruit', 'Chicken or fish rice bowl with vegetables', 'Lean protein, vegetables and roti', 'Yogurt with fruit or nuts'],
  Eggetarian: ['Vegetable omelette with toast and fruit', 'Rajma rice bowl with salad', 'Egg curry with roti and vegetables', 'Boiled eggs with fruit'],
}

const goalMessages = {
  'Weight Loss': 'Small, repeatable sessions create the calorie deficit that lasts.',
  'Muscle Gain': 'Eat consistently, train with intent, and let recovery do its work.',
  Strength: 'Strong technique today becomes confident strength tomorrow.',
  Endurance: 'Keep the effort sustainable—your engine is built one session at a time.',
  'Stay Fit': 'A balanced week is a win. Keep making movement part of your day.',
}

const levelPrescription = {
  Beginner: { sets: '3 sets × 8–10 reps', rest: '60–75 sec', intensity: 'Easy to moderate' },
  Intermediate: { sets: '3–4 sets × 10–12 reps', rest: '45–60 sec', intensity: 'Moderate' },
  Advanced: { sets: '4 sets × 8–12 reps', rest: '45 sec', intensity: 'Challenging' },
}

export const profileSteps = [
  { title: 'Your starting point', description: 'A few basics help us set an appropriate pace.' },
  { title: 'Your training rhythm', description: 'Tell us how you like to move and what you want to achieve.' },
  { title: 'Your everyday life', description: 'Nutrition and recovery work best when they fit your routine.' },
]

export const workoutTypes = ['Gym', 'Home', 'Running', 'Yoga', 'HIIT', 'Strength']
export const fitnessGoals = Object.keys(programDays)

function toStyle(workoutType) {
  const normalized = workoutType?.toLowerCase()
  return movementLibraries[normalized] ? normalized : 'home'
}

function pickExercises(style, focus, level, minutes) {
  const library = movementLibraries[style]
  const offset = { upper: 1, lower: 0, cardio: 3, core: 4, mobility: 6, fullBody: 0, recovery: 6 }[focus] ?? 0
  const count = minutes <= 25 ? 4 : minutes <= 40 ? 5 : 6
  const prescription = levelPrescription[level] || levelPrescription.Beginner
  if (focus === 'rest') return []
  return Array.from({ length: count }, (_, index) => {
    const name = library[(offset + index) % library.length]
    const timed = ['running', 'yoga', 'hiit'].includes(style) || ['cardio', 'mobility', 'recovery'].includes(focus)
    return {
      name,
      sets: timed ? `${index === 0 ? '5 min' : '3 rounds × 45 sec'}` : prescription.sets,
      rest: timed ? '30 sec easy pace' : prescription.rest,
      note: timed ? 'Move at a pace that lets you keep good form.' : 'Choose a load that leaves 2–3 quality reps in reserve.',
    }
  })
}

function estimateCalories(profile) {
  const weight = Number(profile.weight) || 65
  const height = Number(profile.height) || 165
  const age = Number(profile.age) || 28
  const base = 10 * weight + 6.25 * height - 5 * age
  const genderOffset = profile.gender === 'Male' ? 5 : profile.gender === 'Female' ? -161 : -78
  const activityMultiplier = { 'Mostly seated': 1.25, 'Lightly active': 1.4, Active: 1.55, 'Very active': 1.7 }[profile.activityLevel] || 1.4
  const goalAdjustment = { 'Weight Loss': -350, 'Muscle Gain': 250, Strength: 100, Endurance: 150, 'Stay Fit': 0 }[profile.goal] || 0
  return Math.max(1200, Math.round((base + genderOffset) * activityMultiplier + goalAdjustment))
}

function planMinutes(profile) {
  const minutes = Number(profile.workoutTime) || 30
  return Math.max(20, Math.min(minutes, 75))
}

export function buildPersonalPlan(profile) {
  const goal = profile.goal || 'Stay Fit'
  const minutes = planMinutes(profile)
  const style = toStyle(profile.workoutType)
  const days = (programDays[goal] || programDays['Stay Fit']).map(([day, focus, focusKey], index) => ({
    id: `${day.toLowerCase()}-${index}`,
    day,
    focus,
    focusKey,
    isRest: ['rest', 'recovery'].includes(focusKey),
    duration: focusKey === 'rest' ? '10 min reflection' : `${minutes} min`,
    exercises: pickExercises(style, focusKey, profile.fitnessLevel, minutes),
  }))
  const calories = estimateCalories(profile)
  const water = (Math.max(1.8, (Number(profile.weight) || 65) * .035 + (profile.activityLevel === 'Very active' ? .45 : .2))).toFixed(1)
  const meals = dietMeals[profile.dietPreference] || dietMeals.Veg
  const milestoneSessions = profile.fitnessLevel === 'Beginner' ? 6 : 8
  return {
    goal,
    level: profile.fitnessLevel || 'Beginner',
    minutes,
    calories,
    water,
    intensity: levelPrescription[profile.fitnessLevel]?.intensity || levelPrescription.Beginner.intensity,
    days,
    nutrition: { breakfast: meals[0], lunch: meals[1], dinner: meals[2], snack: meals[3] },
    tip: goalMessages[goal],
    milestone: `Complete ${milestoneSessions} focused sessions to unlock your first ${goal.toLowerCase()} milestone.`,
    motivation: `${profile.workoutType || 'Home'} training is on your side—show up for today’s ${days[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1].focus.toLowerCase()} session.`,
  }
}

export function getMockCoachReply(question) {
  const prompt = question.toLowerCase()
  if (prompt.includes('protein')) return 'Aim to include a protein source in each meal. A practical target is a palm-sized portion, then adjust based on hunger, recovery, and your goal.'
  if (prompt.includes('sore') || prompt.includes('pain')) return 'A little post-workout soreness can be normal, but sharp or worsening pain is a reason to stop and seek advice from a qualified professional.'
  if (prompt.includes('warm')) return 'Start with 3–5 minutes of easy movement, then practice the first exercise with a lighter range of motion before working hard.'
  return 'Keep your next step small: hydrate, choose a session you can complete today, and stop each set while your form still feels controlled.'
}
