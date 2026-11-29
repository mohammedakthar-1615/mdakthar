/*
  ALL YOUR CONTENT LIVES HERE.
  Replace the sample text with your own. You rarely need to touch the components.
*/

export const profile = {
  name: 'Mohammed Akthar',
  monogram: 'MA',
  brandNote: 'junior software developer',
  year: '2026',
  location: 'Madurai, India',
  role: 'Junior Software Engineer',
  // Two-line big name. "em" is the italic teal word.
  headline: [{ text: 'Mohammed' }, { text: '', em: 'Akthar' }],
  portrait: '/me.jpg',
  lede:
    'Tech-focused Computer Science and Design graduate with hands-on experience in full-stack, mobile and web application development using React, React Native, Node.js, PostgreSQL, MySQL and REST APIs.',
  portraitCaption: 'Mohammed Akthar · Portfolio portrait',
};

// Right-side hero plate. Graphic-first, works with or without a portrait.
export const heroArt = {
  currentRole: 'Junior Software Engineer',
  company: 'Firstcall Automation',
  coords: '9.9252 N · 78.1198 E',
  stack: ['React', 'Node.js', 'PostgreSQL'],
};

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
];

// Numbers use "value" (they count up). Text items use "text".
export const stats = [
  { label: 'Projects shipped', value: 3, suffix: '+' },
  { label: 'Internships completed', value: 3, suffix: '' },
  { label: 'Based in', text: 'Madurai, India' },
  { label: 'Currently', text: 'Junior Software Engineer' },
];

export const marquee = [
  'React', 'React Native', 'Node.js', 'Express.js', 'PostgreSQL', 'MySQL', 'Tailwind CSS', 'JavaScript',
];

export const about = {
  kicker: 'Profile',
  title: { before: 'Software that ', em: 'solves', after: ' real problems' },
  lede:
    "I'm a Software Developer building reliable, intuitive, scalable apps for web and mobile.",
  body:
    'I work across React, React Native, Node.js, Java, and PostgreSQL — from interfaces and backend services to databases, including mobile apps, full-stack systems, and industrial dashboards.',
  highlight:
    "Great software is more than code that works — it's thoughtfully designed, dependable, and built to make everyday work easier.",
  closing: 'I enjoy turning complex requirements into clean, practical solutions.',
  facts: [
    { term: 'Role', value: 'Junior Software Engineer' },
    { term: 'Based in', value: 'Madurai, India' },
    { term: 'Education', value: 'B.E. Computer Science and Design' },
    { term: 'Focus', value: 'Full-stack, mobile & UI engineering' },
  ],
};

// cover: harvest | spend | trail | kiln  (illustration style, see Covers.jsx)
export const work = {
  kicker: 'Selected work · 2025–2026',
  title: { before: "Things I've ", em: 'made', after: '' },
  projects: [
    {
      year: '2026',
      type: 'Full-stack web app',
      title: 'Parking Slot Management System',
      description:
        'Full-stack parking management application built on the PERN stack, with JWT authentication, role-based access for users and admins, real-time slot booking, vehicle tracking, automated billing, payments and complaint management, plus an admin dashboard for bookings and revenue.',
      tags: ['PostgreSQL', 'Express.js', 'React.js', 'Node.js'],
      link: '#',
      cover: 'harvest',
      image: '/work/parking.jpg',
      imageAlt: 'Underground parking garage with empty marked bays',
    },
    {
      year: '2026',
      type: 'Mobile app',
      title: 'Job Application Tracker',
      description:
        'Cross-platform mobile app to manage and track job applications, with RESTful APIs featuring JWT authentication, bcrypt password hashing and full CRUD, plus search, status filtering and dashboard analytics.',
      tags: ['React Native', 'Expo', 'Express.js', 'PostgreSQL'],
      link: '#',
      cover: 'spend',
      image: '/work/jobtracker.jpg',
      imageAlt: 'Job application form, pen and laptop on a desk',
    },
    {
      year: '2026',
      type: 'Company website',
      title: 'Gigabase Engineering Services',
      description:
        'Multi-disciplinary engineering services website covering MEP, fire protection and BIM consultancy, with responsive service, projects and enquiry pages built for clarity and fast browsing.',
      tags: ['Next.js', 'Responsive UI', 'SEO', 'Web Design'],
      link: 'https://www.gigabaseengineering.com/',
      cover: 'gigabase',
      image: '/work/gigabase.jpg',
      imageAlt: 'Gigabase Engineering Services website homepage',
    },
  ],
};

