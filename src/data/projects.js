// image paths are generated at build time by scripts/process-images.mjs into
// public/images/<category>/<slug>/<n>-thumb.jpg and <n>-full.jpg
const base = import.meta.env.BASE_URL

function withImages(project, category) {
  const dir = `${base}images/${category}/${project.slug}`
  const images = Array.from({ length: project.imageCount }, (_, i) => ({
    thumb: `${dir}/${i + 1}-thumb.jpg`,
    full: `${dir}/${i + 1}-full.jpg`,
  }))
  return { ...project, images }
}

// Order here is display order. Passport Planner leads; Clays closes the list.
// `summary` is the short one-liner shown on the grid card; `description` is
// the fuller write-up (sourced from each project's own Description.txt)
// shown in the detail modal.
const powerBiRaw = [
  {
    slug: 'passport-planner-dashboard',
    title: 'Premium Passport Planner',
    tags: ['Power BI', 'Azure SQL'],
    imageCount: 2,
    summary: 'Customer-facing flight dashboard for a travel subscription service.',
    description:
      "Developed a customer-focused Power BI dashboard for a travel subscription service, transforming flight search data into clear and actionable insights. Integrated Power BI with Azure SQL Database, applied advanced DAX, and used custom visuals like maps and calendars. Focused on UI/UX design, automated data refresh and security, and ensured accuracy through extensive testing. Delivered a scalable, professional reporting solution that enhanced customer experience and supported the client's subscription model.",
  },
  {
    slug: 'fashion-reseller-dashboard',
    title: 'Fashion Reseller Dashboard',
    tags: ['Power BI', 'Google Sheets'],
    imageCount: 8,
    summary: 'Sales & inventory insights for a fashion reseller.',
    description:
      'Designed a Fashion Reseller Dashboard that connected Google Sheets data with Power BI to give clear insights into inventory and sales performance. Built visuals to track month-over-month and year-over-year trends, platform comparisons, and product categories. Applied advanced DAX for accurate metrics, created a clean, easy-to-use design, and ensured data accuracy through testing. Delivered a scalable solution that helped the client move beyond pivot tables and make smarter business decisions.',
  },
  {
    slug: 'flight-performance-dashboard',
    title: 'Flight Performance Insights',
    tags: ['Power BI'],
    imageCount: 8,
    summary: 'Interactive dashboard turning flight data into decisions.',
    description:
      'Developed an interactive dashboard to analyze performance trends and support decision-making, transforming datasets into clear, insightful visualizations that helped the client answer key business questions, compare options, and make informed choices. Delivered a user-friendly Power BI dashboard, translated performance metrics into meaningful insights, and presented data-driven recommendations backed by visuals, delivering a professional, evidence-based solution the client could act on.',
  },
  {
    slug: 'invoice-summary-dashboard',
    title: 'Invoice Summary Dashboard',
    tags: ['Power BI', 'Dynamics 365'],
    imageCount: 2,
    summary: 'Payment and work-order tracking tied to Field Service.',
    description:
      'Developed an Invoice Summary Dashboard to track key financial and operational metrics. The dashboard displayed invoice status, collected vs. pending payments, estimated vs. actual engineer hours, and task details. Integrated with Dynamics 365 Field Service to capture work orders when engineers completed site tasks. Delivered a clear and practical reporting solution that improved visibility into payment tracking, engineer performance, and overall project progress.',
  },
  {
    slug: 'po-dashboard',
    title: 'PO Dashboard',
    tags: ['Power BI', 'Looker Studio'],
    imageCount: 4,
    summary: 'Vendor spend analysis across 6,000+ purchase records.',
    description:
      'Developed a PO Dashboard to analyze vendor expenses and purchasing patterns across multiple schools and conferences. The solution consolidates data from over 6,000 records to provide insights into vendor performance, pricing trends, and category-wise spending. Built in both Power BI and Google Looker Studio, the dashboard helps stakeholders track costs, compare vendors, and make smarter procurement decisions with a clear, easy-to-navigate layout.',
  },
  {
    slug: 'pump-dashboard',
    title: 'PUMP Dashboard',
    tags: ['Power BI', 'Industrial IoT'],
    imageCount: 2,
    summary: 'Condition monitoring for industrial BFW pumps.',
    description:
      'Developed a PUMP Dashboard to analyze BFW pump running conditions and performance. The dashboard tracked design flow, actual vs. expected flow, suction pressure, temperature, head, pump speed, efficiency, power, and driver performance, with trend analysis to monitor changes over time. Delivered a clear, user-friendly solution that helped visualize pump health, improve performance monitoring, and support data-driven maintenance decisions.',
  },
  {
    slug: 'wet-stock-dashboard',
    title: 'Wet Stock Management',
    tags: ['Power BI', 'Operations'],
    imageCount: 2,
    summary: 'Fuel stock and sales tracking across multiple stations.',
    description:
      'Developed a Wet Stock Management Dashboard to track and analyze key fuel business metrics, including diesel and petrol sales, site performance, tank levels, reconciliation reports, profit, net profit, and actual sales. Designed with a simple, easy-to-use layout, it enabled quick monitoring of stock, improved accuracy in reporting, and offered a data-driven view of business performance across multiple fuel stations.',
  },
  {
    slug: 'supply-chain-dashboard',
    title: 'Supply Chain Management Dashboard',
    tags: ['Power BI', 'Supply Chain'],
    imageCount: 4,
    summary: 'Multi-region supply chain performance across four connected views.',
    description:
      'Built a four-page Power BI solution covering supply chain performance end to end: a regional overview of return rates, fulfilment time, logistics cost, and stock coverage; a service performance view tracking orders, returns, and fulfilment time by hub; a sales and cost synergy view breaking down freight, warehousing, and cost per order; and an inventory tracker monitoring stock coverage and priority by hub. Filterable by region, hub, year, and month, with year-over-year trend lines throughout, so stakeholders can drill from a company-wide summary down to a single hub in a few clicks.',
  },
  {
    slug: 'clays-dashboard',
    title: 'Clays Dashboard',
    tags: ['Power BI', 'IoT'],
    imageCount: 3,
    summary: 'IoT telemetry dashboard for a shooting ground.',
    description:
      'Built a Clays Dashboard as a proof-of-concept Power BI solution to visualize IoT device data for a shooting ground. The dashboard included KPI tiles, activity breakdowns with rainfall overlays, cumulative clay counts with year-end forecasts, and detailed trap-level audits with GPS links. Integrated external rainfall API data and applied DAX for projections, delivering a dynamic, user-focused reporting solution that showcases performance, utilization, and activity trends.',
  },
]

