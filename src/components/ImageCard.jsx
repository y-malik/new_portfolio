import { FiMaximize2 } from 'react-icons/fi'
import ProtectedImage from './ProtectedImage.jsx'

// Uniform thumbnail card: fixed aspect ratio, object-fit cover, click to expand.
// This is the single low-level building block reused by Projects, Certificates,
// Feedback, and Conferences so every image on the site is sized consistently.
export default function ImageCard({
  thumb,
  alt = '',
  protect = false,
  aspect = 'aspect-[4/3]',
  onClick,
  badge,
  className = '',
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-xl bg-ink-900 border border-white/5 cursor-pointer ${aspect} ${className}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClick?.()
      }}
    >
      <ProtectedImage
        src={thumb}
        alt={alt}
        protect={protect}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-200 group-hover:bg-black/40">
        <FiMaximize2 size={20} className="text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      </div>
      {badge && (
        <div className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
          {badge}
        </div>
      )}
    </div>
  )
}