export const skills = {
  kicker: 'Index',
  title: { before: 'What I ', em: 'work', after: ' with' },
  groups: [
    {
      name: 'Languages',
      items: [
        ['JavaScript', 'Daily'],
        ['Java', 'Often'],
        ['SQL', 'Often'],
        ['HTML & CSS', 'Daily'],
      ],
    },
    {
      name: 'Frontend',
      items: [
        ['ReactJS', 'Daily'],
        ['React Native', 'Daily'],
        ['Tailwind CSS', 'Often'],
        ['Responsive UI', 'Daily'],
      ],
    },
    {
      name: 'Backend & Database',
      items: [
        ['Node.js', 'Daily'],
        ['Express.js', 'Daily'],
        ['PostgreSQL', 'Often'],
        ['MySQL', 'Daily'],
      ],
    },
    {
      name: 'Tools & Core',
      items: [
        ['Git & GitHub', 'Daily'],
        ['VS Code', 'Daily'],
        ['REST APIs', 'Daily'],
        ['Data Structures & Algorithms', 'Often'],
      ],
    },
  ],
};

export const experience = {
  kicker: 'Record · 2025 to now',
  title: { before: "Where I've ", em: 'been', after: '' },
  entries: [
    {
      years: 'Sep 2026 — Present',
      role: 'Junior Software Engineer',
      org: 'Firstcall Automation Private Limited · India',
      current: true,
      tags: ['MySQL', 'SQL', 'Frontend', 'REST APIs'],
      points: [
        'Manage database operations with MySQL — writing SQL queries and handling application data.',
        'Develop and maintain frontend components to improve application functionality and user experience.',
        'Assist in integrating frontend interfaces with backend data and resolving application issues.',
      ],
    },
    {
      years: 'Jun 2026 — Aug 2026',
      role: 'Software Developer Intern',
      org: 'GB Engineering Services (Zedops) · India',
      tags: ['React Native', 'JavaScript', 'REST APIs'],
      points: [
        'Developed cross-platform mobile applications using React Native and JavaScript.',
        'Implemented UI features, fixed bugs, and integrated REST APIs across application modules.',
        'Collaborated with the development team to test, debug and enhance application functionality.',
      ],
    },
    {
      years: 'Mar 2025 — Apr 2025',
      role: 'Mobile App Development Intern',
      org: 'GB Engineering Services (Zedops) · Madurai, India',
      tags: ['React Native', 'REST APIs', 'UI Design'],
      points: [
        'Built a cross-platform movie application using React Native with responsive, intuitive UI components.',
        'Integrated REST APIs to fetch and display real-time movie data dynamically.',
        'Strengthened debugging and frontend development skills through real-world project implementation.',
      ],
    },
  ],
};

export const quote = {
  text: 'Passionate about building scalable, user-friendly applications.',
  by: 'My focus',
  role: 'On every project',
};

export const contact = {
  kicker: 'Correspondence',
  heading: { before: 'Contact ', em: 'me.' },
  email: 'mkakthar732@gmail.com',
  note: 'Usually replies within a day. Prefer email for project enquiries.',
  links: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/mohammed-akthar' },
    { label: 'Phone · +91 96291 61536', href: 'tel:+919629161536' },
    { label: 'GitHub', href: '#' },
    { label: 'Résumé (PDF)', href: '' },
  ],
};

// Back-cover footer content.
export const footer = {
  kicker: 'Back cover',
  heading: { before: 'Thanks for ', em: 'reading', after: '.' },
  blurb:
    'That is the end of this edition. If something here caught your eye, the line is open — say hello.',
  issue: 'No. 01',
  meta: ['Issue 01', 'MMXXVI', 'Madurai, IN'],
  barcodeCaption: 'MA-2026-MAD',
  colophon: 'Set in Fraunces & Newsreader · Built with React + Vite',
};
