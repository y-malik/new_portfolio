// Smooth-scrolls to an element and briefly flashes it, so a click on one
// section (e.g. a timeline node) makes it obvious where the page landed.
export function scrollToWithHighlight(id, block = 'start') {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block })
  el.classList.add('flash-highlight')
  window.setTimeout(() => el.classList.remove('flash-highlight'), 1600)
}
