import { motion } from 'framer-motion'
import ProtectedImage from './ProtectedImage.jsx'
import { experience } from '../data/experience.js'
import { education } from '../data/profile.js'
import { slugify } from '../lib/slug.js'
import { scrollToWithHighlight } from '../lib/scroll.js'

function toYearRange(period) {
  const years = period.match(/\d{4}/g) || []
  if (years.length === 2) return years[0] === years[1] ? years[0] : `${years[0]}–${years[1]}`
  if (years.length === 1) return /present/i.test(period) ? `${years[0]}–Present` : years[0]
  return period
}

const milestones = [
  {
    year: toYearRange(education.period),
    title: education.degree,
    place: 'FAST-NUCES',
    image: education.image,
  },
  ...[...experience].reverse().map((job) => ({
    year: toYearRange(job.period),
    title: job.role,
    place: job.company,
    targetId: `exp-${slugify(job.company)}`,
  })),
]

export default function JourneyTimeline() {
  return (
    <div id="journey-timeline" className="relative py-2 scroll-mt-24">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        style={{ originX: 0 }}
        className="hidden md:block absolute top-6 left-6 right-6 h-0.5 bg-gradient-to-r from-amber-500 via-amber-400/60 to-teal-400/60"
      />
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-3">
        {milestones.map((m, i) => {
          const clickable = !!m.targetId
          const Node = (
            <>
              {m.image ? (
                <ProtectedImage
                  src={m.image}
                  alt={m.title}
                  className="h-12 w-12 shrink-0 rounded-full object-cover border-2 border-amber-400 md:mb-3"
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-ink-900 font-display text-xs font-bold text-amber-400 md:mb-3">
                  {i}
                </div>
              )}
              <div>
                <p className="text-xs font-semibold text-amber-400">{m.year}</p>
                <p className="mt-0.5 text-sm font-semibold leading-snug text-white">{m.title}</p>
                <p className="mt-0.5 text-xs text-slate-500">{m.place}</p>
              </div>
            </>
          )

          return (
            <motion.button
              key={i}
              type="button"
              disabled={!clickable}
              onClick={() => clickable && scrollToWithHighlight(m.targetId)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={clickable ? { y: -4 } : {}}
              whileTap={clickable ? { scale: 0.96 } : {}}
              className={`group relative z-10 flex md:flex-col items-center gap-3 md:gap-0 text-left md:text-center ${
                clickable ? 'cursor-pointer' : 'cursor-default'
              }`}
              aria-label={clickable ? `View details for ${m.title} at ${m.place}` : m.title}
            >
              {Node}
              {clickable && (
                <span className="hidden md:block mt-1.5 text-[10px] font-medium text-slate-600 group-hover:text-amber-400">
                  ↓ details
                </span>
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
