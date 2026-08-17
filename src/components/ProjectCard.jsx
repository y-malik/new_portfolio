import { motion } from 'framer-motion'
import ProtectedImage from './ProtectedImage.jsx'

// Upwork-portfolio style: image-forward grid tile. Clicking opens the detail
// modal (ProjectModal) rather than a plain lightbox — the modal carries the
// description and full image set; this card stays deliberately minimal.
export default function ProjectCard({ project, onOpen }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="card overflow-hidden cursor-pointer group"
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onOpen()
      }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <ProtectedImage
          src={project.images[0].thumb}
          alt={project.title}
          protect
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200">
          <span className="text-xs font-semibold text-white">View details →</span>
        </div>
        {project.images.length > 1 && (
          <div className="absolute top-2 right-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
            {project.images.length} photos
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-display text-base font-semibold text-white leading-snug">{project.title}</h3>
        <p className="mt-1 text-sm text-slate-400 leading-snug line-clamp-2">{project.summary}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="tag !py-0.5 !text-[11px]">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
