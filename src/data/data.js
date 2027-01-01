import moyoImg from "../assets/projects/moyo.png";
import jvsImg from "../assets/projects/jvs.png";
import vedaImg from "../assets/projects/veda.png";
import vedatirthImg from "../assets/projects/vedatirth.png";
import cloudvaultImg from "../assets/projects/cloudvault.jpg";
import medcareImg from "../assets/projects/medcare.jpg";
import erpImg from "../assets/projects/erp.png";
import bageshwardhaamImg from "../assets/projects/BageshwarDham.png";
import jobportalImg from "../assets/projects/jobportal.png";
import lms from "../assets/projects/learning.png";
import wanderlust from "../assets/projects/wanderlust.png";

export const Bio = {
  name: "Deepak",
  roles: [
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "DevOps Engineer",
  ],
  description:
    "Full Stack Developer with 2+ years of experience building web apps with React, Next.js, NestJS, PostgreSQL, Docker, and AWS. Currently developing MOYO, a hyper-local platform with 170+ bookable services in Noida.",
  location: "Noida, India",
  email: "deepakraj9454979020@gmail.com",
  emailHref: "mailto:deepakraj9454979020@gmail.com",
  phone: "+91 8081590646",
  phoneHref: "tel:+918081590646",
  whatsappHref:
    "https://wa.me/918081590646?text=" +
    encodeURIComponent(
      "Hi Deepak, I came across your portfolio and would love to connect!",
    ),
  github: "https://github.com/Deepak8081",
  resume:
    "https://drive.google.com/file/d/1iRdZpaUsmviVgpqNUvfmSSbOty_w6g_1/view?usp=sharing",
  linkedin: "https://www.linkedin.com/in/deepak-1a5915256/",
  twitter: "https://twitter.com/deepak",
  insta: "https://www.instagram.com/deepak_chakaravarti",
};

export const stats = [
  { label: "Years Experience", number: 2, decimals: 0, suffix: "+" },
  { label: "Bookable Services", number: 170, decimals: 0, suffix: "+" },
  { label: "Projects Built", number: 15, decimals: 0, suffix: "+" },
  { label: "Live Projects", number: 10, decimals: 0, suffix: "+" },
];