const webScrapingRaw = [
  {
    slug: 'secure-site-scraping',
    title: 'Secure Site & PDF Extraction',
    tags: ['Python', 'GPT-4o'],
    imageCount: 3,
    summary: 'Automated secure-site navigation with CAPTCHA handling.',
    description:
      'Developed a custom Python web scraping solution to automate secure site navigation with CAPTCHA decoding, session handling, and multi-page access. Extracted and converted PDF image data into structured text, enhanced accuracy using GPT-4o, and exported results into clean Excel reports. Translated cURL HTTP requests into Python for seamless cross-site integration, submitting automated POST requests with extracted data, resulting in a robust, stealthy solution for reliable, efficient data extraction.',
  },
  {
    slug: 'nba-stats-scraping',
    title: 'NBA Stats Database',
    tags: ['Python', 'AWS'],
    imageCount: 2,
    summary: 'NBA stats pipeline feeding a cloud database.',
    description:
      'Developed a Python scraper to automatically extract NBA player and team statistics, including advanced, traditional, and usage metrics. Designed and implemented a cloud-based database (AWS) to store structured data for easy access and analysis. Automated daily updates to keep stats current and ensured high accuracy through validation, resulting in a scalable, end-to-end solution combining web scraping, database design, and automation for reliable basketball insights.',
  },
  {
    slug: 'ecommerce-scraping',
    title: 'E-commerce Inventory Automation',
    tags: ['Python', 'Web Scraping'],
    imageCount: 3,
    summary: 'Inventory automation for an e-commerce platform.',
    description:
      'Built a Python-based web scraper to extract sales and product listing data from an e-commerce platform, automating collection of item names, prices, stock status, and sales figures to support inventory tracking. Designed the scraper to handle multi-page navigation, dynamic content, and structured data parsing, organizing extracted results into Excel files for clean, actionable reporting and analysis.',
  },
]

export const powerBiProjects = powerBiRaw.map((p) => withImages(p, 'power-bi'))
export const webScrapingProjects = webScrapingRaw.map((p) => withImages(p, 'web-scraping'))
