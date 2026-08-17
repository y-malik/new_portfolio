const base = import.meta.env.BASE_URL

function img(category, slug) {
  return {
    thumb: `${base}images/certificates/${category}/${slug}-thumb.jpg`,
    full: `${base}images/certificates/${category}/${slug}-full.jpg`,
  }
}

export const technicalCertificates = [
  {
    slug: 'databricks-data-analysts',
    title: 'Databricks for Data Analysts',
    issuer: 'LinkedIn Learning',
    date: 'July 2026',
    image: img('technical', 'databricks-data-analysts'),
  },
  {
    slug: 'genai-prompt-engineering',
    title: '1 Million Prompters: Generative AI & Prompt Engineering',
    issuer: 'Dubai Future Foundation',
    image: img('technical', 'genai-prompt-engineering'),
  },
  {
    slug: 'power-automate-advanced',
    title: 'Microsoft Power Automate: Advanced Business Automation',
    issuer: 'LinkedIn Learning',
    date: 'September 2023',
    image: img('technical', 'power-automate-advanced'),
  },
  {
    slug: 'advanced-power-bi',
    title: 'Advanced Microsoft Power BI',
    issuer: 'LinkedIn Learning',
    date: 'September 2022',
    image: img('technical', 'advanced-power-bi'),
  },
  {
    slug: 'python-course',
    title: 'Complete Python Course: Learn Hands On Practically',
    issuer: 'Udemy',
    image: img('technical', 'python-course'),
  },
]

export const softSkillCertificates = [
  {
    slug: 'markhor-certificate',
    title: "Markhor '22: Youth Leadership Conference",
    issuer: 'Youth Impact',
    image: img('soft-skills', 'markhor-certificate'),
  },
  {
    slug: 'young-leaders-certificate',
    title: 'Certificate of Implementation: 19th Young Leaders Conference',
    issuer: 'School of Leadership',
    date: 'December 2020',
    image: img('soft-skills', 'young-leaders-certificate'),
  },
  {
    slug: 'startup-cup',
    title: 'Pakistan Startup Cup',
    issuer: 'TiE Islamabad / U.S. Embassy',
    date: '2017',
    image: img('soft-skills', 'startup-cup'),
  },
  {
    slug: 'event-management',
    title: "Certificate of Participation: Welcome '17 Event Management",
    issuer: 'FAST-NUCES',
    date: 'October 2017',
    image: img('soft-skills', 'event-management'),
  },
  {
    slug: 'adventure-club',
    title: 'Member, FAST Adventure Club',
    issuer: 'FAST-NUCES',
    date: '2017 – 2018',
    image: img('soft-skills', 'adventure-club'),
  },
]
