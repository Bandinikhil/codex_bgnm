import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import confetti from 'canvas-confetti'
import { Toaster, toast } from 'react-hot-toast'
import {
  Activity, ArrowLeft, ArrowRight, Bot, CalendarDays, Check,
  ChevronRight, Dumbbell, Flame, Home, Leaf, Mail,
  LogOut, MessageCircle, Moon, Play, Settings, Sparkles, Sun, Target, Trophy,
  Users, Zap,
} from 'lucide-react'
import { fallbackFitnessTips, fallbackWorkoutMessages, leaderboard, motivationalQuotes, workouts } from './data'
import { readStored, writeStored } from './lib/storage'
import WorkoutPlanPage from './pages/WorkoutPlanPage'
import WorkoutDetailPage from './pages/WorkoutDetailPage'
import './App.css'

const navItems = [
  { label: 'Overview', icon: Home }, { label: 'My plan', icon: Dumbbell },
  { label: 'Progress', icon: Activity }, { label: 'Community', icon: Users },
]
const weekday = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const blankProgress = { streak: 0, xp: 0, weeklyQuests: 0, fitnessScore: 0 }
const blankActivity = [0, 0, 0, 0, 0, 0, 0]
const pick = (items) => items[Math.floor(Math.random() * items.length)]
const todayKey = () => new Date().toLocaleDateString('en-CA')
const weekdayIndex = () => (new Date().getDay() + 6) % 7
const planWeekKey = () => {
  const date = new Date()
  date.setDate(date.getDate() - weekdayIndex())
  return date.toLocaleDateString('en-CA')
}
const emptyPlanSessions = () => ({ week: planWeekKey(), days: [false, false, false, false, false, false, false] })

function getDailyValue(key, choices) {
  const saved = readStored(key, null)
  if (saved?.date === todayKey()) return saved.value
  return pick(choices)
}

