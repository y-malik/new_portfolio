const base = import.meta.env.BASE_URL

function img(n) {
  return {
    thumb: `${base}images/feedback/${n}-thumb.jpg`,
    full: `${base}images/feedback/${n}-full.jpg`,
  }
}

// Screenshots left unprotected (no watermark, right-click/drag enabled) per
// client request — these are third-party review screenshots, not deliverables.
export const feedback = [
  {
    title: 'Power BI Data Mart Dashboard Development',
    rating: 5,
    price: '$1,850 fixed price',
    image: img(1),
  },
  {
    title: 'Real Estate Power BI Developer Support',
    rating: 5,
    price: '$1,640 fixed price',
    image: img(2),
  },
  {
    title: 'PostgreSQL Database Analytics & Visualization',
    rating: 5,
    price: '$1,200 fixed + $20/hr · 43 hrs',
    image: img(3),
  },
  {
    title: 'Fashion Reselling Business Dashboard',
    rating: 5,
    price: '$500 fixed price',
    image: img(4),
  },
]
