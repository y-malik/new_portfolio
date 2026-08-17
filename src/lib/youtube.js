export function getYoutubeId(url) {
  if (!url) return null
  const match = url.match(/(?:v=|youtu\.be\/)([\w-]{11})/)
  return match ? match[1] : null
}

export function getYoutubeEmbedUrl(url, { autoplay = false } = {}) {
  const id = getYoutubeId(url)
  if (!id) return null
  return `https://www.youtube.com/embed/${id}${autoplay ? '?autoplay=1&rel=0' : '?rel=0'}`
}

export function getYoutubeThumbnail(url) {
  const id = getYoutubeId(url)
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null
}
