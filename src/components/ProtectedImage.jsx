// Best-effort deterrent against casual right-click-save / drag-save. Not a
// substitute for the build-time watermark, which is the real protection —
// this just removes the two most common one-click ways to grab a clean copy.
export default function ProtectedImage({ src, alt, protect = false, className = '', ...rest }) {
  const guardProps = protect
    ? {
        onContextMenu: (e) => e.preventDefault(),
        onDragStart: (e) => e.preventDefault(),
        draggable: false,
      }
    : {}

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`${className} ${protect ? 'protected-image' : ''}`}
      {...guardProps}
      {...rest}
    />
  )
}