function fireConfetti() {
  const end = Date.now() + 3600
  const frame = () => {
    confetti({ particleCount: 4, spread: 70, startVelocity: 28, origin: { x: Math.random(), y: .62 }, colors: ['#7158e7', '#ff875c', '#69b786', '#ffd66d'] })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  frame()
}

function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const [screen, setScreen] = useState(() => location.pathname.startsWith('/workout-plan') || (localStorage.getItem('fq-seen') && readStored('fq-user-name', '')) ? 'app' : 'landing')
  const [tab, setTab] = useState('Overview')
  const [dark, setDark] = useState(() => localStorage.getItem('fq-theme') === 'dark')
  const [name, setName] = useState(() => readStored('fq-user-name', ''))
  const [level, setLevel] = useState(() => readStored('fq-user-level', 1))
  const [habits, setHabits] = useState(() => readStored('fq-habits', [false, false, false, false, false, false, false]))
  const [progress, setProgress] = useState(() => ({ ...blankProgress, ...readStored('fq-progress', {}) }))
  const [activity, setActivity] = useState(() => readStored('fq-activity', blankActivity))
  const [workoutCompleted, setWorkoutCompleted] = useState(() => readStored('fq-workout-completed', false))
  const [completedExercises, setCompletedExercises] = useState(() => readStored('fq-workout-exercises', [false, false, false]))
  const [planSessions, setPlanSessions] = useState(() => {
    const saved = readStored('fq-plan-sessions', null)
    return saved?.week === planWeekKey() && Array.isArray(saved.days) ? saved : emptyPlanSessions()
  })
  const [selectedPlanSession, setSelectedPlanSession] = useState(() => readStored('fq-selected-plan-session', null))
  const [quote] = useState(() => getDailyValue('fq-daily-quote', motivationalQuotes))
  const [fitnessTip] = useState(() => getDailyValue('fq-daily-tip', fallbackFitnessTips))
  const [celebration, setCelebration] = useState(false)
  const [postWorkoutMessage, setPostWorkoutMessage] = useState('')
  const tipRequested = useRef(false)

  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; localStorage.setItem('fq-theme', dark ? 'dark' : 'light') }, [dark])
  useEffect(() => { writeStored('fq-habits', habits) }, [habits])
  useEffect(() => { writeStored('fq-progress', progress) }, [progress])
  useEffect(() => { writeStored('fq-activity', activity) }, [activity])
  useEffect(() => { writeStored('fq-workout-completed', workoutCompleted) }, [workoutCompleted])
  useEffect(() => { writeStored('fq-workout-exercises', completedExercises) }, [completedExercises])
  useEffect(() => { writeStored('fq-plan-sessions', planSessions) }, [planSessions])
  useEffect(() => { writeStored('fq-selected-plan-session', selectedPlanSession) }, [selectedPlanSession])
  useEffect(() => { writeStored('fq-user-name', name) }, [name])
  useEffect(() => { writeStored('fq-user-level', level) }, [level])
  useEffect(() => { writeStored('fq-daily-quote', { date: todayKey(), value: quote }) }, [quote])
  useEffect(() => {
    if (sessionStorage.getItem('fq-quote-toast')) return
    sessionStorage.setItem('fq-quote-toast', 'shown')
    toast(quote, { duration: 4400, icon: '✨', className: 'motivation-toast' })
  }, [quote])
  useEffect(() => {
    if (tipRequested.current) return
    tipRequested.current = true
    writeStored('fq-daily-tip', { date: todayKey(), value: fitnessTip })
  }, [fitnessTip])
  const completed = habits.filter(Boolean).length
  const user = { name: name || 'Explorer', level }
  const startQuest = () => { navigate('/onboarding'); setScreen('onboarding') }
  const saveName = (nextName) => { setName(nextName.trim()); localStorage.setItem('fq-seen', 'true'); navigate('/'); setScreen('app') }
  const logout = () => {
    localStorage.removeItem('fq-seen')
    localStorage.removeItem('fq-user-name')
    setName('')
    navigate('/')
    setScreen('landing')
  }
  const generatePlan = () => { navigate('/workout-plan'); setTab('My plan') }
  const toggleHabit = (index) => setHabits((current) => current.map((value, i) => i === index ? !value : value))
  const openWorkout = () => { if (workoutCompleted) setCompletedExercises([false, false, false]); setTab('Workout') }
  const completeExercise = (index) => {
    const next = completedExercises.map((done, exerciseIndex) => exerciseIndex === index ? true : done)
    setCompletedExercises(next)
    if (!next.every(Boolean)) return
    setWorkoutCompleted(true)
    setProgress((current) => ({ ...current, streak: current.streak + 1, xp: current.xp + 50, weeklyQuests: current.weeklyQuests + 1, fitnessScore: current.fitnessScore + 10 }))
    setActivity((current) => current.map((value, day) => day === weekdayIndex() ? value + 1 : value))
    setLevel((current) => Math.max(current, Math.floor((progress.xp + 50) / 500) + 1))
    setPostWorkoutMessage(pick(fallbackWorkoutMessages)); setCelebration(true); fireConfetti()
    window.setTimeout(() => { setCelebration(false); setTab('Overview') }, 4200)
  }
  const completePlanSession = (dayIndex, session) => {
    const weeklySessions = planSessions.week === planWeekKey() ? planSessions : emptyPlanSessions()
    if (weeklySessions.days[dayIndex]) return
    setPlanSessions({ ...weeklySessions, days: weeklySessions.days.map((done, index) => index === dayIndex ? true : done) })
    setSelectedPlanSession({ ...session, dayIndex, completed: true })
    setProgress((current) => {
      const next = { ...current, streak: current.streak + 1, xp: current.xp + 50, weeklyQuests: current.weeklyQuests + 1, fitnessScore: current.fitnessScore + 10 }
      setLevel((currentLevel) => Math.max(currentLevel, Math.floor(next.xp / 500) + 1))
      return next
    })
    setActivity((current) => current.map((value, index) => index === dayIndex ? value + 1 : value))
    setPostWorkoutMessage(`Nice work—${session.focus.toLowerCase()} is complete. Your progress has been updated.`)
    setCelebration(true)
    fireConfetti()
    window.setTimeout(() => setCelebration(false), 3600)
  }
  const selectPlanSession = (session, dayIndex) => setSelectedPlanSession({ ...session, dayIndex, completed: Boolean(planSessions.days[dayIndex]) })

  const content = screen === 'landing'
    ? <Landing onStart={startQuest} dark={dark} setDark={setDark} progress={progress} name={name} />
    : screen === 'onboarding'
      ? <NameOnboarding onSubmit={saveName} dark={dark} setDark={setDark} />
      : <Dashboard {...{ tab, setTab, dark, setDark, user, generatePlan, habits, completed, toggleHabit, progress, activity, workoutCompleted, completedExercises, openWorkout, completeExercise, planSessions, completePlanSession, selectPlanSession, selectedPlanSession, quote, fitnessTip, celebration, postWorkoutMessage, logout }} />
  return <>{content}<Toaster position="top-center" toastOptions={{ style: { background: 'var(--surface)', color: 'var(--ink)', border: '1px solid var(--line)', fontSize: '13px' } }}/></>
}

