import { Activity, Dumbbell, Flame, HeartPulse } from 'lucide-react'

export const workoutDays = [
  {
    id: 'day-1',
    day: 'Day 1',
    focus: 'Upper Body',
    description: 'Build strength through your chest, back, shoulders, and arms.',
    accent: 'purple',
    icon: Dumbbell,
  },
  {
    id: 'day-2',
    day: 'Day 2',
    focus: 'Lower Body',
    description: 'Develop powerful legs and a stable, confident foundation.',
    accent: 'coral',
    icon: Activity,
  },
  {
    id: 'day-3',
    day: 'Day 3',
    focus: 'Core & Cardio',
    description: 'Improve endurance while building a resilient core.',
    accent: 'amber',
    icon: HeartPulse,
  },
  {
    id: 'day-4',
    day: 'Day 4',
    focus: 'Full Body',
    description: 'Bring it all together with balanced, total-body movement.',
    accent: 'green',
    icon: Flame,
  },
]

export function findWorkoutDay(id) {
  return workoutDays.find((day) => day.id === id)
}
