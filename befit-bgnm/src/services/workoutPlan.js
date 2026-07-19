// Local mock workout library for the legacy day-detail routes. Keeping this
// data in the client means every plan screen works without an API or key.
const sessions = {
  'Upper Body': [
    ['Dumbbell bench press', '3 sets × 10 reps', '60 sec', 'Keep your shoulders gently back and down.'],
    ['Seated cable row', '3 sets × 12 reps', '60 sec', 'Pull elbows toward your hips with control.'],
    ['Dumbbell shoulder press', '3 sets × 10 reps', '60 sec', 'Avoid arching your lower back.'],
    ['Lat pulldown', '3 sets × 10 reps', '60 sec', 'Lead with your elbows, not your hands.'],
    ['Incline push-up', '2 sets × 8 reps', '45 sec', 'Keep a long line from head to heels.'],
  ],
  'Lower Body': [
    ['Goblet squat', '3 sets × 10 reps', '75 sec', 'Sit down between your hips and keep your chest tall.'],
    ['Romanian deadlift', '3 sets × 10 reps', '75 sec', 'Hinge at your hips and keep the weight close.'],
    ['Reverse lunge', '3 sets × 8 / side', '60 sec', 'Step back softly and keep your front foot grounded.'],
    ['Glute bridge', '3 sets × 12 reps', '45 sec', 'Pause for one breath at the top.'],
    ['Standing calf raise', '2 sets × 15 reps', '30 sec', 'Move slowly through a full comfortable range.'],
  ],
  'Core & Cardio': [
    ['Brisk incline walk', '6 minutes', 'Easy pace', 'You should be able to speak in short sentences.'],
    ['Dead bug', '3 sets × 8 / side', '45 sec', 'Keep your lower back gently connected to the floor.'],
    ['Bird dog', '3 sets × 8 / side', '45 sec', 'Reach long without twisting through your hips.'],
    ['Low-impact high knees', '3 rounds × 40 sec', '30 sec', 'Land softly and keep your ribs stacked.'],
    ['Front plank', '3 sets × 25 sec', '45 sec', 'Push the floor away and breathe steadily.'],
  ],
  'Full Body': [
    ['Bodyweight squat', '3 sets × 12 reps', '60 sec', 'Keep pressure spread across your whole foot.'],
    ['Incline push-up', '3 sets × 8 reps', '60 sec', 'Move your chest and hips together.'],
    ['Dumbbell row', '3 sets × 10 / side', '60 sec', 'Keep your torso still as you row.'],
    ['Hip hinge', '3 sets × 12 reps', '60 sec', 'Feel your hips travel back rather than your knees forward.'],
    ['Suitcase carry', '3 walks × 30 sec', '45 sec', 'Stand tall and resist leaning to either side.'],
  ],
}

const defaultSession = sessions['Full Body']

export async function generateDayWorkout(day) {
  const exercises = (sessions[day.focus] || defaultSession).map(([name, setsReps, rest, notes]) => ({ name, setsReps, rest, notes }))
  return {
    warmup: ['3 minutes of easy walking or cycling', '8 slow bodyweight squats and arm circles'],
    exercises,
    cooldown: ['2 minutes of calm, easy walking', 'Gentle stretches for the areas you trained'],
    tips: ['Start lighter than you think you need to.', 'Stop if you feel sharp or unusual pain.', 'Quality movement matters more than rushing the reps.'],
  }
}