function Brand() { return <div className="brand"><span className="brand-mark"><Zap size={17} fill="currentColor" /></span>FitQuest</div> }
function ThemeButton({ dark, setDark }) { return <button className="icon-button theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle color theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button> }

function Landing({ onStart, dark, setDark, progress, name }) { return <main className="landing"><nav className="landing-nav"><Brand /><div className="nav-actions"><ThemeButton dark={dark} setDark={setDark} /><button className="text-button" onClick={onStart}>Log in</button><button className="button small-button" onClick={onStart}>Start free <ArrowRight size={15}/></button></div></nav><section className="hero-section"><motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}><span className="eyebrow"><Sparkles size={14}/> YOUR PERSONAL FITNESS COPILOT</span><h1>Fitness that feels<br/><em>like a quest.</em></h1><p>AI-powered plans, meaningful progress, and a little friendly competition—built around the life you actually live.</p><div className="hero-actions"><button className="button hero-button" onClick={onStart}>Start your quest <ArrowRight size={18}/></button><button className="watch-button"><span><Play size={14} fill="currentColor"/></span>See how it works</button></div><div className="social-proof"><div className="avatar-stack"><i>J</i><i>R</i><i>A</i><i>+</i></div><span><b>12,000+</b> people are moving<br/>with more intention</span></div></motion.div><motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .65, delay: .1 }}><div className="orb orb-one"></div><div className="orb orb-two"></div><div className="phone-card"><div className="phone-top"><span>9:41</span><span>● ● ●</span></div><div className="mini-brand"><Zap size={13} fill="currentColor"/> FitQuest</div><p className="mini-greeting">Good morning, {name || 'Explorer'}</p><h3>Ready to level up?</h3><div className="mini-score"><span className="ring"><b>{progress.fitnessScore}</b><small>score</small></span><div><b>You're on fire!</b><small>{progress.weeklyQuests} workout{progress.weeklyQuests === 1 ? '' : 's'} this week</small></div><Flame size={26} fill="#ff875c"/></div><div className="today-card"><small>THIS WEEK'S QUEST</small><b>Upper body strength</b><span><Dumbbell size={14}/> 42 min <i>•</i> Intermediate</span><button><Play size={14} fill="currentColor"/></button></div><div className="mini-progress"><div><span>Weekly progress</span><b>{progress.weeklyQuests}/5 workouts</b></div><div className="progress-track"><i style={{ width: `${Math.min(progress.weeklyQuests / 5 * 100, 100)}%` }}></i></div></div></div><div className="floating-card streak-card"><Flame size={19} fill="#ff875c"/><span><b>{progress.streak} day streak</b><small>Keep it going!</small></span></div><div className="floating-card xp-card"><span className="xp-icon">✦</span><span><b>{progress.xp} XP</b><small>Quest progress</small></span></div></motion.div></section><section className="feature-strip"><div><Bot/><span><b>Plan smarter</b><small>Personalized by AI</small></span></div><div><Target/><span><b>Move with purpose</b><small>Goals that fit your life</small></span></div><div><Trophy/><span><b>Celebrate progress</b><small>Every win counts</small></span></div></section></main> }

