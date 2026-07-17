import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity, ArrowRight, Award, Bell, Bot, CalendarDays, Check, ChevronDown,
  ChevronRight, CircleHelp, Dumbbell, Flame, Home, Leaf, Moon,
  Play, Settings, Sparkles, Sun, Target, Trophy, Users, Zap,
} from 'lucide-react'
import { leaderboard, workouts } from './data'
import { generateWorkoutPlan } from './lib/plan'
import './App.css'

const navItems = [
  { label: 'Overview', icon: Home }, { label: 'My plan', icon: Dumbbell },
  { label: 'Progress', icon: Activity }, { label: 'Community', icon: Users },
]

const weekday = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

function App() {
  const [screen, setScreen] = useState(() => localStorage.getItem('fq-seen') ? 'app' : 'landing')
  const [tab, setTab] = useState('Overview')
  const [dark, setDark] = useState(() => localStorage.getItem('fq-theme') === 'dark')
  const [plan, setPlan] = useState(null)
  const [loadingPlan, setLoadingPlan] = useState(false)
  const [habits, setHabits] = useState(() => JSON.parse(localStorage.getItem('fq-habits') || '[true,true,true,false,false,false,false]'))
  const [toast, setToast] = useState('')

  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; localStorage.setItem('fq-theme', dark ? 'dark' : 'light') }, [dark])
  useEffect(() => { localStorage.setItem('fq-habits', JSON.stringify(habits)) }, [habits])
  useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(''), 3500); return () => clearTimeout(timer) }, [toast])

  const completed = habits.filter(Boolean).length
  const user = { name: 'Alex', level: 12, points: 2840 }

  const startQuest = () => { localStorage.setItem('fq-seen', 'true'); setScreen('app') }
  const generatePlan = async () => {
    setLoadingPlan(true)
    const result = await generateWorkoutPlan({ goal: 'Build strength', level: 'Intermediate', days: 4 })
    setPlan(result); setLoadingPlan(false); setTab('My plan')
  }
  const toggleHabit = (index) => {
    const next = habits.map((value, i) => i === index ? !value : value)
    setHabits(next)
    if (!habits[index]) setToast(index === 2 ? '3-day streak unlocked! ⚡' : 'Habit completed — +25 XP')
  }

  if (screen === 'landing') return <Landing onStart={startQuest} dark={dark} setDark={setDark} />
  return <Dashboard {...{ tab, setTab, dark, setDark, user, plan, loadingPlan, generatePlan, habits, completed, toggleHabit, toast }} />
}

function Brand() { return <div className="brand"><span className="brand-mark"><Zap size={17} fill="currentColor" /></span>FitQuest <b>AI</b></div> }

function ThemeButton({ dark, setDark }) { return <button className="icon-button theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle color theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button> }

function Landing({ onStart, dark, setDark }) {
  return <main className="landing">
    <nav className="landing-nav"><Brand /><div className="nav-actions"><ThemeButton dark={dark} setDark={setDark} /><button className="text-button" onClick={onStart}>Log in</button><button className="button small-button" onClick={onStart}>Start free <ArrowRight size={15}/></button></div></nav>
    <section className="hero-section">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
        <span className="eyebrow"><Sparkles size={14}/> YOUR PERSONAL FITNESS COPILOT</span>
        <h1>Fitness that feels<br/><em>like a quest.</em></h1>
        <p>AI-powered plans, meaningful progress, and a little friendly competition—built around the life you actually live.</p>
        <div className="hero-actions"><button className="button hero-button" onClick={onStart}>Start your quest <ArrowRight size={18}/></button><button className="watch-button"><span><Play size={14} fill="currentColor"/></span>See how it works</button></div>
        <div className="social-proof"><div className="avatar-stack"><i>J</i><i>R</i><i>A</i><i>+</i></div><span><b>12,000+</b> people are moving<br/>with more intention</span></div>
      </motion.div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .65, delay: .1 }}>
        <div className="orb orb-one"></div><div className="orb orb-two"></div>
        <div className="phone-card">
          <div className="phone-top"><span>9:41</span><span>● ● ●</span></div><div className="mini-brand"><Zap size={13} fill="currentColor"/> FitQuest</div>
          <p className="mini-greeting">Good morning, Alex</p><h3>Ready to level up?</h3>
          <div className="mini-score"><span className="ring"><b>72</b><small>score</small></span><div><b>You're on fire!</b><small>+12% this week</small></div><Flame size={26} fill="#ff875c"/></div>
          <div className="today-card"><small>TODAY'S QUEST</small><b>Upper body strength</b><span><Dumbbell size={14}/> 42 min <i>•</i> Intermediate</span><button><Play size={14} fill="currentColor"/></button></div>
          <div className="mini-progress"><div><span>Weekly progress</span><b>4/5 workouts</b></div><div className="progress-track"><i></i></div></div>
        </div>
        <div className="floating-card streak-card"><Flame size={19} fill="#ff875c"/><span><b>7 day streak</b><small>Personal best!</small></span></div>
        <div className="floating-card xp-card"><span className="xp-icon">✦</span><span><b>+120 XP</b><small>Quest complete</small></span></div>
      </motion.div>
    </section>
    <section className="feature-strip"><div><Bot/><span><b>Plan smarter</b><small>Personalized by AI</small></span></div><div><Target/><span><b>Move with purpose</b><small>Goals that fit your life</small></span></div><div><Trophy/><span><b>Celebrate progress</b><small>Every win counts</small></span></div></section>
  </main>
}

