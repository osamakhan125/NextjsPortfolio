// ────────────────────────────────────────────────────────────────
// This file holds every piece of TEXT on the site.
// Want to change your name, bio, or add a project? Edit ONLY this file.
// You never need to touch component code just to update content.
// ────────────────────────────────────────────────────────────────

export const profile = {
  name: "OSAMA KHAN",
  role: "FULL-STACK DEVELOPER",
  tagline: "Full-stack developer.I build the frontend you see and the backend that makes it actually work.",
  location: "Islamabad, Pakistan",
  email: "osamakhanyousafzai25@gmail.com",
  github: "https://github.com/osamakhan125",
  linkedin: "https://www.linkedin.com/in/osama-khan-633189287/",
  image:"/profile.jpg",
  resumeUrl:"/resume.pdf",
  
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const about = {
  heading: "About Me",
  paragraphs: [
    "Passionate full-stack developer specializing in the modern JavaScript ecosystem.Leverages React and Next.js to deliver fast, SEO-friendly, and accessible front-end experiences.Architects reliable database schemas and server-side logic using MongoDB, Node.js, and Express.Combines strong fundamental web technologies (HTML/CSS/JS) with modern frameworks.Dedicated to translating complex business requirements into seamless digital products.Eager to collaborate with engineering teams to build modern, scalable web solutions.",
    "Passionate about solving real-world problems through intuitive design and robust architecture.Driven to continuously learn, innovate, and contribute to high-impact development projects.",
  ],
  skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Git","Github","Nodejs","Expressjs","MongoDB"],
};

export type Project = {
  id: string;
  title: string;
  description: string;
  stack: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    id: "Project-one",
    title: "Movie-App",
    description: "Designed for film enthusiasts, this project offers an interactive interface for movie tracking.Users can easily explore a curated list of films and discover detailed media content.The platform allows seamless addition of new titles directly into a custom watchlist.It simplifies content organization with fast, responsive search and selection features.Focusing on intuitive design.It showcases key skills in web application development, dynamic rendering, and UI design.",
    stack: ["Next.js", "Tailwind CSS","react","JavaScript"],
    link: "https://github.com/osamakhan125/Project",
  },
  {
    id: "Project-two",
    title: "Figma Design",
    description: "Crafted with a user-centered design approach, this Figma concept solves key user pain points.The design balances sleek aesthetic appeal with functional, streamlined user journeys.Key interactive elements and responsive layouts were built to adapt across mobile and desktop.Detailed design specs, reusable components, and clear interaction states facilitate developer alignment.",
    stack: ["React", "TypeScript","Next.js", "Tailwind CSS","JavaScript"],
    link: "https://github.com/osamakhan125/Pigma-Design-Project",
  },
  {
    id: "Project-three",
    title: "RESTAPIBACKEND",
    description: "Developed a secure REST API backend designed to handle core application logic and data workflows.Implements authentication, authorization, and structured error handling for safe data transmission.Provides clear, well-documented API endpoints to ensure efficient client-side communication.Demonstrates strong expertise in backend development, database integration, and system design.",
    stack: ["Next.js", "Framer Motion","Tailwind CSS","JavaScript","React"],
    link:"https://github.com/osamakhan125/RESTAPIBACKEND",
  },
  {
     id: "Project-Four",
    title: "Axios-API",
    description: "Developed a robust Axios API integration project for efficient client-server communication.Implemented RESTful API requests with clean handling of GET, POST, PUT, and DELETE operations.Focused on asynchronous data fetching, error handling, and reliable API response management.Designed the project with clean, reusable code to deliver a scalable and maintainable solution.",
    stack: ["Next.js", "Framer Motion","Tailwind CSS","JavaScript","React","RESTAPI"],
    link:"https://github.com/osamakhan125/Axios-API",
  },
];

export const faqs = [
  {
    question: "What technologies do you work with?",
    answer: "Mainly React and Next.js on the frontend, styled with Tailwind CSS, and I'm comfortable with TypeScript.",
  },
  {
    question: "Are you available for freelance work?",
    answer: "Yes — reach out through the contact page and I'll get back to you within a couple of days.",
  },
  {
    question: "Where can I see more of your work?",
    answer: "Check the Projects page, or visit my GitHub for the full list of repositories.",
  },
];