export const skills = [
  {
    title: "Frontend",
    skills: [
      {
        name: "React",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "TypeScript",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
      },
      {
        name: "HTML",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg",
      },
      {
        name: "CSS",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg",
      },
      {
        name: "Bootstrap",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-original.svg",
      },
      {
        name: "Material UI",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/materialui/materialui-original.svg",
      },
      {
        name: "Tailwind CSS",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg",
      },
    ],
  },
  {
    title: "Backend",
    skills: [
      {
        name: "Node.js",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express.js",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg",
      },
      {
        name: "NestJS",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/nestjs/nestjs-original.svg",
      },
    ],
  },
  {
    title: "DevOps, Cloud & Tools",
    skills: [
      {
        name: "AWS",
        image: "/aws.svg",
      },
      {
        name: "Docker",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg",
      },
      {
        name: "Jenkins",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/jenkins/jenkins-original.svg",
      },
      {
        name: "GitHub Actions",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/githubactions/githubactions-original.svg",
      },
      {
        name: "Redis",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg",
      },
      {
        name: "Git",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg",
      },
    ],
  },
  {
    title: "Database & ORM",
    skills: [
      {
        name: "Knex.js",
        image:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/knexjs/knexjs-original.svg",
      },
      {
        name: "Prisma",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/prisma/prisma-original.svg",
      },
      {
        name: "PostgreSQL",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "MongoDB",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg",
      },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    role: "Full Stack Developer",
    company: "Moyo International",
    date: "Nov 2025 – Present",
    highlights: [
      "Building MOYO, a hyper-local home services platform in Noida — customer app, provider app, and booking APIs.",
      "Developed the Operations Admin Panel & CRM for live booking management, provider KYC verification, and role-based access.",
      "Automated deployments with Docker and CI/CD (GitHub Actions, Jenkins) on AWS EC2/S3.",
      "Modeled PostgreSQL schemas with Knex.js and Prisma for booking workflows, and added Redis caching and rate limiting.",
    ],
    skills: [
      "React",
      "Next.js",
      "NestJS",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Redis",
    ],
  },
  {
    id: 1,
    role: "Full Stack Developer",
    company: "Global IT Sources",
    date: "Jun 2025 – Nov 2025",
    highlights: [
      "Built end-to-end web apps for industrial operations and corporate websites using MERN and Next.js.",
      "Developed and deployed ERP, real estate platforms, and client sites.",
      "Built backend APIs with CRUD operations, authentication, and role-based access.",
      "Managed version control with Git and deployed projects on Hostinger.",
    ],
    skills: ["React", "Node.js", "Express.js", "MongoDB", "Next.js", "Tailwind CSS"],
  },
  {
    id: 2,
    role: "Full Stack Developer Intern",
    company: "Sinfolix Technologies",
    date: "Nov 2024 – Apr 2025",
    highlights: [
      "Developed web apps including ERP, landing pages, and customer & employee management systems.",
      "Built responsive UI components with Tailwind CSS for mobile and desktop.",
      "Worked with the team to deliver maintainable, reusable frontend and backend modules.",
    ],
    skills: ["React", "Node.js", "HTML", "CSS", "JavaScript"],
  },
  {
    id: 3,
    role: "Internships",
    company: "Sync Intern & Code Clause",
    date: "Jun 2023 – Oct 2023",
    highlights: [
      "Sync Intern (Sep 2023 – Oct 2023): Built responsive landing pages and client-side form validation with HTML, CSS, and JavaScript.",
      "Code Clause (Jun 2023 – Jul 2023): Created cross-browser UI components and interactive page layouts using HTML, CSS, and vanilla JavaScript.",
    ],
    skills: ["HTML", "CSS", "JavaScript"],
  },
];

export const education = [
  {
    id: 0,
    school: "Kali Charan Nigam Institute of Technology",
    date: "Sep 2021 – May 2025",
    badge: "CGPA: 7.75",
    badgeLabel: "B.Tech CSE",
    degree: "B.Tech in Computer Science & Engineering",
    desc: "Graduated with a Bachelor of Technology in Computer Science and Engineering, focusing on software engineering, algorithms, and full-stack web development.",
  },
];

export const projects = [
  {
    id: 0,
    title: "MOYO — All-in-One Service Ecosystem",
    date: "Nov 2025 – Present",
    category: "production",
    featured: true,
    badge: "Production Flagship",
    metrics: "170+ Bookable Services • Custom Admin Panel & CRM • 3 Microservices • AWS EC2",
    description:
      "A live hyper-local home services platform in Noida with 170+ bookable services. I worked across the customer and provider web portals, the internal Operations Admin Panel & CRM, and three backend microservices (NestJS and Express.js) running on PostgreSQL, Redis, and AWS.",
    details: [
      {
        heading: "Backend Microservices",
        items: [
          "Auth, Admin & CRM Service (Node.js, Express.js, Knex.js): Handles JWT login, role-based access control (RBAC), provider onboarding and KYC checks, wallet withdrawals, referrals, image compression, multi-language translations, BullMQ/Redis-backed push and email campaigns, and automated API smoke tests.",
          "Bidding & Booking Service (Node.js, Express.js, Redis, NATS): Runs live service bidding and booking workflows, Razorpay payment & webhook processing, financial ledger and invoice generation, Redis caching and API rate limiting, AWS S3 file uploads, and OpenTelemetry monitoring.",
          "Provider & Catalog Service (NestJS, TypeScript, Prisma, NATS): Manages 170+ service categories, provider subscriptions, e-learning, and modular APIs with Jest unit and e2e tests.",
        ],
      },
      {
        heading: "Admin Panel, CRM & Web Portals",
        items: [
          "Operations Admin Panel & CRM (React, Vite, TanStack Query, Tailwind CSS): Used by the operations team to track live bookings, assign providers, verify KYC documents, manage staff roles, and run campaigns.",
          "Customer & Provider Web Portals (Next.js, React, Tailwind CSS): Responsive pages for browsing services, booking slots, and managing provider profiles.",
        ],
      },
      {
        heading: "Database, Redis & Deployment",
        items: [
          "Set up PostgreSQL schemas and migrations with Prisma and Knex.js, using Redis for caching, BullMQ background queues, and API rate limiting.",
          "Containerized the services with Docker and automated deployments to AWS EC2 and S3 via GitHub Actions and Jenkins.",
        ],
      },
    ],
    image: moyoImg,
    tags: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Knex.js",
      "Redis",
      "BullMQ",
      "NATS",
      "Razorpay",
      "Rate Limiting",
      "Docker",
      "AWS EC2/S3",
      "Admin Panel / CRM",
    ],
  },
  {
    id: 2,
    title: "Veda Library — Digital Vedic Knowledge Portal",
    date: "Sep 2026 – Oct 2026",
    category: "fullstack",
    featured: true,
    badge: "Full Stack Scripture Portal & CMS",
    metrics: "Full Stack • Custom Admin Panel • REST APIs • 4 Vedas",
    description:
      "Online library of the 4 Vedas and related scriptures. I built the mantra reader (Devanagari, IAST transliteration, word-by-word padapatha, translations), the REST APIs, and an admin panel to upload and organise scriptures.",
    details: [
      {
        heading: "Reader & Scripture Features",
        items: [
          "Mantra reader with Devanagari script, IAST transliteration, word-by-word padapatha, and translations across the 4 Vedas.",
          "Clean navigation built with React 19, React Router v7, and Tailwind CSS v4 for fast browsing across chapters and verses.",
        ],
      },
      {
        heading: "Backend & Admin CMS",
        items: [
          "Built REST APIs with Node.js and Express.js to serve structured scripture data.",
          "Created a custom admin panel so the team can upload, edit, and organise scriptures without touching code.",
        ],
      },
    ],
    image: vedaImg,
    tags: [
      "React 19",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Admin Panel",
      "Tailwind CSS v4",
      "React Router v7",
      "Lucide React",
    ],
    webapp: "https://library.vedastructure.com/",
  },
  {
    id: 10,
    title: "VedaTirth Seva — Puja, Prasad Booking & Admin Panel",
    date: "Dec 2026",
    category: "fullstack",
    featured: true,
    badge: "Full Stack Booking Platform & Admin",
    metrics: "Next.js • Node.js & Express • Prisma & PostgreSQL • Admin Panel",
    description:
      "Full-stack Puja, Chadhava, and Prasad booking platform for sacred temples including Kashi Vishwanath and Ayodhya. Built the storefront and multi-step booking flow (devotee and gotra details, packages, add-ons, cart, order tracking) in Next.js, Tailwind CSS, shadcn/ui, and Framer Motion, plus a dedicated admin panel to upload and manage pujas, packages, prasad items, and bookings, backed by Node.js, Express.js, Prisma, and PostgreSQL APIs.",
    details: [
      {
        heading: "Storefront & Booking Flow",
        items: [
          "Built with Next.js, Tailwind CSS, shadcn/ui, and Framer Motion for temple services at Kashi Vishwanath and Ayodhya.",
          "Multi-step booking flow covering devotee and gotra details, puja packages, add-ons, cart, and order tracking.",
        ],
      },
      {
        heading: "Admin Panel & Backend",
        items: [
          "Dedicated admin panel to upload and manage pujas, packages, prasad items, and customer bookings.",
          "Backed by Node.js and Express.js APIs with Prisma ORM and PostgreSQL.",
        ],
      },
    ],
    image: vedatirthImg,
    tags: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "Admin Panel",
      "Booking System",
    ],
    webapp: "https://tirth.vedastructure.com/",
  },
  {
    id: 5,
    title: "Job Portal — Recruitment Platform",
    date: "Mar 2025 – May 2025",
    category: "fullstack",
    featured: true,
    badge: "Full Stack Platform",
    metrics: "Recruiter & Candidate Portals",
    description:
      "A platform connecting job seekers with employers — profile creation, job search and applications, application tracking, job postings, and candidate communication management.",
    details: [
      {
        heading: "Candidate & Recruiter Workflows",
        items: [
          "Job seekers can build profiles, search openings, apply to roles, and track application status.",
          "Recruiters can publish job listings, review applicants, and manage candidate communication.",
        ],
      },
      {
        heading: "Tech Stack",
        items: [
          "Frontend built with React, Shadcn UI, and Tailwind CSS.",
          "Backend REST APIs and data storage powered by Node.js and MongoDB.",
        ],
      },
    ],
    image: jobportalImg,
    tags: ["React", "Shadcn UI", "Tailwind CSS", "Node.js", "MongoDB"],
    github: "https://github.com/Deepak8081/Job_Portal",
  },
  {
    id: 6,
    title: "Learning Management System",
    date: "Oct 2024 – Nov 2024",
    category: "fullstack",
    featured: true,
    badge: "EdTech Platform",
    metrics: "Course Authoring & Analytics",
    description:
      "A platform for online education and training — course creation and management tools for educators alongside a seamless learning experience for students.",
    details: [
      {
        heading: "Educator & Student Features",
        items: [
          "Course authoring and management dashboard for instructors to publish lessons and track progress.",
          "Clean student portal for browsing courses, watching content, and tracking completion.",
        ],
      },
      {
        heading: "Tech Stack",
        items: [
          "Built with React and Shadcn UI on the frontend, backed by Node.js and MongoDB.",
        ],
      },
    ],
    image: lms,
    tags: ["React", "Shadcn UI", "Node.js", "MongoDB"],
    github: "https://github.com/Deepak8081/Learning-Management-System-",
  },
  {
    id: 3,
    title: "ERP System — Enterprise Resource Planning",
    date: "Jul 2025 – Sep 2025",
    category: "fullstack",
    featured: true,
    badge: "Enterprise SaaS",
    metrics: "Internal Network • Real-time Chat • RBAC",
    description:
      "An internal company management platform for employee operations: real-time chat, attendance tracking, SEO report submissions, and access limited to the office network. Admins assign tasks, generate invoices, and view daily/weekly/monthly performance reports.",
    details: [
      {
        heading: "Employee & Admin Operations",
        items: [
          "Real-time internal chat, daily attendance tracking, and SEO report submissions.",
          "Admin tools for task assignment, invoice generation, and daily/weekly/monthly performance reports.",
          "Role-based access restricted to the office network for internal security.",
        ],
      },
      {
        heading: "Tech Stack",
        items: [
          "Built with React, Shadcn UI, and Tailwind CSS on the frontend, and Node.js + MongoDB on the backend.",
        ],
      },
    ],
    image: erpImg,
    tags: ["React", "Shadcn UI", "Tailwind CSS", "Node.js", "MongoDB"],
    github: "https://github.com/Deepak8081/ERP",
  },
  {
    id: 1,
    title: "JVS — Jyoshna's Versatile Stability",
    date: "Oct 2026",
    category: "frontend",
    featured: false,
    badge: "Corporate Multi-Vertical Portal",
    metrics: "6 Business Verticals • 8 Service Streams • PDF Viewer",
    description:
      "Multi-page company website for JVS covering 6 business verticals. I built the dynamic venture and service detail routes and an in-page brochure PDF viewer, using React 19, React Router v7 and Tailwind CSS v4.",
    details: [
      {
        heading: "Key Features",
        items: [
          "Covers 6 business verticals and 8 service streams with dynamic venture and service detail routes.",
          "Includes an in-page brochure PDF viewer and responsive layouts built with React 19, React Router v7, Tailwind CSS v4, and Framer Motion.",
        ],
      },
    ],
    image: jvsImg,
    tags: [
      "React 19",
      "Tailwind CSS v4",
      "React Router v7",
      "Framer Motion",
      "Lucide React",
      "Vite",
    ],
    github: "https://github.com/Deepak8081/jvs-website",
    webapp: "https://jvs-website-five.vercel.app",
  },
  {
    id: 4,
    title: "Bageshwardhaam Website",
    date: "Jun 2025",
    category: "fullstack",
    featured: true,
    badge: "Live Client Site",
    metrics: "High Traffic • Dynamic Media • SEO Optimized",
    description:
      "Website for Bageshwar Dham with event schedules, live updates and media galleries, with content the team can update without code changes.",
    details: [
      {
        heading: "Key Features",
        items: [
          "Event schedules, live updates, and media galleries designed for high-traffic visitors.",
          "Dynamic content management so the team can update schedules and media without code changes.",
        ],
      },
      {
        heading: "Tech Stack",
        items: [
          "Built with React, Shadcn UI, Tailwind CSS, Node.js, and MongoDB.",
        ],
      },
    ],
    image: bageshwardhaamImg,
    tags: ["React", "Shadcn UI", "Tailwind CSS", "Node.js", "MongoDB"],
    webapp: "https://bageshwardhaam.co.in/",
  },
  {
    id: 11,
    title: "Job & Freelance Automation Bot",
    date: "Dec 2026",
    category: "backend",
    featured: false,
    badge: "AI & Automation",
    metrics: "Gemini AI • Telegram MTProto • 2-Email Strategy • Cron",
    description:
      "A Node.js tool I built to automate my freelance outreach and job applications. It pulls leads from Reddit, Hacker News, RemoteOK, and Telegram, drafts tailored emails using Gemini and Cloudflare Workers AI, checks MX records and replies via Nodemailer/ImapFlow with a 2-email setup, and exports reports to Excel.",
    details: [
      {
        heading: "Lead Discovery & AI Outreach",
        items: [
          "Fetches freelance leads and job postings from Reddit, Hacker News, RemoteOK, and Telegram channels (MTProto).",
          "Uses Gemini AI with Cloudflare Workers AI fallback to draft personalized emails grounded in verified resume facts.",
        ],
      },
      {
        heading: "Email Safety & Reporting",
        items: [
          "Separates full-time applications and freelance outreach across 2 Gmail accounts with MX validation, bounce tracking, and IMAP reply checks.",
          "Schedules daily runs via node-cron and exports lead/status reports to Excel using ExcelJS.",
        ],
      },
    ],
    tags: [
      "Node.js",
      "Gemini AI",
      "Cloudflare Workers AI",
      "Telegram MTProto",
      "Nodemailer",
      "ImapFlow",
      "ExcelJS",
      "node-cron",
    ],
  },
  {
    id: 12,
    title: "WhatsApp Automation & CRM Platform",
    date: "2026",
    category: "fullstack",
    featured: false,
    badge: "Full Stack Automation",
    metrics: "QR Connect • Bulk Messaging • Prisma • Baileys",
    description:
      "Full-stack WhatsApp bulk messaging and CRM app built with React 19, Tailwind CSS, and Node.js + Prisma. Supports QR-based WhatsApp session connect (@whiskeysockets/baileys), contact and group management, bulk message campaigns, live delivery status tracking, and cloud API settings.",
    details: [
      {
        heading: "Messaging & CRM Features",
        items: [
          "QR-code WhatsApp session connect powered by @whiskeysockets/baileys alongside cloud API settings.",
          "Contact and group management, bulk message campaigns, dashboard overview, and delivery status tracking.",
        ],
      },
      {
        heading: "Tech Stack",
        items: [
          "React 19, Tailwind CSS v4, Axios, and Vite on the frontend; Node.js and Prisma ORM on the backend.",
        ],
      },
    ],
    tags: [
      "React 19",
      "Tailwind CSS v4",
      "Node.js",
      "Prisma",
      "WhatsApp API (Baileys)",
      "Axios",
      "Vite",
    ],
  },
  {
    id: 13,
    title: "Grano Foods, Grano Infra & GreenWorld NCR",
    date: "2025",
    category: "frontend",
    featured: false,
    badge: "Live Client Sites",
    metrics: "React 19 • Tailwind CSS v4 • Framer Motion • Live",
    description:
      "Multi-page corporate and real estate/infra websites built for Grano Foods, Grano Infra (granoinfra.com), and GreenWorld NCR (greenworldncr.com) with React 19, React Router v7, and Tailwind CSS v4, including Framer Motion animations, Swiper carousels, and EmailJS contact forms.",
    details: [
      {
        heading: "Live Platforms & Features",
        items: [
          "Delivered separate corporate and showcase websites for Grano Foods, Grano Infra (https://granoinfra.com/), and GreenWorld NCR (https://greenworldncr.com/).",
          "Built with React 19, React Router v7, Tailwind CSS v4, Framer Motion, Swiper carousels, and EmailJS inquiry forms.",
        ],
      },
    ],
    tags: [
      "React 19",
      "Tailwind CSS v4",
      "React Router v7",
      "Framer Motion",
      "Swiper",
      "EmailJS",
      "Vite",
    ],
    webapp: "https://granoinfra.com/",
  },
  {
    id: 14,
    title: "Probasi Mayer Bazar — E-Commerce Backend API",
    date: "2026",
    category: "backend",
    featured: false,
    badge: "E-Commerce API",
    metrics: "Node.js • Express.js • MongoDB • Security & Jest",
    description:
      "Security-hardened e-commerce REST API built with Node.js, Express.js, and MongoDB. Supports OTP auth with refresh tokens, cart, wishlist, orders, coupons, payment transactions, referrals, bulk catalog import jobs, region config, and admin audit logs.",
    details: [
      {
        heading: "Core E-Commerce & Admin Modules",
        items: [
          "OTP authentication with JWT refresh tokens, user profiles, cart, wishlist, order management, coupons, and payment transaction tracking.",
          "Includes referral tracking, bulk catalog import jobs, region-based configuration, WhatsApp notification logs, and admin action audit logs.",
        ],
      },
      {
        heading: "Security & Testing",
        items: [
          "Hardened with bcryptjs, helmet, express-rate-limit, express-mongo-sanitize, hpp, and Jest test suites.",
        ],
      },
    ],
    tags: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT / OTP",
      "Rate Limiting",
      "Helmet",
      "Jest",
    ],
  },
  {
    id: 15,
    title: "Online Grocery Storefront & Admin UI",
    date: "2026",
    category: "frontend",
    featured: false,
    badge: "E-Commerce Storefront",
    metrics: "Next.js 16 • React 19 • TypeScript • Admin Panel",
    description:
      "Modern online grocery storefront built with Next.js 16 (App Router), React 19, TypeScript, and Motion. Includes product detail pages, slide-out cart and wishlist drawers, order tracker, reviews, customer support, user profile, and an admin panel.",
    details: [
      {
        heading: "Storefront & Admin Features",
        items: [
          "Dynamic product pages, category filtering, slide-out cart & wishlist drawers, auth modal, and customer reviews.",
          "Includes an order tracker, user profile page, customer support page, and an integrated Admin Panel.",
        ],
      },
      {
        heading: "Tech Stack",
        items: [
          "Built with Next.js 16 (App Router), React 19, TypeScript, Motion, and Lucide React.",
        ],
      },
    ],
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Motion",
      "Admin Panel",
      "E-Commerce",
    ],
  },
  {
    id: 16,
    title: "Luxury Real Estate Portals — Godrej, Camellias, Aralias & Magnolias",
    date: "Jun 2025 – Nov 2025",
    category: "frontend",
    featured: false,
    badge: "Client Real Estate Sites",
    metrics: "Next.js • React • Tailwind CSS • SEO & Lead Capture",
    description:
      "Responsive property showcase websites built during my time at Global IT Sources for luxury residential projects including Godrej, The Camellias, The Aralias, and The Magnolias—featuring floor-plan sections, amenities, image galleries, and lead-capture forms.",
    details: [
      {
        heading: "Key Features",
        items: [
          "Built dedicated property landing pages for luxury projects (Godrej, The Camellias, The Aralias, and The Magnolias) with mobile-first responsive layouts.",
          "Implemented interactive image galleries, floor-plan & pricing sections, SEO-friendly metadata, and inquiry forms for buyer leads.",
        ],
      },
      {
        heading: "Tech Stack",
        items: [
          "Built using React, Next.js, and Tailwind CSS.",
        ],
      },
    ],
    tags: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Responsive UI",
      "SEO",
      "Lead Forms",
    ],
  },
  {
    id: 17,
    title: "Customer & Employee Management Systems — Sinfolix",
    date: "Nov 2024 – Apr 2025",
    category: "fullstack",
    featured: false,
    badge: "Full Stack Modules",
    metrics: "React • Node.js • MongoDB • Tailwind CSS",
    description:
      "Customer and employee management portals plus responsive landing pages built during my internship at Sinfolix Technologies. Focused on reusable UI components, role-based workflows, and clean REST API integration.",
    details: [
      {
        heading: "Key Features",
        items: [
          "Built customer and employee management modules with CRUD workflows, profile tracking, and responsive layouts for mobile and desktop.",
          "Developed responsive landing pages and reusable frontend/backend modules alongside the engineering team.",
        ],
      },
      {
        heading: "Tech Stack",
        items: [
          "React, Tailwind CSS, JavaScript, Node.js, and MongoDB.",
        ],
      },
    ],
    tags: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "JavaScript",
      "REST APIs",
    ],
  },
  {
    id: 7,
    title: "Wanderlust — Travel & Property Booking",
    date: "Jul 2024 – Aug 2024",
    category: "fullstack",
    featured: false,
    badge: "Airbnb Clone",
    metrics: "Property Listings & Reviews",
    description:
      "A full-stack Airbnb-inspired application for listing and booking properties, with user authentication, reviews, and payment gateway integration. Built with MongoDB, Express.js, and Node.js.",
    details: [
      {
        heading: "Key Features",
        items: [
          "Property listings, booking flow, user authentication, reviews, and payment gateway integration.",
          "Built with Node.js, Express.js, MongoDB, HTML, CSS, and Bootstrap.",
        ],
      },
    ],
    image: wanderlust,
    tags: ["HTML", "CSS", "Bootstrap", "MongoDB", "Node.js"],
    github: "https://github.com/Deepak8081/Wanderlust",
  },
];
