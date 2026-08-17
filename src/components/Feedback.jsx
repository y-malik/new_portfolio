import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import SectionHeading from './SectionHeading.jsx'
import ImageCard from './ImageCard.jsx'
import { useLightbox } from '../context/LightboxContext.jsx'
import { feedback } from '../data/feedback.js'

export default function Feedback() {
  const { open } = useLightbox()

  return (
    <section id="feedback" className="section">
      <SectionHeading
        eyebrow="Client Feedback"
        title="40+ projects delivered on Upwork"
        intro="A sample of the reviews behind that number."
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {feedback.map((item, i) => (
          <motion.div
            key={item.title}
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } }}
          >
            <ImageCard
              thumb={item.image.thumb}
              alt={item.title}
              aspect="aspect-[4/3]"
              onClick={() =>
                open(
                  feedback.map((f) => ({ full: f.image.full, alt: f.title, protect: false })),
                  i
                )
              }
            />
            <div className="mt-2.5 flex items-center gap-0.5 text-amber-400">
              {Array.from({ length: item.rating }).map((_, idx) => (
                <FiStar key={idx} size={13} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-1 text-sm font-medium text-white leading-snug">{item.title}</p>
            <p className="text-xs text-slate-500">{item.price}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
