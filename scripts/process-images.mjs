// Build-time image pipeline: reads raw originals from the gitignored source
// folders and writes resized (+ watermarked, where applicable) copies into
// public/images. Only the output of this script is ever committed to git —
// raw originals never touch the public repo.
//
// Run with: npm run process-images

import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.resolve(import.meta.dirname, '..')
const OUT_ROOT = path.join(ROOT, 'public', 'images')

const FULL_WIDTH = 2400
const THUMB_WIDTH = 640
const WATERMARK_TEXT = 'YASIR MALIK'

// ---------------------------------------------------------------------------
// Watermark: one or two low-opacity diagonal text marks (not a tiled
// repetition) rendered as SVG and composited onto the raster image at build
// time — not a CSS overlay, so it can't be stripped by editing the page in
// DevTools. Corner placement is enough of a deterrent without covering the
// dashboard content it's protecting.
// ---------------------------------------------------------------------------
function buildWatermarkSvg(width, height, text) {
  const fontSize = Math.max(16, Math.round(width / 24))
  const mark = (x, y, anchor) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Arial, Helvetica, sans-serif" font-size="${fontSize}" font-weight="700" fill="#ffffff" fill-opacity="0.55" stroke="#000000" stroke-opacity="0.25" stroke-width="1" transform="rotate(-18 ${x} ${y})">${text}</text>`

  const marks = [
    mark(width * 0.04, height * 0.94, 'start'),
    mark(width * 0.96, height * 0.09, 'end'),
  ].join('')

  return Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${marks}</svg>`)
}

async function readMeta(buffer) {
  return sharp(buffer).metadata()
}

async function processOne(srcPath, outDir, outName, { watermark, width = FULL_WIDTH, thumbWidth = THUMB_WIDTH }) {
  const raw = await fs.readFile(srcPath)

  let full = sharp(raw)
    .rotate() // respect EXIF orientation
    .resize({ width, withoutEnlargement: true }) // never upscale past the source's native resolution
    .flatten({ background: '#0d1220' })

  let fullBuffer = await full.toBuffer()

  if (watermark) {
    const meta = await readMeta(fullBuffer)
    const svg = buildWatermarkSvg(meta.width, meta.height, WATERMARK_TEXT)
    fullBuffer = await sharp(fullBuffer).composite([{ input: svg }]).toBuffer()
  }

  await fs.mkdir(outDir, { recursive: true })
  // High quality + 4:4:4 chroma so re-encoding a screenshot full of sharp
  // text/UI edges doesn't introduce visible compression artifacts.
  await sharp(fullBuffer)
    .jpeg({ quality: 95, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(path.join(outDir, `${outName}-full.jpg`))
  await sharp(fullBuffer)
    .resize({ width: thumbWidth, withoutEnlargement: true })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(path.join(outDir, `${outName}-thumb.jpg`))
}

async function processSingle(srcPath, outPath, width) {
  const raw = await fs.readFile(srcPath)
  await fs.mkdir(path.dirname(outPath), { recursive: true })
  await sharp(raw)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(outPath)
}

// ---------------------------------------------------------------------------
// Manifest: raw source -> processed output. Slugs here MUST match the paths
// referenced in src/data/*.js.
// ---------------------------------------------------------------------------

const powerBiProjects = [
  { folder: 'Clays Dashboard – IoT Performance & Activity Insights', slug: 'clays-dashboard', files: ['Dashboard_1.jpg', 'Dashboard_2.jpg', 'Dashboard_3.jpg'] },
  { folder: 'Fashion Reseller Dashboard – Sales & Inventory Insights', slug: 'fashion-reseller-dashboard', files: ['Dashboard_1.jpg', 'Dashboard_2.jpg', 'Dashboard_3.jpg', 'Dashboard_4.jpg', 'Dashboard_5.jpg', 'Dashboard_6.jpg', 'Dashboard_7.jpg', 'Dashboard_8.jpg'] },
  { folder: 'Flight Performance Insights Dashboard – Power BI', slug: 'flight-performance-dashboard', files: ['0.jpg', '1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg'] },
  { folder: 'Invoice Summary Dashboard – Payment & Work Order Tracking', slug: 'invoice-summary-dashboard', files: ['35.jpg', '36.jpg'] },
  { folder: 'PO Dashboard – Vendor & Expense Insights', slug: 'po-dashboard', files: ['Dashboard_1.jpg', 'Dashboard_2.jpg', 'Dashboard_3.jpg', 'Dashboard_4.jpg'] },
  { folder: 'PUMP Dashboard – Performance & Condition Monitoring', slug: 'pump-dashboard', files: ['BFW 01.jpg', 'BFW 01 (1).jpg'] },
  { folder: 'Premium Passport Planner – Travel Data Dashboard', slug: 'passport-planner-dashboard', files: ['Dashbord_1.jpg', 'Dashboard_2.jpg'] },
  { folder: 'Wet Stock Management', slug: 'wet-stock-dashboard', files: ['Dashboard_1.jpg', 'Dashboard_2.jpg'] },
  { folder: 'Suppy Chain Management Dashboard', slug: 'supply-chain-dashboard', files: ['Page1.png', 'Page2.png', 'Page3.png', 'Page4.png'] },
]

const webScrapingProjects = [
  { folder: 'Project 1-Python Web Scraping – Secure Site Automation & PDF Data Extraction', slug: 'secure-site-scraping', files: ['18.jpg', '19.jpg', '20.jpg'] },
  { folder: 'Project 2-Python Web Scraping – NBA Player & Team Stats Database', slug: 'nba-stats-scraping', files: ['21.jpg', '22.jpg'] },
  { folder: 'Project 3-E-commerce Sales Data Scraping & Inventory Automation', slug: 'ecommerce-scraping', files: ['23.jpg', '24.jpg', '25.jpg'] },
]

const technicalCertificates = [
  { slug: 'advanced-power-bi', file: 'Advanced Power BI Dashboard.png' },
  { slug: 'power-automate-advanced', file: 'Advanced Task Automation.jfif' },
  { slug: 'databricks-data-analysts', file: 'Databricks for Data Analyst.jfif' },
  { slug: 'genai-prompt-engineering', file: 'Generative AI & Prompt Engineering.png' },
  { slug: 'python-course', file: 'Complete Python Course Learn Hands On Practically.jpg' },
]

const softSkillCertificates = [
  { slug: 'adventure-club', file: 'Adventure Club.jfif' },
  { slug: 'event-management', file: 'Event Management.jfif' },
  { slug: 'markhor-certificate', file: 'Markhor Conference.jfif' },
  { slug: 'startup-cup', file: 'Pakistan Startup Cup.jfif' },
  { slug: 'young-leaders-certificate', file: 'Young Leader Conference.jfif' },
]

const conferences = [
  { slug: 'markhor', folder: 'Markhor Conference', files: ['1.jfif', '2.jfif', '3.jfif', '4.jfif'] },
  { slug: 'young-leaders', folder: 'Young Leaders Conference', files: ['1.jfif', '2.jfif', '4.jfif'] },
]

const feedbackFiles = ['Upwork Feedback 1.png', 'Upwork Feedback 2.png', 'Upwork Feedback 3.png', 'Upwork Feedback 4.png']

async function run() {
  const errors = []
  const track = async (label, fn) => {
    try {
      await fn()
      console.log(`  ok  ${label}`)
    } catch (err) {
      console.error(`  FAIL ${label}:`, err.message)
      errors.push(label)
    }
  }

  console.log('Power BI projects (watermarked + protected)')
  for (const proj of powerBiProjects) {
    const srcDir = path.join(ROOT, 'Power BI', proj.folder)
    const outDir = path.join(OUT_ROOT, 'power-bi', proj.slug)
    for (let i = 0; i < proj.files.length; i++) {
      const n = i + 1
      await track(`power-bi/${proj.slug}/${n}`, () =>
        processOne(path.join(srcDir, proj.files[i]), outDir, String(n), { watermark: true })
      )
    }
  }

  console.log('Web Scraping projects (watermarked + protected)')
  for (const proj of webScrapingProjects) {
    const srcDir = path.join(ROOT, 'Web Scraping', proj.folder)
    const outDir = path.join(OUT_ROOT, 'web-scraping', proj.slug)
    for (let i = 0; i < proj.files.length; i++) {
      const n = i + 1
      await track(`web-scraping/${proj.slug}/${n}`, () =>
        processOne(path.join(srcDir, proj.files[i]), outDir, String(n), { watermark: true })
      )
    }
  }

  console.log('Technical certificates (protected, no watermark)')
  {
    const srcDir = path.join(ROOT, 'Certificates', 'Technical Certificates')
    const outDir = path.join(OUT_ROOT, 'certificates', 'technical')
    for (const cert of technicalCertificates) {
      await track(`certificates/technical/${cert.slug}`, () =>
        processOne(path.join(srcDir, cert.file), outDir, cert.slug, { watermark: false, width: 1400, thumbWidth: 640 })
      )
    }
  }

  console.log('Soft-skill certificates (protected, no watermark)')
  {
    const srcDir = path.join(ROOT, 'Certificates', 'Soft Skills-Nontichnical-Interpersonal Certificates')
    const outDir = path.join(OUT_ROOT, 'certificates', 'soft-skills')
    for (const cert of softSkillCertificates) {
      await track(`certificates/soft-skills/${cert.slug}`, () =>
        processOne(path.join(srcDir, cert.file), outDir, cert.slug, { watermark: false, width: 1400, thumbWidth: 640 })
      )
    }
  }

  console.log('Conference photos (protected, no watermark)')
  for (const conf of conferences) {
    const srcDir = path.join(ROOT, 'Interpersonal and Leadership Skills Conferences-Soft Skills Developement', conf.folder)
    const outDir = path.join(OUT_ROOT, 'conferences', conf.slug)
    for (let i = 0; i < conf.files.length; i++) {
      const n = i + 1
      await track(`conferences/${conf.slug}/${n}`, () =>
        processOne(path.join(srcDir, conf.files[i]), outDir, String(n), { watermark: false })
      )
    }
  }

  console.log('Upwork client feedback (unprotected, per client request)')
  {
    const srcDir = path.join(ROOT, 'Upwork Client Feedback')
    const outDir = path.join(OUT_ROOT, 'feedback')
    for (let i = 0; i < feedbackFiles.length; i++) {
      const n = i + 1
      await track(`feedback/${n}`, () =>
        processOne(path.join(srcDir, feedbackFiles[i]), outDir, String(n), { watermark: false, width: 1400, thumbWidth: 640 })
      )
    }
  }

  console.log('Profile & convocation photos (unprotected, identification images)')
  await track('profile', () => processSingle(path.join(ROOT, 'Professional Profile Photo.jpeg'), path.join(OUT_ROOT, 'profile.jpg'), 900))
  await track('convocation', () => processSingle(path.join(ROOT, 'Convocation Image.jfif'), path.join(OUT_ROOT, 'convocation.jpg'), 900))

  console.log('Resume PDF')
  await track('resume.pdf', async () => {
    await fs.mkdir(path.join(ROOT, 'public'), { recursive: true })
    await fs.copyFile(path.join(ROOT, 'Yasir Malik-Resume.pdf'), path.join(ROOT, 'public', 'resume.pdf'))
  })

  if (errors.length) {
    console.error(`\n${errors.length} item(s) failed:`)
    errors.forEach((e) => console.error(`  - ${e}`))
    process.exitCode = 1
  } else {
    console.log('\nAll images processed successfully.')
  }
}

run()
