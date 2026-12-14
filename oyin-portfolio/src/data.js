// ─────────────────────────────────────────────────────────────
// All the content lives here. Edit this file to update the site —
// no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: ["Oyinkansola", "Ojobo"],
  brand: "OYIN OJOBO",
  year: "2026",
  intro:
    "IT Support Officer, frontend developer and CRM QA tester at CodeLab Educare in Abuja. I build and fix the systems behind a tech school — websites, dashboards, trackers — and test the CRM the team relies on.",
  chips: [
    "Currently: IT Support Officer, CodeLab Educare",
    "Stack: React · WordPress · Elementor · Supabase",
    "Contributor: Drips & Stellar Wave",
  ],
};

export const experience = [
  {
    role: "IT Support Officer",
    org: "CodeLab Educare, Abuja",
    when: ["Apr 2026", "— Present"],
    points: [
      "Manage the full codelab.institute website (WordPress, Elementor): site audits, broken-link fixes, and plugin/licensing resolution for Elementor Pro and LearnPress",
      "Diagnosed and resolved a jQuery/Elementor failure caused by an auto-update, restoring the site with zero downtime",
      "Built a Summer Bootcamp promotional popup with custom HTML/CSS/JS (WPCode) at no additional cost",
      "Improved local search visibility through Google Business Profile optimization and on-page SEO",
      "Cleaned and structured a 501-student enrollment dataset into a formatted leadership report",
      "Coordinate mentor attendance, student onboarding, and class notifications across 5 concurrent programs",
      "Led end-to-end hiring for a Customer Representative role: interview questions, offer letters, and reference checks",
      "Built a graduate job-readiness system using Google Forms, organized Drive folders, and an Excel tracker",
      "Identified and reported phishing attempts on the organization's Meta ad account; implemented 2FA across all social accounts",
    ],
  },
  {
    role: "CRM Quality Assurance Tester",
    org: "CodeLab Educare, Abuja",
    when: ["Sep 2026", "— Present"],
    points: [
      "Test CRM functionalities built in React, identifying bugs and verifying feature behavior across user flows",
      "Document bug reports with steps to reproduce, expected vs. actual outcomes, and severity level",
      "Give structured feedback and improvement suggestions to the development team to improve usability and reliability",
    ],
  },
  {
    role: "Customer Representative",
    org: "CodeLab Educare, Abuja",
    when: ["Oct 2024", "— Apr 2026"],
    points: [
      "Managed student inquiries, communications, and follow-ups for prospective and enrolled students",
      "Supported enrollment and onboarding; promoted to IT Support Officer based on performance",
    ],
  },
];

export const projects = [
  {
    title: "E-Commerce Guest Checkout App",
    stack: "React 19 · Router v7 · TanStack Query",
    description:
      "A guest shopping flow: browse products, add and remove cart items, and check out with a delivery address. Includes a 70% promotional discount calculation and a simulated payment confirmation. Product data is fetched and cached with Axios and TanStack Query v5.",
    link: null, // e.g. { href: "https://github.com/oyinojobo-design/...", label: "View on GitHub →" }
  },
  {
    title: "Drips & Stellar Wave Contributions",
    stack: "Open-source frontend",
    description:
      "Diagnosed and resolved UI and state bugs across community frontend projects, working with other builders to debug issues, verify fixes, and improve reliability and user flow.",
    link: null,
  },
  {
    title: "Student Testimonial & Review Collector",
    stack: "React · Supabase",
    description:
      "A tool for gathering alumni feedback for accreditation and marketing, replacing scattered screenshots with a structured collection.",
    link: null,
  },
  {
    title: "Attendance & Performance Dashboard",
    stack: "React · LocalStorage",
    description:
      "A React app for tracking mentor and student attendance, built to replace manual spreadsheet tracking.",
    link: null,
  },
  {
    title: "codelab.institute — Site Audit & Rebuild",
    stack: "WordPress · Elementor",
    description:
      "End-to-end audit of the organization's site: fixed broken links and placeholder text, corrected navigation labels, resolved a jQuery/Elementor conflict, and confirmed a clean 17-course catalog.",
    link: { href: "https://codelab.institute", label: "codelab.institute →" },
  },
  {
    title: "Internship Partnership Tracker",
    stack: "Spreadsheet system",
    description:
      "A structured system for managing employer partnerships and graduate placements.",
    link: null,
  },
];

export const skills = [
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "React 19", "React Router v7", "Axios", "TanStack Query v5"] },
  { group: "CMS & Web Tools", items: ["WordPress", "Elementor", "WPCode", "Google Business Profile"] },
  { group: "QA", items: ["CRM testing", "Functional testing", "Bug logging", "Feedback documentation"] },
  { group: "Program & Ops", items: ["Program coordination", "Data cleaning & reporting", "Hiring & onboarding", "Stakeholder comms", "Event coordination"] },
  { group: "Data & Productivity", items: ["Google Workspace", "Excel (formulas, tracking)", "Supabase", "Canva"] },
  { group: "Marketing", items: ["Social content strategy", "Copywriting", "Local SEO"] },
];

export const education = [
  {
    title: "Diploma in Advanced Frontend Development",
    school: "CodeLab Educare, Abuja",
    when: "Jul 2026",
    note: "NBTE Accredited · CPN Registered · NITDA Accredited",
  },
  {
    title: "Diploma in Basic Frontend Development",
    school: "CodeLab Educare, Abuja",
    when: "Dec 2025",
    note: "NBTE Accredited · CPN Registered · NITDA Accredited",
  },
  {
    title: "Secondary School Certificate (WAEC/NECO)",
    school: "Government Secondary School, Kubwa, Nigeria",
    when: "2021",
    note: null,
  },
];

export const contact = {
  email: "oyinojobo@gmail.com",
  emailHref: "mailto:oyinojobo@gmail.com",
  linkedin: { href: "https://www.linkedin.com/in/oyinkansola-ojobo-43b369338", label: "oyinkansola-ojobo" },
  github: { href: "https://github.com/oyinojobo-design", label: "oyinojobo-design" },
  location: "Gwarinpa, Abuja, Nigeria",
};

// Sections shown in the nav. `id` must match the section's id in the page.
export const navLinks = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// Words that scroll across the band under the hero.
export const marquee = [
  "Frontend",
  "React",
  "WordPress",
  "CRM testing",
  "Program operations",
  "Open source",
  "Data & reporting",
];
