import { useEffect } from 'react'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { useLightbox } from '../context/LightboxContext.jsx'
import ProtectedImage from './ProtectedImage.jsx'

export default function Lightbox() {
  const { state, close, next, prev } = useLightbox()

  useEffect(() => {
    if (!state) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [state, close, next, prev])

  if (!state) return null

  const { images, index } = state
  const current = images[index]
  const hasMultiple = images.length > 1

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/95 backdrop-blur-sm p-4 sm:p-8"
      onClick={close}
      role="dialog"
      aria-modal="true"
    >
      <button
        onClick={close}
        aria-label="Close"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 transition-colors"
      >
        <FiX size={22} />
      </button>

      {hasMultiple && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            prev()
          }}
          aria-label="Previous image"
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 sm:p-3 text-white hover:bg-white/20 transition-colors"
        >
          <FiChevronLeft size={24} />
        </button>
      )}

      <figure
        className="max-w-5xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <ProtectedImage
          src={current.full}
          alt={current.alt || ''}
          protect={!!current.protect}
          className="max-h-[80vh] w-auto max-w-full rounded-lg shadow-card-hover object-contain"
        />
        {current.caption && (
          <figcaption className="mt-4 text-center text-sm text-slate-400">{current.caption}</figcaption>
        )}
        {hasMultiple && (
          <div className="mt-3 text-xs text-slate-500 tracking-wide">
            {index + 1} / {images.length}
          </div>
        )}
      </figure>

      {hasMultiple && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            next()
          }}
          aria-label="Next image"
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 sm:p-3 text-white hover:bg-white/20 transition-colors"
        >
          <FiChevronRight size={24} />
        </button>
      )}
    </div>
  )
}
