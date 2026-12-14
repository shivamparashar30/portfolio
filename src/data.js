import DonationImg from "./assets/images/all-in-one-donation.png";
import FurnitureImg from "./assets/images/furniture.png";
import FoodImg from "./assets/images/food delivery.png";
import SkillScanImg from "./assets/images/ai-skill-scan.png";
import MovieImg from "./assets/images/movie ticket booking.png";
import AdminImg from "./assets/images/AdminDB.png";
import BodyFatImg from "./assets/images/body-fat-calc.png";
import CadenceImg from "./assets/images/candence.png";
import SpendlyImg from "./assets/images/expendly.png";
import PulseImg from "./assets/images/pulse care.png";

export const links = {
  github: "https://github.com/shivamparashar30",
  linkedin: "https://www.linkedin.com/in/shivamparashar30/",
};

export const nav = [
  { id: "restaurant", label: "Featured" },
  { id: "work", label: "Work" },
  { id: "toolkit", label: "Toolkit" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

/* The restaurant management system: every claim below is from the resume or the product's own
   docs (features that work in production). Set liveUrl to show a "Visit live product" button. */
export const restaurant = {
  title: "Restaurant Management System",
  liveUrl: "",
  status: "Live in production",
  summary: "QR ordering, a kitchen display, a waiter app and an owner dashboard, all live on one Supabase backend.",
  facts: [
    { value: "4", label: "apps" },
    { value: "33", label: "DB tables" },
    { value: "64", label: "RLS policies" },
  ],
  steps: [
    {
      key: "guest",
      who: "Guest",
      title: "Scan the QR and order",
      body: "No app, no account. Guests order from their phone and watch each dish's status live.",
    },
    {
      key: "kitchen",
      who: "Kitchen",
      title: "Ticket hits the kitchen TV",
      body: "Android TV or tablet, with a chime and tickets that turn amber, then red, as time runs.",
    },
    {
      key: "waiter",
      who: "Waiter",
      title: "Waiter gets the alert",
      body: "The staff app buzzes by table when food is ready, a guest calls, or a bill is asked.",
    },
    {
      key: "owner",
      who: "Owner",
      title: "Bill, WhatsApp, reports",
      body: "GST bills with a UPI QR, sent on WhatsApp, plus live sales reports for the owner.",
    },
  ],
  stack: ["Supabase", "PostgreSQL", "Realtime", "Edge Functions", "React", "Next.js", "React Native", "Expo"],
};

export const projectTabs = [
  { id: "mobile", label: "Mobile", short: "mobile app", icon: "phone", badge: "Mobile app" },
  { id: "fullstack", label: "Mobile + Web", short: "mobile + web product", icon: "devices", badge: "Mobile + Web" },
  { id: "web", label: "Web", short: "web app", icon: "monitor", badge: "Web app" },
];

export const projects = [
  // Mobile + Web products (one backend, apps on both)
  {
    title: "Restaurant Management System",
    desc: "Admin dashboard, QR ordering, staff and kitchen apps on one realtime Supabase backend. Live in production.",
    tags: ["Supabase", "React", "React Native", "Next.js"],
    href: "#restaurant",
    internal: true,
    cover: "restaurant",
    type: "fullstack",
  },
  {
    title: "Pulse Care",
    desc: "Four React Native apps (patient, doctor, medical store, diagnostics) and a React admin. 22 tables, 98 security policies, Razorpay, chat and video calls.",
    tags: ["React Native", "React", "Supabase"],
    img: PulseImg,
    href: "https://github.com/shivamparashar30/PulseCare",
    type: "fullstack",
  },
  // Mobile
  {
    title: "Binge Box",
    desc: "Movie and TV app on the TMDB API with watchlists, a player that resumes per episode and Razorpay subscriptions.",
    tags: ["React Native", "Supabase", "Zustand"],
    img: MovieImg,
    href: "https://github.com/shivamparashar30/Bingebox",
    type: "mobile",
  },
  {
    title: "All In One Donation",
    desc: "Donate clothes, money, food and books from one app, with a secure backend.",
    tags: ["React Native", "MongoDB", "Express.js"],
    img: DonationImg,
    href: "https://github.com/shivamparashar30/AIOD-FrontEnd",
    type: "mobile",
  },
  {
    title: "Furniture Ecommerce",
    desc: "Furniture shopping with product browsing, cart management and real-time listings.",
    tags: ["React Native", "MongoDB", "Node.js"],
    img: FurnitureImg,
    href: "https://github.com/shivamparashar30/FurnitureApp-FrontEnd",
    type: "mobile",
  },
  {
    title: "Food Ordering App",
    desc: "Browse restaurants, build a cart and place orders.",
    tags: ["React Native", "MongoDB", "Node.js"],
    img: FoodImg,
    href: "https://github.com/shivamparashar30/Food-order-app",
    type: "mobile",
  },
  {
    title: "Body Fat Calculator",
    desc: "Estimates body fat percentage on device with TensorFlow.",
    tags: ["React Native", "TensorFlow"],
    img: BodyFatImg,
    href: "https://github.com/shivamparashar30/Body-Fat-Calculator",
    type: "mobile",
  },
  // Web
  {
    title: "AI Skill Scan",
    desc: "Resume scanner with real-time skill analysis and job alignment using Puter.js.",
    tags: ["React", "AI", "Puter.js"],
    img: SkillScanImg,
    href: "https://ai-skill-scan-main.vercel.app/",
    live: true,
    type: "web",
  },
  {
    title: "Cadence",
    desc: "Interview prep with 150+ DSA problems, roadmaps, progress tracking and a focus timer.",
    tags: ["React", "Node.js", "MongoDB"],
    img: CadenceImg,
    href: "https://cadence-prep.vercel.app/",
    live: true,
    type: "web",
  },
  {
    title: "Admin Dashboard",
    desc: "Admin dashboard for managing database records.",
    tags: ["React", "Dashboard"],
    img: AdminImg,
    href: "https://admindbshivam.vercel.app",
    live: true,
    type: "web",
  },
  {
    title: "Spendly",
    desc: "Expense tracking and budget management dashboard.",
    tags: ["React", "Firebase"],
    img: SpendlyImg,
    href: "https://spendly-omega-ivory.vercel.app",
    live: true,
    type: "web",
  },
];

export const toolkit = [
  {
    label: "Mobile",
    blurb: "Cross-platform apps, built and shipped to both stores.",
    items: ["React Native", "Expo", "EAS Build", "Redux Toolkit", "Zustand", "Reanimated", "App Store", "Play Store"],
  },
  {
    label: "Backend",
    blurb: "Postgres-first backends with security in the database.",
    items: ["Supabase", "PostgreSQL", "Row-Level Security", "Edge Functions", "Node.js", "Express.js", "MongoDB", "Firebase"],
  },
  {
    label: "Web",
    blurb: "Fast, typed front ends and dashboards.",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "TanStack Query"],
  },
  {
    label: "Languages",
    blurb: "What the code itself is written in.",
    items: ["TypeScript", "JavaScript", "SQL", "Java", "Python"],
  },
  {
    label: "Tools",
    blurb: "How the work gets versioned, tested and deployed.",
    items: ["Git", "GitHub", "Turborepo", "Jest", "Vercel", "Postman", "Jira"],
  },
];

export const experience = [
  {
    when: "Jan 2025 – now",
    role: "Software Engineer",
    org: "Chemflo",
    where: "Remote",
    points: [
      "Built 5+ web and mobile apps from scratch in React and React Native, including a full CRM platform.",
      "Worked directly with chemical-industry clients on CRM and field-operations mobile apps.",
      "Owned Play Store and App Store releases, push notifications and file handling.",
      "Owned testing: wrote the test cases and ran end-to-end tests before every release.",
    ],
    current: true,
  },
  {
    when: "Feb 2024 – Dec 2024",
    role: "React Native Developer",
    org: "Tigbar",
    where: "Remote",
    points: [
      "Built Android and iOS features in React Native with Redux Toolkit and REST APIs.",
      "Delivered features in an Agile team, with GitHub code review and Jira sprints.",
    ],
  },
];

export const education = [
  { when: "Oct 2022 – Jul 2024", title: "Master of Computer Applications", org: "PES University, Bangalore", grade: "CGPA 8.2/10" },
  { when: "Jul 2019 – May 2022", title: "Bachelor of Computer Applications", org: "Aryan College, Ajmer", grade: "CGPA 7.7/10" },
];
