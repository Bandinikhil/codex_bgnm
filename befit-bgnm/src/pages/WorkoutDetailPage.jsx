import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, Clock3, Lightbulb, RotateCcw, Sparkles } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { findWorkoutDay } from '../data/workoutDays'
import { generateDayWorkout } from '../services/workoutPlan'

export default function WorkoutDetailPage() {
  const { pathname } = useLocation()
  const dayId = pathname.split('/').pop()
  const navigate = useNavigate()
  const day = findWorkoutDay(dayId)
  const requestStarted = useRef(false)
  const [plan, setPlan] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(Boolean(day))

  const loadPlan = useCallback(async () => {
    if (!day) return
    setLoading(true)
    setError('')
    setPlan(null)
    try {
      setPlan(await generateDayWorkout(day))
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'We could not generate this workout. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [day])

  useEffect(() => {
    if (requestStarted.current || !day) return
    requestStarted.current = true
    loadPlan()
  }, [day, loadPlan])

  if (!day) return <section className="dash-content plan-empty-state"><h2>That workout day does not exist.</h2><button className="button" onClick={() => navigate('/workout-plan')}>Back to workout plan</button></section>

  const Icon = day.icon
  return <motion.section className="workout-detail-page dash-content" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
    <button className="back-to-plan" onClick={() => navigate('/workout-plan')}><ArrowLeft size={16} /> All workout days</button>
    <header className={`detail-hero ${day.accent}`}>
      <span className="detail-icon"><Icon size={27} /></span>
      <div><span>{day.day.toUpperCase()}</span><h2>{day.focus}</h2><p>{day.description}</p></div>
    </header>

    {loading && <div className="plan-loading" role="status"><span className="plan-spinner" /><div><b>Building your {day.focus.toLowerCase()} session</b><p>Your AI coach is choosing exercises, sets, and recovery time.</p></div></div>}
    {error && <div className="plan-error" role="alert"><div><b>We couldn’t create this session.</b><p>{error}</p></div><button className="button small-button" onClick={loadPlan}><RotateCcw size={15} /> Try again</button></div>}

    {plan && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <section className="session-section"><div className="session-heading"><span><Sparkles size={16} /> Warm-up</span><p>Prepare your body and move with control.</p></div><ul className="warmup-list">{plan.warmup.map((item, index) => <li key={`${item}-${index}`}><CheckCircle2 size={16} />{item}</li>)}</ul></section>
      <section className="session-section"><div className="session-heading"><span>Today’s exercises</span><p>{plan.exercises.length} movements · Quality reps over speed</p></div><div className="exercise-plan-grid">{plan.exercises.map((exercise, index) => <article className="exercise-plan-card" key={`${exercise.name}-${index}`}><span className="exercise-number">{String(index + 1).padStart(2, '0')}</span><h3>{exercise.name}</h3><p>{exercise.notes}</p><div><span><b>Sets & reps</b>{exercise.setsReps}</span><span><Clock3 size={14} /><b>Rest</b>{exercise.rest}</span></div></article>)}</div></section>
      <section className="session-section cooldown-section"><div className="session-heading"><span>Cool-down</span><p>Bring your heart rate down gradually.</p></div><ul className="warmup-list">{plan.cooldown.map((item, index) => <li key={`${item}-${index}`}><CheckCircle2 size={16} />{item}</li>)}</ul></section>
      <aside className="beginner-tips"><Lightbulb size={22} /><div><span>BEGINNER-FRIENDLY TIPS</span><ul>{plan.tips.map((tip, index) => <li key={`${tip}-${index}`}>{tip}</li>)}</ul></div></aside>
    </motion.div>}
  </motion.section>
}
