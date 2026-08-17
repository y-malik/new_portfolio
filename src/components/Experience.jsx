import { motion } from 'framer-motion'
import { FiArrowUp } from 'react-icons/fi'
import SectionHeading from './SectionHeading.jsx'
import { experience } from '../data/experience.js'
import { slugify } from '../lib/slug.js'
import { scrollToWithHighlight } from '../lib/scroll.js'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading eyebrow="Experience" title="Where I've worked" />

      <div className="mt-12 space-y-10">
        {experience.map((job, i) => (
          <div key={job.company} className="relative pl-8 sm:pl-10 border-l-2 border-white/10">
            <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-amber-500 ring-4 ring-ink-950" />

            <motion.div
              id={`exp-${slugify(job.company)}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              whileHover={{ y: -2 }}
              className="relative card p-6 sm:p-8 scroll-mt-24"
            >
              <button
                onClick={() => scrollToWithHighlight('journey-timeline')}
                title="Back to career timeline"
                aria-label="Back to career timeline"
                className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-400 hover:bg-amber-500/20 hover:border-amber-400/50 hover:-translate-y-0.5 transition-all"
              >
                <FiArrowUp size={20} />
              </button>

              <div className="pr-14 sm:pr-16 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-bold text-white">{job.role}</h3>
                <span className="text-sm text-slate-500">{job.period}</span>
              </div>
              <p className="mt-1 text-amber-400 font-medium">
                {job.companyUrl ? (
                  <a href={job.companyUrl} target="_blank" rel="noreferrer" className="hover:underline">
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
                <span className="text-slate-500 font-normal"> · {job.location}</span>
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {job.stack.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-400 list-disc list-inside marker:text-amber-500">
                {job.bullets.map((b, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}
