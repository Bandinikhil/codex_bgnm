import { generateFitnessAdvice } from './gemini'

function parsePlan(response) {
  const json = response.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim()
  let plan
  try {
    plan = JSON.parse(json)
  } catch {
    throw new Error('Gemini returned a plan in an unexpected format. Please try again.')
  }

  if (!Array.isArray(plan.exercises) || plan.exercises.length < 5 || !Array.isArray(plan.warmup) || !Array.isArray(plan.cooldown) || !Array.isArray(plan.tips)) {
    throw new Error('Gemini returned an incomplete workout plan. Please try again.')
  }

  return plan
}

export async function generateDayWorkout(day) {
  const prompt = `Create a beginner-friendly ${day.focus} workout for ${day.day}.
Return ONLY valid JSON, with no markdown or extra text, using exactly this shape:
{
  "warmup": ["string", "string"],
  "exercises": [{ "name": "string", "setsReps": "string", "rest": "string", "notes": "string" }],
  "cooldown": ["string", "string"],
  "tips": ["string", "string", "string"]
}
Include 5 to 8 safe, beginner-friendly exercises. Every exercise needs practical sets and reps plus a rest time. Keep the routine achievable with common gym or bodyweight equipment, avoid medical claims, and include brief form cues in notes.`

  return parsePlan(await generateFitnessAdvice(prompt))
}
