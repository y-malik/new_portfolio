import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import ProtectedImage from './ProtectedImage.jsx'

export default function ProjectModal({ project, onClose }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    setIndex(0)
  }, [project])

  useEffect(() => {
    if (!project) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % project.images.length)
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + project.images.length) % project.images.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/90 backdrop-blur-sm p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto card grid grid-cols-1 md:grid-cols-[1.7fr_1fr]"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-3 right-3 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition-colors"
            >
              <FiX size={18} />
            </button>

            <div className="relative bg-ink-950">
              <div className="relative aspect-[4/3]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0"
                  >
                    <ProtectedImage
                      src={project.images[index].full}
                      alt={`${project.title} screenshot ${index + 1}`}
                      protect
                      className="h-full w-full object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
                {project.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setIndex((i) => (i - 1 + project.images.length) % project.images.length)}
                      aria-label="Previous image"
                      className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition-colors"
                    >
                      <FiChevronLeft size={20} />
                    </button>
                    <button
                      onClick={() => setIndex((i) => (i + 1) % project.images.length)}
                      aria-label="Next image"
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition-colors"
                    >
                      <FiChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>
              {project.images.length > 1 && (
                <div className="flex gap-2 p-3 overflow-x-auto">
                  {project.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setIndex(i)}
                      className={`shrink-0 h-12 w-16 rounded-md overflow-hidden border-2 transition-colors ${
                        i === index ? 'border-amber-400' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <ProtectedImage src={img.thumb} alt="" protect className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 flex flex-col">
              <h3 className="font-display text-2xl font-bold text-white leading-snug">{project.title}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm sm:text-base text-slate-400 leading-relaxed">{project.description}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
