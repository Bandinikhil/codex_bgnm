import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, HeartPulse, Sparkles } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { fitnessGoals, profileSteps, workoutTypes } from '../data/personalizedPlan'

const activityLevels = ['Mostly seated', 'Lightly active', 'Active', 'Very active']
const diets = ['Veg', 'Vegan', 'Non-Veg', 'Eggetarian']
const lifestyles = ['Student', 'Working professional', 'Parent / caregiver', 'Shift worker', 'Retired', 'Other']

function ChoiceGrid({ options, value, onChange }) {
  return <div className="choice-grid">{options.map((option) => <button type="button" key={option} className={value === option ? 'selected' : ''} onClick={() => onChange(option)}>{value === option && <Check size={14} />}{option}</button>)}</div>
}

export default function PlanQuestionnaire({ initialProfile, onComplete }) {
  const [step, setStep] = useState(0)
  const [profile, setProfile] = useState(() => ({
    age: '', gender: '', height: '', weight: '', fitnessLevel: 'Beginner', goal: 'Stay Fit',
    activityLevel: 'Lightly active', workoutType: 'Home', workoutTime: '30', dietPreference: 'Veg',
    lifestyle: 'Working professional', limitations: '', foodPreferences: '', ...initialProfile,
  }))
  const update = (key, value) => setProfile((current) => ({ ...current, [key]: value }))
  const canContinue = step === 0 ? profile.age && profile.gender && profile.height && profile.weight : step === 1 ? profile.goal && profile.workoutType && profile.workoutTime : true
  const finish = () => { if (canContinue) onComplete(profile) }

  return <motion.section className="plan-questionnaire" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
    <header className="questionnaire-intro"><span className="plan-orb"><Sparkles size={18} /></span><div><span className="eyebrow">PERSONAL COACH SETUP</span><h2>Let’s build a plan that fits you.</h2><p>Three quick check-ins. Your answers stay on this device.</p></div></header>
    <div className="question-progress" aria-label={`Step ${step + 1} of ${profileSteps.length}`}><span>STEP {String(step + 1).padStart(2, '0')} / {String(profileSteps.length).padStart(2, '0')}</span><div>{profileSteps.map((item, index) => <i key={item.title} className={index <= step ? 'active' : ''} />)}</div></div>
    <div className="question-card card"><AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: .2 }}>
      <span className="question-icon"><HeartPulse size={20} /></span><h3>{profileSteps[step].title}</h3><p>{profileSteps[step].description}</p>
      {step === 0 && <div className="question-fields"><div className="field-row"><label>Age<input type="number" min="14" max="100" value={profile.age} onChange={(event) => update('age', event.target.value)} placeholder="e.g. 28" /></label><label>Gender<select value={profile.gender} onChange={(event) => update('gender', event.target.value)}><option value="">Select</option><option>Female</option><option>Male</option><option>Non-binary</option><option>Prefer not to say</option></select></label></div><div className="field-row"><label>Height <span>cm</span><input type="number" min="100" max="250" value={profile.height} onChange={(event) => update('height', event.target.value)} placeholder="e.g. 168" /></label><label>Weight <span>kg</span><input type="number" min="30" max="300" value={profile.weight} onChange={(event) => update('weight', event.target.value)} placeholder="e.g. 65" /></label></div><label>Current fitness level</label><ChoiceGrid options={['Beginner', 'Intermediate', 'Advanced']} value={profile.fitnessLevel} onChange={(value) => update('fitnessLevel', value)} /></div>}
      {step === 1 && <div className="question-fields"><label>What’s your primary goal?</label><ChoiceGrid options={fitnessGoals} value={profile.goal} onChange={(value) => update('goal', value)} /><label>Activity level</label><ChoiceGrid options={activityLevels} value={profile.activityLevel} onChange={(value) => update('activityLevel', value)} /><label>Preferred workout type</label><ChoiceGrid options={workoutTypes} value={profile.workoutType} onChange={(value) => update('workoutType', value)} /><label>Available time each day</label><div className="time-options"><ChoiceGrid options={['20', '30', '45', '60']} value={profile.workoutTime} onChange={(value) => update('workoutTime', value)} /><span>minutes</span></div></div>}
      {step === 2 && <div className="question-fields"><label>Diet preference</label><ChoiceGrid options={diets} value={profile.dietPreference} onChange={(value) => update('dietPreference', value)} /><label>Lifestyle</label><ChoiceGrid options={lifestyles} value={profile.lifestyle} onChange={(value) => update('lifestyle', value)} /><div className="field-row"><label>Medical limitations or injuries <span>optional</span><textarea value={profile.limitations} onChange={(event) => update('limitations', event.target.value)} placeholder="Anything your plan should be mindful of?" /></label><label>Foods you like or dislike <span>optional</span><textarea value={profile.foodPreferences} onChange={(event) => update('foodPreferences', event.target.value)} placeholder="For example: enjoy oats, avoid mushrooms" /></label></div></div>}
    </motion.div></AnimatePresence><footer className="question-actions"><button type="button" className="secondary-button" onClick={() => setStep((current) => current - 1)} disabled={step === 0}><ArrowLeft size={16} /> Back</button><button type="button" className="button" onClick={() => step === profileSteps.length - 1 ? finish() : canContinue && setStep((current) => current + 1)} disabled={!canContinue}>{step === profileSteps.length - 1 ? <>Create my plan <Sparkles size={16} /></> : <>Continue <ArrowRight size={16} /></>}</button></footer></div>
  </motion.section>
}
