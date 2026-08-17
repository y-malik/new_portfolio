import { motion } from 'framer-motion'
import { FiYoutube, FiGlobe } from 'react-icons/fi'
import SectionHeading from './SectionHeading.jsx'
import Carousel from './Carousel.jsx'
import { useLightbox } from '../context/LightboxContext.jsx'
import { conferences } from '../data/conferences.js'

function ConferenceBlock({ conf, reverse }) {
  const { open } = useLightbox()

  const openGallery = (index) => {
    open(
      conf.images.map((img, i) => ({ full: img.full, alt: `${conf.title} photo ${i + 1}`, protect: true })),
      index
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className={`card p-5 sm:p-6 grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-8 items-center ${
        reverse ? 'md:[&>*:first-child]:order-2' : ''
      }`}
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-400">
          {conf.organizer} · {conf.year}
        </p>
        <h3 className="mt-2 text-xl font-bold text-white">{conf.title}</h3>
        <p className="mt-3 text-sm text-slate-400 leading-relaxed">{conf.description}</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {conf.youtube && (
            <a
              href={conf.youtube}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors"
            >
              <FiYoutube size={18} /> Watch highlights
            </a>
          )}
          {conf.website && (
            <a
              href={conf.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors"
            >
              <FiGlobe size={18} /> Visit website
            </a>
          )}
        </div>
      </div>

      <Carousel images={conf.images} alt={conf.title} protect aspect="aspect-[16/9]" onExpand={openGallery} />
    </motion.div>
  )
}

export default function Conferences() {
  return (
    <section id="conferences" className="section">
      <SectionHeading eyebrow="Conferences & Leadership" title="Skills no dashboard can teach" />

      <div className="mt-10 space-y-6">
        {conferences.map((conf, i) => (
          <ConferenceBlock key={conf.slug} conf={conf} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}
