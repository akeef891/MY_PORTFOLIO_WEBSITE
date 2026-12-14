import smartQueueImage from "../assets/smart-queue-dashboard.png";
import lifeGuardianImage from "../assets/life-guardian-dashboard.png";
import taskQuestImage from "../assets/taskquest-dashboard.png";
import internDashboardImage from "../assets/intern-dashboard.png";

export const personal = {
  name: "Mohammed Akeef K",
  role: "Full-Stack Developer",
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
  headline: "I build modern, responsive web applications — frontend to backend.",
  intro:
    "I'm a second-year BCA student at Arignar Anna College and a Full-Stack Developer building modern, responsive web applications with frontend and backend technologies. Projects like Life Guardian combine user interfaces with authentication, data, and application logic. I'm learning by building and open to internships where I can contribute to a team.",
  stats: [
    { value: "3", label: "Production apps" },
    { value: "BCA", label: "Year 2 student" },
    { value: "2026", label: "Open to intern" },
  ],
};

export const about = {
  title: "Learning the craft of full-stack development",
  description:
    "A motivated student who learns by building — not just by watching tutorials.",
  intro:
    "I'm Mohammed Akeef K, a second-year BCA student at Arignar Anna College and a Full-Stack Developer passionate about building modern web applications that solve real-world problems.",
  journey:
    "My development journey began with frontend development, where I learned to create responsive, user-friendly interfaces. Over time I expanded into backend work — authentication, databases, APIs, and application logic — using React, Next.js, TypeScript, Tailwind CSS, Firebase, and Git/GitHub. I enjoy working across the full process: designing the experience, implementing backend functionality, and connecting it into a working application. Projects like TaskQuest, Intern Dashboard, and Life Guardian taught me how to handle real-world challenges, manage deployment, and keep improving my code.",
  closing:
    "I am continuously learning, experimenting with new technologies, and building practical projects to strengthen my understanding of software engineering. I'm open to internships where I can contribute, learn from a team, and keep growing.",
  focus: [
    "Full-Stack Development",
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
    { value: "Role", label: "Full-Stack Developer" },
    { value: "UI", label: "Responsive UI Enthusiast" },
  ],
  miniHighlights: [
    { label: "Approach", value: "Learn by Building" },
    { label: "Status", value: "Open to Internship" },
  ],
  highlights: [
    {
      id: "education",
      label: "Education",
      title: "Bachelor of Computer Applications (BCA)",
      subtitle: "Second-year student · Arignar Anna College",
      body: "Focused on full-stack web development — building responsive interfaces and connecting them with authentication, APIs, and application logic using React, Tailwind CSS, JavaScript, and TypeScript.",
      bodySecondary:
        "Actively building real-world projects and improving skills across UI, backend integrations, and component-driven architecture.",
      tags: ["React", "TypeScript", "Tailwind CSS", "JavaScript"],
      footer: "Working toward a full-stack developer role through internships and steady project work.",
    },
    {
      id: "college",
      label: "College",
      title: "Arignar Anna College",
      subtitle: "Krishnagiri, Tamil Nadu",
      body: "A structured BCA program where coursework meets self-driven learning — labs, assignments, and personal projects run alongside classes.",
      bodySecondary:
        "I learn best by applying concepts in the browser: small experiments first, then fuller apps once the fundamentals feel solid.",
      footer: "Balancing academics with hands-on web development every week.",
    },
    {
      id: "location",
      label: "Location",
      title: "Based in Krishnagiri",
      subtitle: "Tamil Nadu, India",
      body: "Open to remote internships, full-stack developer opportunities, and collaborative projects.",
      bodySecondary: null,
      tags: null,
      footer: null,
    },
  ],
};

export const skills = {
  description:
    "Technologies I'm using and practicing through coursework and personal projects.",
  groups: [
    {
      category: "Frontend",
      description: "Core languages and UI work",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "Responsive Design",
      ],
    },
    {
      category: "Backend & Database",
      description: "Auth, data, and application logic",
      items: ["Firebase", "Prisma", "Authentication", "API Integration"],
    },
    {
      category: "Tools & Workflow",
      description: "How I build and ship projects",
      items: ["TypeScript", "Git & GitHub", "VS Code", "npm", "Vite"],
    },
  ],
};

export const projects = [
  {
    id: "smart-queue",
    title: "Smart Queue",
    description:
      "A full-stack, real-time queue management platform that helps businesses streamline customer flow through QR-based joining, live queue tracking, and dedicated Owner and Staff dashboards.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Clerk",
    ],
    features: [
      "QR-Based Queue Joining",
      "Real-Time Queue Tracking",
      "Owner & Staff Dashboards",
      "Business Queue Management",
    ],
    liveUrl: "https://get-smartqueue.vercel.app",
    githubUrl: "https://github.com/akeef891/Smart-Queue",
    highlight: true,
    image: smartQueueImage,
    accent: "from-sky-950/90 via-[#080b10] to-teal-950/70",
    preview: "smart-queue",
  },
  {
    id: "life-guardian",
    title: "Life Guardian",
    description:
      "Life Guardian is a production-ready emergency response Progressive Web App that helps users stay prepared during emergencies. It combines a responsive frontend with authentication, database-backed profiles, and Google Maps integration for nearby services.",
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
      "Gamified productivity and task management application built with React, TypeScript, Tailwind CSS, and Firebase. Includes authentication, Firebase-backed task data, a responsive dashboard, and task organization.",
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
      "Modern internship management dashboard with announcements, leaderboard, event tracking, and admin panels. Built as a responsive React application with Firebase supporting the internship workflow.",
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

export const contact = {
  title: "Let's connect",
  description:
    "Open to internships, project collaborations, or a quick conversation about web development.",
  ctaTitle: "Ready to connect?",
  ctaText:
    "Whether you're hiring interns, need help on a web project, or just want to say hello — my inbox is open.",
  firestoreCollection: "contactMessages",
};

export const navLinks = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact-touch", label: "Contact" },
];
