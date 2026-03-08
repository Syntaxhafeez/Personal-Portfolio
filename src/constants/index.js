
import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  project1,
  project2,
  project3,
  siteBuilder,
  scripPortal,
  quantumAi,
  mysql,
  express,
  aws,
  gcp,
  mui,
  
  gsap,
  framer,
  figma,
  git,
  html,
  docker,
  javascript,
  typescript,
  mongodb,
  nodejs,
  nextjs,
  reactjs,
  redis,
  redux,
  tailwind,
  pgsql,
  prisma,
  azure,
  burpsuite,
  jupyter,
  nmap,
  vmware,

} from '../assets'


// Import Tekisky separately
import solutory from "../assets/company/solutory.png";
import byteschema from "../assets/company/byteschema-rounded-logo.png";
import solution from "../assets/company/solution-logo.png";
import naxio from "../assets/company/naxio-logo.png";


export const navLinks = [


  {
    id: "about",
    title: "About",
    
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Hire Me",
  },
];

const services = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "Cloud Engineer",
    icon: mobile,
  },
  {
    title: "Backend Engineer",
    icon: backend,
  },
  {
    title: "DevOps Engineer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Next.js",
    icon: nextjs,
  },
  {
    name: "Express Js",
    icon: express,
  },
  {
    name: "AWS",
    icon: aws,
  },
  {
    name: "Google Cloud",
    icon: gcp,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "MySql",
    icon: mysql,
  },
  {
    name: "PgSql",
    icon: pgsql,
  },
  {
    name: "Prisma ORM",
    icon: prisma,
  },
  {
    name: "Redis",
    icon: redis,
  },

  {
    name: "git",
    icon: git,
  },

  {
    name: "docker",
    icon: docker,
  },




  {
    name: "vmware",
    icon: vmware,
  },
  {
    name: "nmap",
    icon: nmap,
  },
  {
    name: "jupyter",
    icon: jupyter,
  },
  {
    name: "azure",
    icon: azure,
  },
  {
    name: "burpsuite",
    icon: burpsuite,
  },
 

];

const experiences = [
  {
    title: "Software Engineer ll",
    company_name: "ByteSchema Pvt. Ltd.",
    icon: byteschema,
    iconBg: "#383E56",
    date: "Feb 2025 - Present",
    locationAndType: "Pune, India - On-site",
    points: [
      "Led technical strategy for web, mobile, and software projects across 8+ engineers — architecting 3 production-grade SaaS platforms, establishing engineering standards (CI/CD, code reviews), and serving as the primary client-facing technical liaison.",
    ],
  },

  {
    title: "Software Engineer",
    company_name: "ByteSchema Pvt. Ltd.",
    icon: byteschema,
    iconBg: "#383E56",
    date: "Jun 2024 - Feb 2025",
    locationAndType: "Pune, India - Remote",
    points: [
      "Built and maintained RESTful APIs and microservices (Node.js, Express.js) serving 10,000+ MAUs at 99.9% uptime, with optimized PostgreSQL data models cutting latency by 45%, and secure integrations including payment gateways, JWT, and OAuth 2.0.",
    ],
  },

  // Solutin community
  {
    title: "Full Stack Engineer",
    company_name: "Solution Community",
    icon: solution,
    iconBg: "#383E56",
    date: "May 2024 - Present",
    locationAndType: "Florida, USA - Remote",
    points: [
      "Built a funding collection platform with real-time Chart.js dashboards connected to live APIs, while owning end-to-end feature development and bug fixes across the company website in a fast-paced async environment.",
    ],
  },

  {
    title: "Full Stack Developer",
    company_name: "Solutory Tech Solutions",
    icon: solutory,
    iconBg: "#383E56",
    date: "Nov 2023 - Apr 2024",
    locationAndType: "Bangalore, India - Remote",
    points: [
      "Delivered features across 2 parallel MERN-stack products, improving frontend performance by 35% and cutting API response times from 800ms to 200ms via indexing strategies.",
    ],
  },

  {
    title: "Full Stack Developer",
    company_name: "Naxio Global",
    icon: naxio,
    iconBg: "#383E56",
    date: "Jul 2022 - Oct 2023",
    locationAndType: "KA, India - Hybrid",
    points: [
      "Built and shipped full-stack web applications (React.js, Node.js, MongoDB) across multiple domains, delivering well-documented REST APIs and consistently meeting sprint commitments alongside QA and design teams.",
    ],
  },
];


const projects = [

  {
    name: "AI Website Builder",
    description:
      "SiteBuilder is an AI-powered website builder that generates responsive page sections from prompts, with a live preview workflow and reusable components for rapid website launches.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "nextjs",
        color: "white-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "openai",
        color: "green-text-gradient",
      },
    ],
    image: siteBuilder,
    source_code_link: "https://github.com/Syntaxhafeez/site-builder",
  },

  {
    name: "Scrip Portal",
    description:
      "Scrip Portal is a duty credit scrip management platform for tracking applications, approvals, and transfers, with secure role-based access and streamlined document handling.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "express",
        color: "white-text-gradient",
      },
      {
        name: "node",
        color: "pink-text-gradient",
      },
      {
        name: "postgresql",
        color: "green-text-gradient",
      },
    ],
    image: scripPortal,
    source_code_link: "https://github.com/Syntaxhafeez/duty-credit-scrip-trading",
  },

  {
    name: "Quntum AI",
    description:
      "Quntum AI is an AI assistant platform with conversational workflows, context-aware responses, and modular integrations designed for productivity and knowledge tasks.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "white-text-gradient",
      },
      {
        name: "prisma",
        color: "pink-text-gradient",
      },
      {
        name: "postgresql",
        color: "green-text-gradient",
      },
    ],
    image: quantumAi,
    source_code_link: "https://github.com/Syntaxhafeez/Quantum-AI",
  },

  {
    name: "MERN Auth System",
    description:
      "MERN Authentication System project built to showcase my skills in full-stack development. Users can create an account, verify their email via OTP, log in, and reset their password if forgotten.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "white-text-gradient",
      },
      {
        name: "node",
        color: "pink-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
 
    ],
    image: project1,
    source_code_link: "https://github.com/Syntaxhafeez/MERN-Authentication-System",
  },
  {
    name: "Background Remover",
    description:
      "A background remover web app designed to make it easy to remove the background from any image with just a few clicks. Upload an image and get the background removed, Download the processed image.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "express",
        color: "white-text-gradient",
      },
      {
        name: "node",
        color: "pink-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
    ],
    image: project2,
    source_code_link: "https://github.com/Syntaxhafeez/Bg-Remover",
  },
  {
    name: "Foodify - Food Delivery",
    description:
      "Foodify is a user-friendly food delivery Web-App with a seamless ordering experience. It features a robust backend, intuitive admin panel, and real-time order tracking. Users can browse, add to cart, and place orders.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "express",
        color: "white-text-gradient",
      },
      {
        name: "node",
        color: "pink-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
    ],
    image: project3,
    source_code_link: "https://github.com/Syntaxhafeez/foodify",
  },
];

export { services, technologies, experiences, projects };
