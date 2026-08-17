import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'
import Carousel from './Carousel.jsx'
import { useLightbox } from '../context/LightboxContext.jsx'
import { technicalCertificates, softSkillCertificates } from '../data/certificates.js'

function CertSlider({ certs }) {
  const { open } = useLightbox()

  const images = certs.map((c) => ({ thumb: c.image.thumb, full: c.image.full }))

  const openGallery = (index) => {
    open(
      certs.map((c) => ({ full: c.image.full, alt: c.title, protect: true })),
      index
    )
  }

  return (
    <div className="w-full max-w-md">
      <Carousel
        images={images}
        alt="Certificate"
        protect
        aspect="aspect-[4/3]"
        interval={2500}
        onExpand={openGallery}
        renderCaption={(i) => (
          <div className="mt-3">
            <p className="text-sm font-semibold text-white leading-snug">{certs[i].title}</p>
            <p className="text-xs text-slate-500">
              {certs[i].issuer}
              {certs[i].date ? ` · ${certs[i].date}` : ''}
            </p>
          </div>
        )}
      />
    </div>
  )
}

export default function Certificates() {
  return (
    <section id="certificates" className="section">
      <SectionHeading eyebrow="Certificates" title="Continuous learning" />

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }}>
          <h3 className="text-lg font-semibold text-white">Technical</h3>
          <div className="mt-5">
            <CertSlider certs={technicalCertificates} />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.1 }}>
          <h3 className="text-lg font-semibold text-white">Soft Skills & Leadership</h3>
          <div className="mt-5">
            <CertSlider certs={softSkillCertificates} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
