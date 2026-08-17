import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'
import JourneyTimeline from './JourneyTimeline.jsx'
import SkillCloud from './SkillCloud.jsx'
import IntroVideo from './IntroVideo.jsx'
import { profile } from '../data/profile.js'

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 items-start">
        <div>
          <SectionHeading eyebrow="About" title="My journey into data" />

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            className="mt-8"
          >
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">{profile.about}</p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm text-amber-400">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              Currently building analytics at {profile.employer}
            </p>
          </motion.div>
        </div>

        <div className="lg:mt-6">
          <IntroVideo />
        </div>
      </div>

      <div className="mt-14">
        <JourneyTimeline />
      </div>

      <div className="mt-10">
        <SkillCloud />
      </div>
    </section>
  )
}
