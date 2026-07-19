import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, ChevronDown, Clock3, Droplets, Flame, Leaf, Pencil, Play, Sparkles, Target, Utensils, Zap } from 'lucide-react'
import { buildPersonalPlan } from '../data/personalizedPlan'

const dayShort = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']

function Metric({ icon, label, value, detail, tone }) {
  return <article className={`plan-metric ${tone}`}><span>{icon}</span><div><small>{label}</small><b>{value}</b><p>{detail}</p></div></article>
}

export default function PersonalPlanExperience({ profile, userName, completedDays = [], onCompleteSession, onSelectSession, onEdit }) {
  const plan = useMemo(() => buildPersonalPlan(profile), [profile])
  const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1
  const [selectedDay, setSelectedDay] = useState(todayIndex)
  const selected = plan.days[selectedDay]
  const weeklyGoal = profile.fitnessLevel === 'Beginner' ? 3 : profile.fitnessLevel === 'Advanced' ? 5 : 4
  const completed = Math.min(completedDays.filter(Boolean).length, weeklyGoal)
  const selectDay = (index) => {
    setSelectedDay(index)
    onSelectSession?.({ ...plan.days[index], level: plan.level }, index)
  }

  return <motion.section className="personal-plan" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
    <section className="personal-plan-hero"><div className="plan-hero-glow" /><div className="personal-plan-copy"><span className="eyebrow"><Sparkles size={14} /> YOUR PERSONAL PLAYBOOK</span><h2>Hey {userName || 'Explorer'},<br /><em>your next win is ready.</em></h2><p>{plan.motivation}</p><div className="plan-tags"><span><Target size={14} /> {plan.goal}</span><span><Clock3 size={14} /> {plan.minutes} min / day</span><span><Zap size={14} /> {plan.level}</span></div></div><aside className="today-plan-badge"><span>TODAY’S FOCUS</span><b>{plan.days[todayIndex].focus}</b><small>{plan.days[todayIndex].duration} · {plan.intensity}</small><button onClick={() => selectDay(todayIndex)}>View session <Play size={13} fill="currentColor" /></button></aside></section>

    <section className="plan-overview-grid"><article className="plan-progress-card card"><div><span className="eyebrow plain">WEEKLY RHYTHM</span><button className="edit-profile" onClick={onEdit}><Pencil size={14} /> Edit profile</button></div><h3>{completed} of {weeklyGoal} sessions</h3><p>Build a routine around your {profile.lifestyle?.toLowerCase() || 'day'}—one focused session at a time.</p><div className="session-dots">{Array.from({ length: weeklyGoal }, (_, index) => <i key={index} className={index < completed ? 'done' : ''} />)}</div><small>Next milestone: {plan.milestone}</small></article><article className="plan-coach-note"><span><Flame size={18} /></span><div><small>COACH’S NOTE</small><p>{plan.tip}</p></div></article></section>

    <section className="plan-section-heading"><div><span className="eyebrow plain">YOUR WEEK</span><h3>A balanced training rhythm</h3></div><span>{plan.goal.toUpperCase()}</span></section>
    <div className="weekly-plan-strip">{plan.days.map((day, index) => <button key={day.id} onClick={() => selectDay(index)} className={`${selectedDay === index ? 'selected' : ''} ${day.isRest ? 'rest' : ''} ${completedDays[index] ? 'completed' : ''}`}><span>{dayShort[index]}</span><b>{day.focus}</b><small>{completedDays[index] ? 'Complete' : day.duration}</small>{index === todayIndex && <i>Today</i>}{completedDays[index] && <em><CheckCircle2 size={13} /></em>}</button>)}</div>

    <section className="daily-session card"><header><div><span className="eyebrow plain">{selected.day.toUpperCase()} SESSION</span><h3>{selected.focus}</h3><p>{selected.isRest ? 'Recovery counts. Keep today gentle and intentional.' : `${selected.exercises.length} movements · ${selected.duration} · ${plan.intensity}`}</p></div><span className="session-duration"><Clock3 size={17} /> {selected.duration}</span></header>{selected.isRest ? <div className="rest-session"><Leaf size={22} /><div><b>Make room for recovery</b><p>Take an easy walk, do light mobility, and prepare for your next focused session.</p></div></div> : <><div className="plan-exercise-list">{selected.exercises.map((exercise, index) => <article key={`${exercise.name}-${index}`}><span>{String(index + 1).padStart(2, '0')}</span><div><b>{exercise.name}</b><p>{exercise.note}</p></div><small><em>SETS & REPS</em>{exercise.sets}</small><small><em>REST</em>{exercise.rest}</small></article>)}</div><div className="plan-completion"><div><b>{completedDays[selectedDay] ? 'Session complete' : 'Ready to finish strong?'}</b><span>{completedDays[selectedDay] ? 'XP, streak, fitness score, and weekly progress are synced.' : 'Complete this session to earn +50 XP and update your progress.'}</span></div><button className="button" onClick={() => onCompleteSession?.(selectedDay, { ...selected, level: plan.level })} disabled={completedDays[selectedDay]}>{completedDays[selectedDay] ? <><CheckCircle2 size={16} /> Completed</> : <><CheckCircle2 size={16} /> Mark as done</>}</button></div></>}<button className="session-expand" onClick={() => setSelectedDay((current) => current)}><ChevronDown size={16} /> Session details are tailored to your level</button></section>

    <div className="wellness-grid"><section className="daily-targets card"><div className="section-title"><div><span className="eyebrow plain">DAILY TARGETS</span><h3>Your supportive baseline</h3></div><Target size={20} /></div><div className="target-metrics"><Metric tone="calories" icon={<Flame size={19} />} label="CALORIE GUIDE" value={`${plan.calories.toLocaleString()} kcal`} detail="A starting estimate" /><Metric tone="water" icon={<Droplets size={19} />} label="HYDRATION" value={`${plan.water} L`} detail="Spread through your day" /></div><p className="target-disclaimer">These are general wellness estimates, not medical advice. Adjust with a qualified professional if you have health needs.</p></section><section className="daily-motivation"><Sparkles size={21} /><div><span>DAILY INTENTION</span><h3>Progress is a practice.</h3><p>{plan.tip}</p></div></section></div>

    <section className="nutrition-card card"><header><div><span className="eyebrow plain">NOURISH YOUR GOAL</span><h3>Simple {profile.dietPreference?.toLowerCase() || 'balanced'} meal ideas</h3><p>{profile.foodPreferences ? `Built with your preferences in mind: ${profile.foodPreferences}.` : 'Mix and match these simple ideas around your day.'}</p></div><span><Utensils size={21} /></span></header><div className="meal-grid"><article><small>BREAKFAST</small><b>{plan.nutrition.breakfast}</b></article><article><small>LUNCH</small><b>{plan.nutrition.lunch}</b></article><article><small>DINNER</small><b>{plan.nutrition.dinner}</b></article><article><small>SNACK</small><b>{plan.nutrition.snack}</b></article></div>{profile.limitations && <p className="plan-limitation"><Leaf size={15} /> We’ve noted: {profile.limitations}. Work within a comfortable range and seek clinical advice for individual guidance.</p>}</section>
  </motion.section>
}