function NameOnboarding({ onSubmit, dark, setDark }) { const [input, setInput] = useState(''); return <main className="landing name-onboarding"><nav className="landing-nav"><Brand /><ThemeButton dark={dark} setDark={setDark} /></nav><motion.section className="name-card card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}><span className="quest-badge"><Sparkles size={19}/></span><h1>What should we call you?</h1><p>Your name personalizes every FitQuest check-in.</p><form onSubmit={(event) => { event.preventDefault(); if (input.trim()) onSubmit(input) }}><input autoFocus value={input} onChange={(event) => setInput(event.target.value)} placeholder="Enter your name" maxLength="30"/><button className="button" type="submit">Begin my quest <ArrowRight size={17}/></button></form></motion.section></main> }

function Dashboard(props) {
  const { tab, setTab, dark, setDark, user, celebration, postWorkoutMessage, logout } = props
  const location = useLocation()
  const navigate = useNavigate()
  const [settingsOpen, setSettingsOpen] = useState(false)
  const today = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date()).toUpperCase()
  const isWorkoutPlan = location.pathname === '/workout-plan'
  const isWorkoutDetail = location.pathname.startsWith('/workout-plan/day-')
  const heading = isWorkoutDetail ? 'Workout details' : isWorkoutPlan ? 'My Plan' : tab === 'Workout' ? 'Workout' : tab === 'Community' ? 'Community' : tab === 'Progress' ? 'Your progress' : `Good morning, ${user.name} ✦`
  const initial = user.name.charAt(0).toUpperCase()
  const selectTab = (label) => {
    if (label === 'My plan') navigate('/workout-plan')
    else { navigate('/'); setTab(label) }
  }
  const selectedTab = isWorkoutPlan || isWorkoutDetail ? 'My plan' : tab
  return <div className="app-shell"><aside className="sidebar"><Brand /><nav className="side-nav">{navItems.map(({label, icon: Icon}) => <button key={label} onClick={() => selectTab(label)} className={selectedTab === label ? 'active' : ''}><Icon size={19}/>{label}{label === 'Community' && <i>3</i>}</button>)}</nav><div className="sidebar-bottom"><button onClick={() => setSettingsOpen((open) => !open)}><Settings size={18}/>Settings</button>{settingsOpen && <motion.div className="settings-menu" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}><button onClick={logout}><LogOut size={16}/>Log out</button></motion.div>}<ThemeButton dark={dark} setDark={setDark}/></div></aside><main className="dashboard-main"><header className="dash-header"><div><p className="date-text">{today}</p><h1>{heading}</h1></div><div className="header-actions"><div className="header-avatar">{initial}</div></div></header><AnimatePresence mode="wait">{isWorkoutDetail ? <WorkoutDetailPage key={location.pathname} /> : isWorkoutPlan ? <WorkoutPlanPage key="workout-plan" user={user} planSessions={props.planSessions} onCompleteSession={props.completePlanSession} onSelectSession={props.selectPlanSession} /> : tab === 'Workout' ? <WorkoutView key="workout" {...props}/> : tab === 'Community' ? <CommunityView key="community" user={user} progress={props.progress}/> : tab === 'Progress' ? <ProgressView key="progress" {...props}/> : <Overview key="overview" {...props}/>}</AnimatePresence></main><nav className="mobile-nav">{navItems.map(({label, icon: Icon}) => <button key={label} onClick={() => selectTab(label)} className={selectedTab === label ? 'active' : ''}><Icon size={19}/><span>{label.split(' ')[0]}</span></button>)}</nav><AnimatePresence>{celebration && <Celebration message={postWorkoutMessage}/>}</AnimatePresence></div>
}

function Overview({ habits, completed, toggleHabit, setTab, progress, activity, workoutCompleted, openWorkout, quote, generatePlan, selectedPlanSession }) { return <motion.div className="dash-content" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}><Stats progress={progress}/><div className="dashboard-grid"><WorkoutCard workoutCompleted={workoutCompleted} openWorkout={openWorkout} generatePlan={generatePlan} selectedPlanSession={selectedPlanSession}/><ScoreCard progress={progress}/></div><div className="lower-grid"><section className="card activity-card"><div className="section-heading"><div><h2>Activity Overview</h2><p>Your movement this week</p></div></div><ActivityChart activity={activity}/></section><section className="card habit-card"><div className="section-heading"><div><h2>Weekly habits</h2><p>{completed}/7 days completed</p></div><span className="habit-progress">{Math.round(completed/7*100)}%</span></div><div className="habit-days">{weekday.map((day,i) => <button key={i} onClick={() => toggleHabit(i)} className={habits[i] ? 'done' : ''}><span>{day}</span><i>{habits[i] ? <Check size={14}/> : ''}</i></button>)}</div><div className="habit-note"><Leaf size={16}/><span><b>Small steps add up.</b> You've kept your promise for {completed} days.</span></div></section></div><MotivationCard quote={quote}/><section className="card leaderboard-card"><div className="section-heading"><div><span className="eyebrow plain">THIS WEEK</span><h2>Quest leaderboard</h2></div><button className="link-button" onClick={() => setTab('Community')}>View all <ChevronRight size={15}/></button></div><Leaderboard users={leaderboard.slice(0, 4)}/></section></motion.div> }

