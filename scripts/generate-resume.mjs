/**
 * Generates public/Karaj-Singh-Resume.pdf from the same data used by the site.
 * Run with: npm run resume
 */
import PDFDocument from 'pdfkit'
import fs from 'node:fs'
import path from 'node:path'

const OUT = path.resolve('public/Karaj-Singh-Resume.pdf')

const data = {
  name: 'KARAJ SINGH',
  role: 'Frontend & React Developer  ·  4+ Years Experience',
  contact: '+91 8360954145  ·  karajsingh368@gmail.com  ·  portfolio-in-react-app.vercel.app  ·  Delhi NCR, India',
  summary:
    'Frontend & React Developer with 4+ years of expertise building high-performance web applications, custom digital platforms, and managing server infrastructure. Combines strong fundamentals in React, Node.js, JavaScript, PHP, MySQL, and modern CSS frameworks with WordPress CMS, WooCommerce, payment gateway integration, and server-side operations — including domain management, CNAME and DNS record updates and seamless domain migration. Leverages AI-assisted development workflows to accelerate coding, refactoring, and deployments while maintaining top-tier code quality.',
  experience: [
    {
      role: 'React & Frontend Developer',
      company: 'Shobhit University',
      meta: 'Dec 2023 — Present  |  New Delhi, India',
      bullets: [
        'Designed and developed modern, scalable frontend components using JavaScript, React concepts, HTML5, and CSS3.',
        'Optimised web portals for lightning-fast load times, exceptional mobile responsiveness, and high SEO rankings.',
        'Collaborated with cross-functional teams to translate complex business workflows into seamless UI experiences.',
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'BlueMile Digital',
      meta: 'Sep 2023 — Dec 2023  |  Mohali Sec. 74, India',
      bullets: [
        'Developed high-converting e-commerce web applications and digital agency landing pages.',
        'Converted Figma / Adobe XD wireframes into pixel-perfect, responsive layouts with clean CSS/SCSS and JavaScript.',
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'Collationhub',
      meta: 'Feb 2023 — Aug 2023  |  Mohali Sec. 74, India',
      bullets: [
        'Designed and delivered feature-rich e-commerce and specialised jewellery web applications.',
        'Improved user engagement through interactive UI enhancements and robust cross-browser compatibility checks.',
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'TIS India',
      meta: 'Jul 2022 — Jan 2023  |  Sector 8, Noida, India',
      bullets: [
        'Built scalable frontend layouts and responsive interfaces for diverse global enterprise clients.',
        'Ensured strict adherence to web accessibility standards and semantic HTML structures.',
      ],
    },
  ],
  skills: [
    ['Frontend', 'React JS, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap'],
    ['Backend & Data', 'Node.js, PHP, MySQL, REST API Integration'],
    ['CMS & Commerce', 'WordPress, WooCommerce, E-Commerce, Payment Gateway Integration'],
    ['Tooling & Hosting', 'GitHub, GitLab, Vercel, Hosting & Server Handling, Domain / DNS Management'],
    ['AI Workflow', 'Claude AI, Gemini AI, ChatGPT, Prompt Engineering'],
    ['Other', 'SEO Optimization, Responsive Web Design, Pixel Perfect, Photoshop, Figma, Canva'],
  ],
  projects: [
    ['Shobhit University Admissions', 'admissions.shobhituniversity.ac.in', 'React JS'],
    ['Devdoot Web App', 'devdoot.org', 'React JS'],
    ['Shobhit University', 'shobhituniversity.ac.in', 'University portal'],
    ['Suraksha Healthcare', 'surakshahealthcare.com', 'Healthcare'],
    ['Grand Diamonds', 'granddiamonds.com', 'Jewellery / E-commerce'],
    ['MVR Store', 'mvr-store.com', 'E-commerce'],
    ['Tour My India', 'tourmyindia.com', 'Travel'],
    ['Bandhavgarh National Park', 'bandhavgarh-national-park.com', 'Travel'],
    ['Shobhit University Convocation', 'shobhituniversity.ac.in/convocation', 'Microsite'],
    ['Sangeetam, Shobhit University', 'sangeetam.shobhituniversity.ac.in', 'Events'],
    ['NJB Shobhit University', 'njb.shobhituniversity.ac.in', 'Portal'],
    ['Shobhit University Admission', 'admission.shobhituniversity.ac.in', 'Portal'],
    ['Swarns', 'swarns.co.in', 'E-commerce'],
    ['Shemesh Goud', 'shemeshgoud.be', 'Jewellery'],
    ['Stem Insights', 'steminsights.org', 'Business'],
    ['High End CW', 'highendcw.com.au', 'Business'],
    ['Personal Portfolio', 'portfolio-in-react-app.vercel.app', 'React JS'],
  ],
  education: [
    ['Master of Arts', 'Panjab University', '2020 — 2022  |  Abohar, Panjab, India'],
    ['DCA (Diploma in Computer Application)', 'ISO 1901 : 2015', '2020 — 2021  |  Abohar, Panjab, India'],
  ],
  languages: 'Hindi (Native)  ·  Punjabi (Native)  ·  English (Intermediate)',
}

const doc = new PDFDocument({ size: 'A4', margin: 46, info: { Title: 'Karaj Singh — Resume', Author: 'Karaj Singh' } })
doc.pipe(fs.createWriteStream(OUT))

const M = doc.page.margins
const W = doc.page.width - M.left - M.right
const ACCENT = '#0e7490'
const INK = '#0f172a'
const BODY = '#334155'
const MUTED = '#64748b'
const RULE = '#e2e8f0'

const line = (color = RULE, width = 1) => {
  doc.moveDown(0.2).strokeColor(color).lineWidth(width).moveTo(M.left, doc.y).lineTo(M.left + W, doc.y).stroke()
}

function section(title) {
  if (doc.y > doc.page.height - M.bottom - 90) doc.addPage()
  doc.moveDown(0.65)
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor(ACCENT).text(title.toUpperCase(), M.left, doc.y, { characterSpacing: 1.4 })
  const y = doc.y + 3
  doc.strokeColor(RULE).lineWidth(1).moveTo(M.left, y).lineTo(M.left + W, y).stroke()
  doc.y = y
  doc.moveDown(0.5)
}

function bullet(text) {
  const y = doc.y
  doc.circle(M.left + 2.5, y + 4.2, 1.5).fill(ACCENT)
  doc.font('Helvetica').fontSize(9).fillColor(BODY)
  doc.text(text, M.left + 12, y, { width: W - 12, lineGap: 1.5 })
  doc.moveDown(0.18)
}

/* ---------- Header ---------- */
doc.font('Helvetica-Bold').fontSize(24).fillColor(INK).text(data.name, M.left, M.top, { characterSpacing: 0.6 })
doc.moveDown(0.25)
doc.font('Helvetica-Bold').fontSize(10).fillColor(ACCENT).text(data.role, M.left, doc.y, { characterSpacing: 0.3 })
doc.moveDown(0.35)
doc.font('Helvetica').fontSize(8.4).fillColor(MUTED).text(data.contact, M.left, doc.y, { lineGap: 1.5 })
line(ACCENT, 2)

/* ---------- Summary ---------- */
section('Summary')
doc.font('Helvetica').fontSize(9).fillColor(BODY).text(data.summary, M.left, doc.y, { width: W, align: 'justify', lineGap: 2.2 })

/* ---------- Experience ---------- */
section('Professional Experience')
data.experience.forEach((job) => {
  if (doc.y > doc.page.height - M.bottom - 80) doc.addPage()
  doc.font('Helvetica-Bold').fontSize(10.5).fillColor(INK).text(job.role, M.left, doc.y, { width: W })
  doc.font('Helvetica-Bold').fontSize(9).fillColor(ACCENT).text(job.company, M.left, doc.y, { width: W })
  doc.font('Helvetica').fontSize(8.2).fillColor(MUTED).text(job.meta, M.left, doc.y, { width: W })
  doc.moveDown(0.25)
  job.bullets.forEach(bullet)
  doc.moveDown(0.4)
})

/* ---------- Skills ---------- */
section('Technical Skills')
data.skills.forEach(([label, items]) => {
  const y = doc.y
  doc.font('Helvetica-Bold').fontSize(8.8).fillColor(INK).text(label, M.left, y, { width: 92 })
  const labelHeight = doc.heightOfString(label, { width: 92 })
  doc.font('Helvetica').fontSize(8.8).fillColor(BODY).text(items, M.left + 98, y, { width: W - 98, lineGap: 1.6 })
  doc.y = Math.max(doc.y, y + labelHeight)
  doc.moveDown(0.3)
})

/* ---------- Projects ---------- */
section('Key Projects')
data.projects.forEach(([name, url, type]) => {
  if (doc.y > doc.page.height - M.bottom - 28) doc.addPage()
  doc.font('Helvetica-Bold').fontSize(8.8).fillColor(INK).text(`${name}  `, M.left, doc.y, { width: W, continued: true })
  doc.font('Helvetica').fontSize(8.3).fillColor(ACCENT).text(`${url}`, { continued: true })
  doc.font('Helvetica').fontSize(8.3).fillColor(MUTED).text(`  ·  ${type}`)
})

/* ---------- Education ---------- */
section('Education')
data.education.forEach(([degree, school, meta]) => {
  if (doc.y > doc.page.height - M.bottom - 40) doc.addPage()
  doc.font('Helvetica-Bold').fontSize(9.6).fillColor(INK).text(degree, M.left, doc.y, { width: W })
  doc.font('Helvetica').fontSize(8.3).fillColor(MUTED).text(meta, M.left, doc.y, { width: W })
  doc.font('Helvetica-Bold').fontSize(8.8).fillColor(ACCENT).text(school, M.left, doc.y, { width: W })
  doc.moveDown(0.5)
})

/* ---------- Languages ---------- */
section('Languages')
doc.font('Helvetica').fontSize(9).fillColor(BODY).text(data.languages, M.left, doc.y, { width: W })

doc.end()
console.log(`Resume written to ${OUT}`)
