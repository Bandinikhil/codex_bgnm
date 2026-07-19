import { ArrowUpRight, Clock3 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function DayCard({ day, onSelect }) {
  const Icon = day.icon

  return <motion.button
    className={`day-card ${day.accent}`}
    onClick={onSelect}
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -7, scale: 1.015 }}
    whileTap={{ scale: .985 }}
    transition={{ duration: .22 }}
  >
    <span className="day-card-top"><span className="day-icon"><Icon size={22} /></span><ArrowUpRight size={20} /></span>
    <span className="day-label">{day.day.toUpperCase()}</span>
    <strong>{day.focus}</strong>
    <span className="day-description">{day.description}</span>
    <span className="day-card-footer"><Clock3 size={14} /> 35–50 min <span>View plan →</span></span>
  </motion.button>
}
