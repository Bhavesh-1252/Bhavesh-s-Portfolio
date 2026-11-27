import { Link } from "react-router-dom";

export const developerInfo = {
  name: "Bhavesh Suthar",
  title: "Full-Stack Web Developer",
  tagline: "Building scalable web applications with modern technologies",
  bio: <><span className="font-semibold">Bhavesh suthar</span>, a passionate <Link className="font-semibold" to={"https://www.geeksforgeeks.org/blogs/what-is-full-stack-development/"}>Full Stack Web Developer</Link> focused on building responsive, user-friendly, and scalable web applications. I enjoy transforming ideas into functional web experiences using modern frontend technologies.</>,
  email: "sutharbhavesh1252@gmail.com",
  location: "Dadar, Mumbai, India",
  phone: "+91 9829617755",
  availability: "Available for freelance projects",
  social: {
    github: "https://github.com/Bhavesh-1252",
    linkedin: "https://linkedin.com/in/suthar-bhaveshhh",
    twitter: "https://x.com/suthar_bhavesh9",
    linktree: "https://linktr.ee/bhaveshsuthar9"
  }
};

export const skills = [
  { name: "C++", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "TypeScript", category: "Languages" },

  { name: "Next.js", category: "Frontend" },
  { name: "React.js", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Bootstrap", category: "Frontend" },

  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "REST APIs", category: "Backend" },
  { name: "MongoDB", category: "Backend" },

  { name: "Git", category: "Tools & Platforms" },
  { name: "GitHub", category: "Tools & Platforms" },
  { name: "Postman", category: "Tools & Platforms" },
  { name: "VS Code", category: "Tools & Platforms" },
  { name: "Antigravity", category: "Tools & Platforms" },
  { name: "Vercel", category: "Tools & Platforms" },
];

export const projects = [
  {
    id: 1,
    title: "LumeStay",
    description: "A full-stack property listing platform allowing users to explore listings and manage property listings.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    image: "/lumestay.webp",
    imageAlt: "LumeStay",
    liveUrl: "https://lumestay.vercel.app/",
    githubUrl: "https://github.com/Bhavesh-1252/LumeStay",
  },
  {
    id: 2,
    title: "Muvieex",
    description: "A movie discovery platform to explore trending, popular and top-rated movies, browse genres, and discover movies.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    image: "/muvieex.webp",
    imageAlt: "Muvieex",
    liveUrl: "https://muvieex.vercel.app/",
    githubUrl: "https://github.com/Bhavesh-1252/Muvieex",
  },
  {
    id: 3,
    title: "Spotify Clone",
    description: "A personal spotify for you - A web application that mimics the Spotify music streaming service.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/spotify-clone.webp",
    imageAlt: "Spotify Clone",
    liveUrl: "https://yourspotify.vercel.app/",
    githubUrl: "https://github.com/Bhavesh-1252/Spotify-Clone",
  },
  {
    id: 4,
    title: "Keep Track",
    description: "Track expenses, categorize transactions and gain insights into your spending.",
    technologies: ["HTML", "TailwindCSS", "React.js", "Vite"],
    image: "/keep-track.webp",
    imageAlt: "Keep Track",
    liveUrl: "https://keeptrackexpense.vercel.app/",
    githubUrl: "https://github.com/Bhavesh-1252/Expense-Tracker",
  },
  {
    id: 5,
    title: "Skywatch Weather",
    description: "Weather app, search and display current weather conditions for any city.",
    technologies: ["HTML", "TailwindCSS", "React.js", "Vite"],
    image: "/skywatch-weather.webp",
    imageAlt: "Skywatch Weather",
    liveUrl: "https://skywatchweather.vercel.app/",
    githubUrl: "https://github.com/Bhavesh-1252/Weather-app",
  },
  {
    id: 6,
    title: "PassOP",
    description: "A password manager web application to securely store, manage and access passwords.",
    technologies: ["HTML", "TailwindCSS", "JavaScript", "React.js"],
    image: "/password-manager.webp",
    imageAlt: "PassOP",
    liveUrl: "https://passtakecare.vercel.app/",
    githubUrl: "https://github.com/Bhavesh-1252/Pass-Manager",
  },
];
