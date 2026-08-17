import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'
import ProjectCard from './ProjectCard.jsx'
import ProjectModal from './ProjectModal.jsx'
import { powerBiProjects, webScrapingProjects } from '../data/projects.js'

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4 } },
}

function ProjectGrid({ projects, onOpen }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={gridVariants}
      className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
    >
      {projects.map((project) => (
        <motion.div key={project.slug} variants={cardVariants}>
          <ProjectCard project={project} onOpen={() => onOpen(project)} />
        </motion.div>
      ))}
    </motion.div>
  )
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <section id="projects" className="section">
      <SectionHeading eyebrow="Projects" title="Selected work" intro="A sample of client dashboards and automation builds. Click any project for details." />

      <div className="mt-12">
        <h3 className="text-lg font-semibold text-white">Dashboards</h3>
        <ProjectGrid projects={powerBiProjects} onOpen={setActiveProject} />
      </div>

      <div className="mt-14">
        <h3 className="text-lg font-semibold text-white">Python Automation & Scraping</h3>
        <ProjectGrid projects={webScrapingProjects} onOpen={setActiveProject} />
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
