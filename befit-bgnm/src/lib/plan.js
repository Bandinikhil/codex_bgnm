// Future API seam: replace this delay and returned object with a Gemini request.
export async function generateWorkoutPlan(profile) {
  await new Promise((resolve) => setTimeout(resolve, 1150))
  return {
    title: `${profile.goal} foundation`,
    duration: 4,
    description: `A ${profile.days}-day, ${profile.level.toLowerCase()} routine that grows with your confidence.`,
    days: [
      { day: 'DAY 01', focus: 'Upper body strength', duration: '42 min', exercises: 5 },
      { day: 'DAY 02', focus: 'Mobility & core', duration: '28 min', exercises: 6 },
      { day: 'DAY 03', focus: 'Lower body strength', duration: '45 min', exercises: 5 },
      { day: 'DAY 04', focus: 'Full body power', duration: '38 min', exercises: 7 },
    ],
  }
}
