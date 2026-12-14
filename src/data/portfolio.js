import lifeGuardianImage from "../assets/life-guardian-dashboard.png";

export const personal = {
  name: "Mohammed Akeef K",
  role: "Frontend Developer",
  subtitle: "BCA Student",
  college: "Arignar Anna College, Krishnagiri",
  location: "Tamil Nadu, India",
  locationShort: "Tamil Nadu, India",
  email: "mdakeef2009@gmail.com",
  emailHref: "mailto:mdakeef2009@gmail.com?subject=Portfolio%20inquiry",
  phone: "9342903964",
  phoneHref: "tel:+919342903964",
  github: "https://github.com/akeef891",
  linkedin: "https://www.linkedin.com/in/mohammed-akeef-k-3241a1373/",
  instagram: "https://www.instagram.com/md_akeef786/",
  instagramHandle: "md_akeef786",
  resumeUrl: "/Mohammed_Akeef_Full_Stack_Developer_Resume.pdf",
  headline: "I build clean, responsive web interfaces — one project at a time.",
  intro:
    "I'm a second-year BCA student at Arignar Anna College and a Frontend Developer building production-ready applications like my flagship project, Life Guardian. Skilled in React, Next.js, TypeScript, and Firebase, I'm passionate about modern UI engineering and actively seeking frontend internships to learn and contribute to a team.",
  stats: [
    { value: "3", label: "Production apps" },
    { value: "BCA", label: "Year 2 student" },
    { value: "2026", label: "Open to intern" },
  ],
};

export const about = {
  title: "Learning the craft of frontend development",
  description:
    "A motivated student who learns by building — not just by watching tutorials.",
  intro:
    "I'm Mohammed Akeef K, a second-year BCA student at Arignar Anna College and a passionate Frontend Developer. I focus on building production-ready applications to solve real-world problems. For me, frontend development is about combining engineering with UI/UX design—and I believe the best way to master this is by building.",
  journey:
    "My journey started with the fundamentals of HTML, CSS, and JavaScript. As I wanted to build more complex applications, I expanded my stack to React, Next.js, TypeScript, Tailwind CSS, Firebase, and Git/GitHub. I've built projects like TaskQuest, Intern Dashboard, and my flagship emergency response app, Life Guardian. Each project taught me how to handle real-world challenges, manage deployment, and continuously improve my code.",
  closing:
    "I am actively applying for frontend developer internships where I can contribute to production environments while constantly improving my skills under mentorship.",
  focus: [
    "Frontend Development",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Firebase",
    "Responsive UI",
    "Accessibility",
    "Performance",
  ],
  quickStats: [
    { value: "3", label: "Production Apps" },
    { value: "BCA", label: "Year 2 Student" },
    { value: "Role", label: "Frontend Developer" },
    { value: "UI", label: "Responsive UI Enthusiast" },
  ],
  miniHighlights: [
    { label: "Approach", value: "Learn by Building" },
    { label: "Status", value: "Open to Frontend Internship" },
  ],
};

export const skills = [
  {
    category: "Frontend",
    description: "Interfaces, components, and responsive layouts",
    items: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Tools",
    description: "Workflow, design, and shipping faster",
    items: ["Vite", "Git & GitHub", "Figma", "VS Code", "npm", "Responsive Design"],
  },
  {
    category: "Backend & Database",
    description: "APIs and data foundations",
    items: ["REST APIs", "JSON", "Local Storage", "Firebase basics", "MySQL basics"],
  },
];

export const projects = [
  {
    id: "life-guardian",
    title: "Life Guardian",
    description:
      "Life Guardian is a production-ready emergency response Progressive Web Application built to help users stay prepared during emergencies.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "Clerk",
      "Google Maps",
      "Prisma",
      "PWA",
      "Vercel",
    ],
    features: [
      "SOS Emergency Alerts & Contacts",
      "QR Medical Profile & Safety Check-in",
      "Google Maps & Nearby Services",
      "Offline Support & PWA Installation",
    ],
    liveUrl: "https://life-guardian.vercel.app",
    githubUrl: "https://github.com/akeef891/Life-Guardian",
    highlight: true,
    image: lifeGuardianImage,
    accent: "from-rose-950/90 via-[#0c0808] to-red-950/70",
    preview: "life-guardian",
  },
  {
    id: "task-quest",
    title: "Task Quest",
    description:
      "Gamified productivity and task management application built with React, TypeScript, Tailwind CSS, and Firebase. Includes authentication, responsive UI, task organization, and modern frontend architecture.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Firebase", "Framer Motion"],
    features: [
      "Firebase Authentication",
      "Responsive Dashboard",
      "Task Organization",
      "Smooth UI Animations",
    ],
    liveUrl: "https://task-manageer.netlify.app/",
    githubUrl: "https://github.com/akeef891/Task-Quest",
    highlight: true,
    image: taskQuestImage,
    accent: "from-emerald-950/90 via-[#0a1210] to-teal-950/70",
    preview: "task-quest",
  },
  {
    id: "intern-dashboard",
    title: "Intern Dashboard",
    description:
      "Modern internship management dashboard with announcements, leaderboard, event tracking, admin panels, and responsive UI components built for internship workflow management.",
    tags: ["React", "JavaScript", "Tailwind CSS", "Firebase"],
    features: [
      "Dashboard UI",
      "Internship Workflow",
      "Admin Panels",
      "Responsive Design",
    ],
    liveUrl: "https://intern-prohub.netlify.app/",
    githubUrl: "https://github.com/akeef891/Intern-Dashboard",
    highlight: false,
    image: internDashboardImage,
    accent: "from-slate-900/90 via-[#0a0c12] to-indigo-950/60",
    preview: "intern-dashboard",
  },
];

export const navLinks = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
