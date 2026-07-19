import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bot, Send, Sparkles } from 'lucide-react'
import PlanQuestionnaire from '../components/PlanQuestionnaire'
import PersonalPlanExperience from '../components/PersonalPlanExperience'
import { getMockCoachReply } from '../data/personalizedPlan'
import { readStored, writeStored } from '../lib/storage'

const profileStorageKey = 'fq-plan-profile'

function QuickCoach() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const askCoach = (event) => {
    event.preventDefault()
    if (!question.trim()) return
    setAnswer(getMockCoachReply(question))
  }
  return <section className="quick-coach-card"><div><span><Bot size={17} /> QUICK COACH</span><p>Need a nudge before you start? Ask a practical fitness question.</p></div><form onSubmit={askCoach}><input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about recovery, protein, or warming up…" aria-label="Ask your fitness coach" /><button className="button small-button" type="submit" disabled={!question.trim()}><Send size={14} /> Ask</button></form>{answer && <motion.p className="quick-coach-answer" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>{answer}</motion.p>}</section>
}

export default function WorkoutPlanPage({ user, planSessions, onCompleteSession, onSelectSession }) {
  const [profile, setProfile] = useState(() => readStored(profileStorageKey, null))
  const [editing, setEditing] = useState(false)
  const saveProfile = (nextProfile) => { writeStored(profileStorageKey, nextProfile); setProfile(nextProfile); setEditing(false) }
  const showQuestionnaire = !profile || editing

  return <motion.div className="workout-plan-page dash-content" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
    {showQuestionnaire ? <PlanQuestionnaire initialProfile={profile} onComplete={saveProfile} /> : <><PersonalPlanExperience profile={profile} userName={user?.name} completedDays={planSessions?.days} onCompleteSession={onCompleteSession} onSelectSession={onSelectSession} onEdit={() => setEditing(true)} /><QuickCoach /></>}
    {showQuestionnaire && <aside className="questionnaire-trust"><Sparkles size={17} /><span><b>A plan that learns your rhythm.</b> Your profile is saved only in this browser and powers every recommendation you see.</span></aside>}
  </motion.div>
}
