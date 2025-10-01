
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
  mysql,
  express,
  aws,
  mui,
  
  gsap,
  framer,
  figma,
  git,
  html,
  docker,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  redux,
  tailwind,
  pgsql,
  azure,
  burpsuite,
  jupyter,
  nmap,
  numpy,
  vmware,

} from '../assets'


// Import Tekisky separately
import solutory from "../assets/company/solutory.png";
import byteschema from "../assets/company/byteschema-rounded-logo.png";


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
    title: "Contact",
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
    title: "AI/ML Engineer",
    icon: backend,
  },
  {
    title: "Cybersecurity Engineer",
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
    name: "Express Js",
    icon: express,
  },
  {
    name: "AWS",
    icon: aws,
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
    name: "numpy",
    icon: numpy,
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
    title: "Software Developer",
    company_name: "ByteSchema",
    icon: byteschema,
    iconBg: "#383E56",
    date: "August 2025 - Present",
    points: [
      "Lead development of MERN stack applications, focusing on high scalability and robust security.",
      "Partnering with teams across functions to deliver solutions that integrate cloud and AI technologies.",
      "Managing deployments and upkeep through practical use of DevOps tools and workflows.",
    ],
  },

  {
    title: "Full-Stack Developer Intern",
    company_name: "Solutory Tech Solutions",
    icon: solutory,
    iconBg: "#383E56",
    date: "March 2025 - June 2025",
    points: [
      "Built responsive web applications using React.js and Node.js.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Collaborated with the team to troubleshoot issues and deliver reliable releases.",
    ],
  },
];


const projects = [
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
