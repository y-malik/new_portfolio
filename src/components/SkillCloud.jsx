import { motion } from 'framer-motion'
import { FiBarChart2, FiCloud, FiCode, FiZap } from 'react-icons/fi'
import { skillGroups } from '../data/profile.js'

const ICONS = [FiBarChart2, FiCloud, FiCode, FiZap]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const card = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45 } },
}
const tagList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.15 } },
}
const tagItem = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25 } },
}

// A true 2x2 grid (not CSS multi-column) so both rows align symmetrically —
// the previous masonry layout left uneven column heights.
export default function SkillCloud() {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={container}
      className="grid grid-cols-1 sm:grid-cols-2 gap-5"
    >
      {skillGroups.map((group, i) => {
        const Icon = ICONS[i % ICONS.length]
        return (
          <motion.div
            key={group.title}
            variants={card}
            whileHover={{ y: -5, scale: 1.015 }}
            transition={{ duration: 0.2 }}
            className="card p-6 flex flex-col"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
                <Icon size={16} />
              </span>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wide">{group.title}</h3>
            </div>
            <motion.div variants={tagList} className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <motion.span key={skill} variants={tagItem} className="tag">
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