function Dashboard({ tab, setTab, dark, setDark, user, plan, loadingPlan, generatePlan, habits, completed, toggleHabit, toast }) {
  return <div className="app-shell">
    <aside className="sidebar"><Brand /><div className="user-mini"><div className="profile-avatar">A</div><div><b>Alex Morgan</b><small>Level {user.level} Explorer</small></div><ChevronDown size={16}/></div><nav className="side-nav">{navItems.map(({label, icon: Icon}) => <button key={label} onClick={() => setTab(label)} className={tab === label ? 'active' : ''}><Icon size={19}/>{label}{label === 'Community' && <i>3</i>}</button>)}</nav><div className="sidebar-bottom"><button><CircleHelp size={18}/>Help center</button><button><Settings size={18}/>Settings</button><ThemeButton dark={dark} setDark={setDark}/></div></aside>
    <main className="dashboard-main"><header className="dash-header"><div><p className="date-text">FRIDAY, MAY 17</p><h1>{tab === 'My plan' ? 'Your AI plan' : `Good morning, ${user.name} ✦`}</h1></div><div className="header-actions"><button className="icon-button"><Bell size={19}/><i></i></button><div className="header-avatar">A</div></div></header>
      <AnimatePresence mode="wait">{tab === 'My plan' ? <PlanView key="plan" plan={plan} loadingPlan={loadingPlan} generatePlan={generatePlan}/> : <Overview key="overview" user={user} habits={habits} completed={completed} toggleHabit={toggleHabit} setTab={setTab}/>}</AnimatePresence>
    </main>
    <nav className="mobile-nav">{navItems.slice(0,4).map(({label, icon: Icon}) => <button key={label} onClick={() => setTab(label)} className={tab === label ? 'active' : ''}><Icon size={19}/><span>{label.split(' ')[0]}</span></button>)}</nav>
    <AnimatePresence>{toast && <motion.div className="achievement-toast" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}><Award size={20}/><span><b>Nice work, Alex!</b><small>{toast}</small></span></motion.div>}</AnimatePresence>
  </div>
}

