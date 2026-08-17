import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, intro, center = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5 }}
      className={center ? 'text-center' : ''}
    >
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {intro && <p className={`section-intro ${center ? 'mx-auto' : ''}`}>{intro}</p>}
    </motion.div>
  )
}
