import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { profile } from '../data/profile.js'

const BLOB_A = '63% 37% 54% 46% / 55% 48% 52% 45%'
const BLOB_B = '38% 62% 63% 37% / 41% 44% 56% 59%'

export default function Hero() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const blobY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 140])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 60])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -40])

  return (
    <section id="top" ref={ref} className="relative overflow-hidden">
      <motion.div
        style={{ y: blobY }}
        className="absolute inset-0 bg-radial-fade from-ink-800/60 via-ink-950 to-ink-950 pointer-events-none"
      />

      <div className="section relative grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] items-center gap-10 sm:gap-14 py-20 sm:py-28">
        <motion.div style={{ y: contentY }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-base sm:text-lg font-semibold tracking-[0.15em] uppercase text-amber-400"
          >
            {profile.title}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15]"
          >
            <span className="text-white">{profile.headline[0]}</span>{' '}
            <span className="text-amber-400">{profile.headline[1]}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 max-w-xl text-base sm:text-lg text-slate-400"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {profile.positioning.map((p) => (
              <span key={p} className="tag">
                {p}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary"
            >
              View my work <FiArrowRight />
            </motion.a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl"
          >
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl sm:text-3xl font-display font-bold text-white">{stat.value}</dd>
                <p className="mt-1 text-xs text-slate-500 leading-snug">{stat.label}</p>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="justify-self-center md:justify-self-end"
        >
          <div className="relative w-60 h-60 sm:w-80 sm:h-80">
            <motion.div
              animate={{ borderRadius: [BLOB_A, BLOB_B, BLOB_A], rotate: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -inset-6 bg-gradient-to-br from-amber-500/40 via-teal-400/25 to-transparent blur-2xl"
            />
            <motion.div
              animate={{ borderRadius: [BLOB_A, BLOB_B, BLOB_A] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative h-full w-full overflow-hidden border-2 border-amber-400/40 shadow-card-hover"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/profile.jpg`}
                alt={profile.name}
                className="h-full w-full object-cover"
              />
            </motion.div>
            {profile.topRated && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                className="absolute -bottom-2 -left-6 rounded-xl bg-ink-900 border border-white/10 shadow-card px-3.5 py-2"
              >
                <p className="text-xs font-semibold text-amber-400">★ Top Rated</p>
                <p className="text-[11px] text-slate-400">on Upwork</p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
