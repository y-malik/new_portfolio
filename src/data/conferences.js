const base = import.meta.env.BASE_URL

function images(slug, count) {
  const dir = `${base}images/conferences/${slug}`
  return Array.from({ length: count }, (_, i) => ({
    thumb: `${dir}/${i + 1}-thumb.jpg`,
    full: `${dir}/${i + 1}-full.jpg`,
  }))
}

export const conferences = [
  {
    slug: 'markhor',
    title: 'Markhor ’22',
    organizer: 'Youth Impact',
    year: '2022',
    description:
      'A wilderness-based leadership program: 30 days virtual, 5 days in the field, building communication, resilience, and teamwork alongside delegates from across Pakistan. Closed out with a community Social Action Project.',
    website: 'https://www.theyouthimpact.org/home/markhor/',
    images: images('markhor', 4),
  },
  {
    slug: 'young-leaders',
    title: '19th Young Leaders Conference',
    organizer: 'School of Leadership',
    year: '2020',
    description:
      'A 6-day residential leadership conference in Karachi with 200+ delegates and top entrepreneurs and speakers. It included panels, simulations, and a 3-month Social Action Project completed afterward.',
    youtube: 'https://www.youtube.com/watch?v=h3ZJOWx-i4o',
    images: images('young-leaders', 3),
  },
]
