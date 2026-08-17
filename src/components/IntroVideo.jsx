import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiPlay, FiX } from 'react-icons/fi'
import { profile } from '../data/profile.js'
import { getYoutubeEmbedUrl, getYoutubeThumbnail } from '../lib/youtube.js'

export default function IntroVideo() {
  const [open, setOpen] = useState(false)
  const thumbnail = getYoutubeThumbnail(profile.youtube)
  const embedUrl = getYoutubeEmbedUrl(profile.youtube, { autoplay: true })

  if (!thumbnail || !embedUrl) return null

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.98 }}
        className="group block w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-card text-left"
        aria-label="Play intro video"
      >
        <div className="relative aspect-video overflow-hidden bg-black">
          <img
            src={thumbnail}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-2xl"
          />
          <img src={thumbnail} alt="Yasir Malik intro video" className="relative h-full w-full object-contain" />
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/20">
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-amber-500 text-ink-950 shadow-card-hover"
            >
              <FiPlay size={24} className="ml-0.5" />
            </motion.span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
          <div>
            <p className="section-eyebrow !text-[10px]">Meet Yasir</p>
            <h3 className="mt-1 font-display text-base sm:text-lg font-bold text-white">Watch my 60-second intro</h3>
          </div>
          <span className="shrink-0 text-xs sm:text-sm font-semibold text-amber-400">Press play →</span>
        </div>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/95 backdrop-blur-sm p-4 sm:p-8"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Close video"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 transition-colors"
            >
              <FiX size={22} />
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="aspect-video w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 shadow-card-hover"
            >
              <iframe
                className="h-full w-full"
                src={embedUrl}
                title="Intro video"
                allow="autoplay; accelerated-video; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
