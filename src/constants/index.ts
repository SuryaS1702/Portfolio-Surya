import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  reactjs,
  nextjs,
  tailwind,
  nodejs,
  python,
  postgresql,
  git,
  docker,
  aws,
  kubernetes,
  aiAgents,
  redux,
  ncratleos,
  nexusai,
  coderise,
  sentinel,
  syncboard,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "achievements",
    title: "Achievements",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
 { title: "Frontend Development", icon: web, kind: "webdev", description: "Building responsive interfaces with HTML, CSS and JavaScript." },
 { title: "Backend Development", icon: backend, kind: "system-design", description: "Learning application logic, APIs and backend development." },
 { title: "Database Management", icon: mobile, kind: "cn", description: "Working with SQL and MySQL for structured data." },
 { title: "AI & Machine Learning", icon: creator, kind: "ai", description: "Exploring Python and machine learning concepts." },
];
const technologies: TTechnology[] = [
 { name: "C", icon: javascript }, { name: "C++", icon: javascript }, { name: "Java", icon: javascript },
 { name: "JavaScript", icon: javascript }, { name: "HTML", icon: mobile }, { name: "CSS", icon: tailwind },
 { name: "SQL / MySQL", icon: postgresql }, { name: "Python", icon: python }, { name: "Git", icon: git },
];
const experiences: TExperience[] = [{
 title: "Full Stack Web Development Intern", companyName: "Anjana Infotech", icon: web, iconBg: "#FFFFFF", date: "18 June 2026 – 10 July 2026",
 points: ["Gained practical knowledge of frontend and backend development.", "Learned web application development concepts.", "Improved technical and problem-solving skills.", "Gained exposure to real-time development practices."]
}];
const projects: TProject[] = [{
 name: "Multiple Disease Prediction System", kind: "ai",
 description: "Explored machine learning techniques for disease prediction and worked with data processing and prediction concepts.",
 tags: [{ name: "python", color: "blue-text-gradient" }, { name: "machine-learning", color: "green-text-gradient" }],
 image: backend, sourceCodeLink: "https://github.com/SuryaS1702", liveLink: ""
}];

const testimonials: TTestimonial[] = [];

export { services, technologies, experiences, testimonials, projects };