function Stats({ progress }) { return <section className="stats-row"><Stat icon={<Flame fill="#fb7757"/>} value={progress.streak} label="Day streak" tone="peach"/><Stat icon={<Zap fill="#8f70f6"/>} value={progress.xp.toLocaleString()} label="Total XP" tone="purple"/><Stat icon={<Target/>} value={progress.weeklyQuests} label="Weekly quests" tone="green"/><Stat icon={<Activity/>} value={progress.fitnessScore} label="Fitness score" tone="blue"/></section> }
function WorkoutCard({ workoutCompleted, openWorkout, generatePlan, selectedPlanSession }) { const sessionExercises = selectedPlanSession?.exercises?.slice(0, 3).map((exercise) => ({ name: exercise.name, detail: exercise.sets })) || workouts; const title = selectedPlanSession?.focus || 'Upper body strength'; return <section className="workout-section card"><div className="section-heading"><div><span className="eyebrow plain">{selectedPlanSession ? 'SYNCED FROM MY PLAN' : "THIS WEEK'S QUEST"}</span><h2>{title}</h2><p>{selectedPlanSession?.completed ? 'Session complete — your progress is up to date.' : selectedPlanSession ? 'Your selected personalized training session.' : 'Build strength & confidence'}</p></div><span className="quest-badge"><Dumbbell size={17}/></span></div><div className="workout-meta"><span><CalendarDays size={16}/> {selectedPlanSession?.duration || '42 min'}</span><span><Activity size={16}/> {selectedPlanSession?.level || 'Intermediate'}</span><span><Flame size={16}/> {selectedPlanSession?.completed ? '+50 XP earned' : 'Ready to train'}</span></div><div className="workout-exercises">{sessionExercises.map((item, i) => <div key={item.name}><span>{String(i+1).padStart(2,'0')}</span><b>{item.name}</b><small>{item.detail}</small><Check size={16}/></div>)}</div><button className="button full-button" onClick={selectedPlanSession ? generatePlan : openWorkout}><Play size={16} fill="currentColor"/> {selectedPlanSession ? 'Open My Plan' : workoutCompleted ? 'Redo Workout' : 'Start Workout'}</button><button className="generate-plan-button" onClick={generatePlan}><Sparkles size={15}/> {selectedPlanSession ? 'Change today’s session' : 'Generate Plan'}</button></section> }
function ScoreCard({ progress }) { const degrees = Math.min(progress.fitnessScore, 100) * 3.6; return <section className="score-section card"><div className="section-heading"><div><span className="eyebrow plain">YOUR MOMENTUM</span><h2>Fitness score</h2></div><button className="dots">•••</button></div><div className="score-wrap"><div className="score-ring" style={{ background: `conic-gradient(var(--purple) 0deg ${degrees}deg, var(--line) ${degrees}deg)` }}><div><b>{progress.fitnessScore}</b><span>/ 100</span><small>{progress.fitnessScore ? 'Great' : 'Start here'}</small></div></div><p>Complete workouts to build your <b>fitness score</b>.</p></div><div className="score-breakdown"><span><i className="green-dot"></i>Consistency <b>{progress.weeklyQuests}</b></span><span><i className="orange-dot"></i>Intensity <b>{progress.fitnessScore}</b></span></div></section> }

function ProgressView({ activity, progress, quote, fitnessTip }) { return <motion.div className="dash-content" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><Stats progress={progress}/><section className="card activity-card progress-activity"><div className="section-heading"><div><h2>Activity Overview</h2><p>Your movement this week</p></div></div><ActivityChart activity={activity}/></section><div className="dashboard-grid progress-grid"><ScoreCard progress={progress}/><DailyTipCard tip={fitnessTip}/></div><MotivationCard quote={quote}/></motion.div> }

