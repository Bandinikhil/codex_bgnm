import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bot, CalendarDays, Search, Send, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import DayCard from '../components/DayCard'
import { workoutDays } from '../data/workoutDays'
import { generateFitnessAdvice } from '../services/gemini'

export default function WorkoutPlanPage() {
  const navigate = useNavigate()
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const askGemini = async (event) => {
    event.preventDefault()
    if (!question.trim() || loading) return
    setLoading(true)
    setError('')
    setAnswer('')
    try {
      setAnswer(await generateFitnessAdvice(`Answer this fitness, nutrition, or wellness question: ${question.trim()}`))
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to get an answer right now.')
    } finally {
      setLoading(false)
    }
  }

  return <motion.section className="workout-plan-page dash-content" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
    <section className="gemini-search-card">
      <div className="gemini-search-heading"><span><Bot size={18} /> Gemini fitness coach</span><p>Ask about nutrition, training, recovery, or any fitness goal.</p></div>
      <form className="gemini-search-form" onSubmit={askGemini}>
        <Search size={18} />
        <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about diet, workouts, or recovery…" aria-label="Ask the Gemini fitness coach" />
        <button className="button small-button" type="submit" disabled={loading || !question.trim()}>{loading ? <span className="loader" /> : <Send size={15} />} {loading ? 'Thinking' : 'Ask'}</button>
      </form>
      {error && <p className="gemini-search-error" role="alert">{error}</p>}
      {answer && <motion.div className="gemini-search-answer" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{answer}</motion.div>}
    </section>
    <div className="workout-plan-hero">
      <div>
        <span className="eyebrow"><Sparkles size={14} /> YOUR 4-DAY PROGRAM</span>
        <h2>Choose today’s<br /><em>training focus.</em></h2>
        <p>Each session is generated only when you open it, so your plan is fresh and tailored to the day ahead.</p>
      </div>
      <div className="plan-hero-stat"><CalendarDays size={22} /><span><b>4 days</b><small>Build your rhythm</small></span></div>
    </div>
    <div className="plan-page-heading"><div><h2>Your workout split</h2><p>Select a day to create its detailed session with your AI coach.</p></div><span>01 — 04</span></div>
    <div className="day-card-grid">
      {workoutDays.map((day) => <DayCard key={day.id} day={day} onSelect={() => navigate(`/workout-plan/${day.id}`)} />)}
    </div>
  </motion.section>
}