function Overview({ habits, completed, toggleHabit, setTab }) { return <motion.div className="dash-content" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
  <section className="stats-row"><Stat icon={<Flame fill="#fb7757"/>} value="7" label="Day streak" tone="peach"/><Stat icon={<Zap fill="#8f70f6"/>} value="2,840" label="Total XP" tone="purple"/><Stat icon={<Target/>} value="4 / 5" label="Weekly quests" tone="green"/><Stat icon={<Activity/>} value="72" label="Fitness score" tone="blue"/></section>
  <div className="dashboard-grid"><section className="workout-section card"><div className="section-heading"><div><span className="eyebrow plain">TODAY'S QUEST</span><h2>Upper body strength</h2><p>Build strength &amp; confidence</p></div><span className="quest-badge"><Dumbbell size={17}/></span></div><div className="workout-meta"><span><CalendarDays size={16}/> 42 min</span><span><Activity size={16}/> Intermediate</span><span><Flame size={16}/> 320 kcal</span></div><div className="workout-exercises">{workouts.map((item, i) => <div key={item.name}><span>{String(i+1).padStart(2,'0')}</span><b>{item.name}</b><small>{item.detail}</small><Check size={16}/></div>)}</div><button className="button full-button"><Play size={16} fill="currentColor"/> Start workout</button></section>
  <section className="score-section card"><div className="section-heading"><div><span className="eyebrow plain">YOUR MOMENTUM</span><h2>Fitness score</h2></div><button className="dots">•••</button></div><div className="score-wrap"><div className="score-ring"><div><b>72</b><span>/ 100</span><small>Great</small></div></div><p>You're <b>12% ahead</b> of last week. Keep the rhythm going!</p></div><div className="score-breakdown"><span><i className="green-dot"></i>Consistency <b>82%</b></span><span><i className="orange-dot"></i>Intensity <b>65%</b></span></div></section></div>
  <div className="lower-grid"><section className="card activity-card"><div className="section-heading"><div><h2>Activity overview</h2><p>Your movement this week</p></div><button className="select-button">This week <ChevronDown size={15}/></button></div><ActivityChart/></section><section className="card habit-card"><div className="section-heading"><div><h2>Weekly habits</h2><p>{completed}/7 days completed</p></div><span className="habit-progress">{Math.round(completed/7*100)}%</span></div><div className="habit-days">{weekday.map((day,i) => <button key={i} onClick={() => toggleHabit(i)} className={habits[i] ? 'done' : ''}><span>{day}</span><i>{habits[i] ? <Check size={14}/> : ''}</i></button>)}</div><div className="habit-note"><Leaf size={16}/><span><b>Small steps add up.</b> You've kept your promise for {completed} days.</span></div></section></div>
  <section className="card leaderboard-card"><div className="section-heading"><div><span className="eyebrow plain">THIS WEEK</span><h2>Quest leaderboard</h2></div><button className="link-button" onClick={() => setTab('Community')}>View all <ChevronRight size={15}/></button></div><div className="leaderboard-list">{leaderboard.map((person, i) => <div key={person.name} className={person.you ? 'is-you' : ''}><span className={'rank r'+i}>{i+1}</span><span className="person-avatar">{person.initials}</span><b>{person.name}{person.you && <small>You</small>}</b><span className="person-level">Lvl {person.level}</span><strong>{person.xp.toLocaleString()} XP</strong></div>)}</div></section>
</motion.div> }

function PlanView({ plan, loadingPlan, generatePlan }) { return <motion.div className="dash-content plan-view" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><section className="plan-hero card"><div><span className="eyebrow"><Sparkles size={14}/> FITQUEST INTELLIGENCE</span><h2>A plan that adapts<br/>as you do.</h2><p>Answer a few quick questions and your AI coach will turn your goals into a practical, progressive routine.</p><button className="button" onClick={generatePlan} disabled={loadingPlan}>{loadingPlan ? <><span className="loader"></span> Building your plan</> : <><Bot size={18}/> Generate my plan</>}</button></div><div className="plan-illustration"><span className="planet">✦</span><div className="plan-orbit orbit-a"></div><div className="plan-orbit orbit-b"></div><Dumbbell size={60}/></div></section>{plan && <motion.section className="generated-plan card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}><div className="section-heading"><div><span className="eyebrow plain">YOUR {plan.duration}-WEEK PROGRAM</span><h2>{plan.title}</h2><p>{plan.description}</p></div><span className="generated-icon"><Sparkles/></span></div><div className="plan-days">{plan.days.map((day) => <article key={day.day}><span>{day.day}</span><b>{day.focus}</b><small>{day.duration} · {day.exercises} exercises</small><ChevronRight size={18}/></article>)}</div></motion.section>}<section className="how-it-works"><span>01 <b>Tell us your goal</b></span><span>02 <b>Get your quest map</b></span><span>03 <b>Level up daily</b></span></section></motion.div> }

function Stat({ icon, value, label, tone }) { return <article className={'stat-card '+tone}><span>{icon}</span><div><b>{value}</b><small>{label}</small></div></article> }
function ActivityChart(){ const points = useMemo(() => '0,136 47,126 94,144 141,95 188,109 235,48 282,80 329,18 376,42 423,8', []); return <div className="chart"><div className="chart-y"><span>60</span><span>40</span><span>20</span><span>0</span></div><svg viewBox="0 0 430 160" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#7a62ed" stopOpacity=".22"/><stop offset="1" stopColor="#7a62ed" stopOpacity="0"/></linearGradient></defs><path d={'M'+points+' L423,160 L0,160 Z'} fill="url(#area)"/><polyline points={points} fill="none" stroke="#765de9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><circle cx="329" cy="18" r="5" fill="#fff" stroke="#765de9" strokeWidth="3"/></svg><div className="chart-days"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div> }

export default App