function WorkoutView({ completedExercises, completeExercise, setTab }) { return <motion.div className="dash-content" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}><section className="workout-section card workout-page-card"><div className="section-heading"><div><span className="eyebrow plain">THIS WEEK'S QUEST</span><h2>Upper body strength</h2><p>Complete every exercise to finish your workout.</p></div><span className="quest-badge"><Dumbbell size={17}/></span></div><div className="workout-page-list">{workouts.map((exercise, index) => <div key={exercise.name}><b>{exercise.name}</b><button className="button small-button" onClick={() => completeExercise(index)} disabled={completedExercises[index]}>{completedExercises[index] ? <><Check size={14}/> Done</> : 'Done'}</button></div>)}</div><button className="link-button workout-back" onClick={() => setTab('Overview')}><ArrowLeft size={15}/> Back to overview</button></section></motion.div> }

function ActivityChart({ activity }) { const hasActivity = activity.some((value) => value > 0); const max = Math.max(1, ...activity); const points = useMemo(() => activity.map((value, index) => `${index * 70.5},${144 - value / max * 120}`).join(' '), [activity, max]); const labels = hasActivity ? [max, Math.ceil(max * .66), Math.ceil(max * .33), 0] : [0, 0, 0, 0]; return <div className="chart"><div className="chart-y">{labels.map((label, index) => <span key={index}>{label}</span>)}</div><svg viewBox="0 0 430 160" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#7a62ed" stopOpacity=".22"/><stop offset="1" stopColor="#7a62ed" stopOpacity="0"/></linearGradient></defs><path d={`M${points} L423,160 L0,160 Z`} fill="url(#area)"/><polyline points={points} fill="none" stroke="#765de9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg><div className="chart-days">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((day) => <span key={day}>{day}</span>)}</div></div> }
function MotivationCard({ quote }) { return <section className="card motivation-card"><Sparkles size={18}/><div><span className="eyebrow plain">DAILY MOTIVATION</span><p>“{quote}”</p></div></section> }
function DailyTipCard({ tip }) { return <section className="card daily-tip-card"><Leaf size={20}/><div><span className="eyebrow plain">TODAY'S FITNESS TIP</span><p>{tip}</p></div></section> }
function Stat({ icon, value, label, tone }) { return <article className={'stat-card '+tone}><span>{icon}</span><div><b>{value}</b><small>{label}</small></div></article> }
function Leaderboard({ users }) { return <div className="leaderboard-list">{users.map((person, index) => <div key={`${person.name}-${index}`} className={person.isYou ? 'is-you' : ''}><span className={'rank r'+index}>{index + 1}</span><b>{person.name}{person.isYou && <small>YOU</small>}</b><strong>{person.xp.toLocaleString()} XP</strong></div>)}</div> }
function CommunityView({ user, progress }) { const communityUsers = [...leaderboard, { name: user.name, xp: progress.xp, isYou: true }].sort((first, second) => second.xp - first.xp); return <motion.div className="dash-content" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}><section className="card leaderboard-card"><div className="section-heading"><div><span className="eyebrow plain">FITQUEST COMMUNITY</span><h2>Quest leaderboard</h2><p>Your latest XP is synced here when you complete a My Plan session.</p></div><Trophy size={20} color="var(--purple)"/></div><Leaderboard users={communityUsers}/></section><section className="card community-card"><div className="section-heading"><div><span className="eyebrow plain">STAY CONNECTED</span><h2>Join the FitQuest Community</h2></div><Users size={20} color="var(--purple)"/></div><div className="community-contact"><MessageCircle size={20}/><div><b>Discord</b><small>FitQuest Community</small></div><span>discord.gg/fitquest-community</span></div><div className="community-contact"><Mail size={20}/><div><b>Gmail</b><small>Email</small></div><span>support@fitquest.app</span></div></section></motion.div> }
function Celebration({ message }) { return <motion.div className="celebration-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.section className="celebration-card" initial={{ scale: .86, y: 20 }} animate={{ scale: 1, y: 0 }}><span className="celebration-emoji">🎉</span><h2>Workout Complete!</h2><p>{message}</p><div><span>+50 XP</span><span>Streak Increased</span><span>Weekly Quest Updated</span><span>Fitness Score Improved</span></div></motion.section></motion.div> }

export default App
