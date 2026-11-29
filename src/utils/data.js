import {
  Code2,
  GraduationCap,
  Heart,
  Coffee,
  BookOpen,
  Server,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { FiGithub, FiLinkedin } from "react-icons/fi";

import PROJECT1 from "../assets/images/SEA.webp";
import PROJECT2 from "../assets/images/SOE.webp";
import Nexora from "../assets/images/nexora.PNG";
import Car from "../assets/images/Car.PNG";


export const SKILLS_CATEGORY = [
  {
    title: "Frontend",
    icon: Code2,
    description: "Frontend development with React.js and modern JavaScript",
    skills: [
      { name: "React.js" },
      { name: "JavaScript (ES6+)" },
      { name: "React Router" },
      { name: "Redux Toolkit" },
      { name: "Vite" },
      { name: "Framer Motion" },
      { name: "Tailwind CSS" },
      { name: "Bootstrap" },
      { name: "Material UI" },
      { name: "CSS3" },
      { name: "HTML5" },
    ],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    description: "Backend development using Node.js, Express.js, and MongoDB",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "REST APIs" },
    ],
  },
];

export const ADDITIONAL_SKILLS = [
  "MySQL",
  "Git",
  "GitHub",
  "GitHub Actions",
  "GitHub Desktop",
  "Figma (UI/UX)",
];

export const LANGUAGES = ["German (B1)", "English (B2)"];

export const STATS = [
  { number: "8", label: "Projects on GitHub" },
  { number: "3+", label: "Years Experience" },
  { number: "20+", label: "Technologies" },
];

export const PROJECTS = [
  {
    id: 4,
    title: "NEXORA",
    description:
      "A modern, responsive landing page for a digital systems and software brand, featuring an animated particle background, a sleek dark interface, and interactive solutions sections built to showcase innovative digital technologies.",
    image: Nexora,
    tags: [
      "React",
      "Vite",
      "Tailwind CSS",
      "OGL",
      "tsparticles",
      "Lucide React",
    ],
    liveUrl: "https://ibrahemmohammad09.github.io/NEXORA/",
    repositoryUrl: "https://github.com/IbrahemMohammad09/NEXORA",
    status: "In Development",
    category: "Front End",
  },
  {
    id: 3,
    title: "SEA DETAILING",
    description:
      "A responsive service website for car and furniture cleaning, featuring service showcases, an image-rich portfolio, customer reviews, and an interactive booking flow with dedicated confirmation pages.",
    image: PROJECT1,
    tags: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Swiper",
      "Redux Toolkit",
      "Firebase",
    ],
    liveUrl: "https://ibrahemmohammad09.github.io/SEA_Detailing",
    repositoryUrl: "https://github.com/IbrahemMohammad09/SEA_Detailing",
    status: "Completed",
    category: "Front End",
  },
  {
    id: 2,
    title: "Star Of Elegance",
    description:
      "Frontend web application for an interior design studio, featuring service and project pages, customer inquiry and order forms, and an admin dashboard for managing content and orders.",
    image: PROJECT2,
    tags: [
      "React 18",
      "React Router",
      "Tailwind CSS",
      "Redux Toolkit",
      "Axios",
      "Framer Motion",
      "Swiper",
    ],
    liveUrl: "https://ibrahemmohammad09.github.io/star_of_elegance/",
    repositoryUrl: "https://github.com/IbrahemMohammad09/star_of_elegance",
    status: "Completed",
    category: "Front End",
  },
  {
    id: 1,
    title: "Car Rental Demo",
    description:
      "A bilingual Arabic/English car rental web application with vehicle search, custom booking workflows, and a demo dashboard for managing vehicles, brands, and reservations. Uses localStorage for browser-based data persistence.",
    image: Car,
    tags: [
      "React 18",
      "React Router",
      "Vite",
      "Bootstrap",
      "Material UI",
      "Tailwind CSS",
      "i18next",
      "Framer Motion",
    ],
    liveUrl: "https://ibrahemmohammad09.github.io/Car/",
    repositoryUrl: "https://github.com/IbrahemMohammad09/Car",
    status: "Completed",
    category: "Front End",
  },
];


export const JOURNEY_STEPS = [
  {
    id: 4,
    year: "Mar 2025 – Present",
    title: "Web Development Team Lead",
    company: {
      title: "Spark Engineering Company",
      url: "https://sparkcompany.tech/",
    },
    description:
      "Promoted to lead a three-member frontend development team. Coordinate tasks and deadlines, analyze technical requirements, participate in refinement sessions, mentor junior developers, and conduct code reviews and pull request reviews using Scrum and Agile methodologies.",
    icon: Code2,
    color: "bg-[#00FFFF]",
  },
  {
    id: 3,
    year: "Mar 2023 – Feb 2025",
    title: "Junior Frontend Developer",
    company: {
      title: "Spark Engineering Company",
      url: "https://sparkcompany.tech/",
    },
    description:
      "Developed modern and responsive web applications using React.js and JavaScript (ES6+). Worked with React Router, Vite, Tailwind CSS, Framer Motion, and Redux Toolkit, integrating REST APIs and implementing new features.",
    icon: Code2,
    color: "bg-[#00FFFF]",
  },
  {
    id: 1,
    year: "2016 – 2022",
    title: "Higher Education Degree – Bachelor Level",
    company: {
      title: "Tishreen University (now University of Latakia)",
      url: "https://latakia-univ.edu.sy/",
    },
    description:
      "Idjaza (Lizenz) in Informatik-Ingenieurwesen, specializing in Software Engineering and Information Systems. Assessed by ZAB as equivalent to a German higher education degree at Bachelor level. GPA: 3.8.",
    icon: GraduationCap,
    color: "bg-[#00BFFF]",
  },
];

export const COURSES = [
  {
    title: "Advanced React",
    provider: "Meta",
    year: "2024",
    verificationUrl: "https://coursera.org/verify/FVCA3KFGEKEP",
  },
  {
    title: "React Basics",
    provider: "Meta",
    year: "2024",
    verificationUrl: "https://coursera.org/verify/YD38XT9X4KVN",
  },
  {
    title: "Developing Front-End Apps with React",
    provider: "IBM",
    year: "2023",
    verificationUrl: "https://coursera.org/verify/DWAAXMY4C58Y",
  },
  {
    title: "Bootstrap 5 Tutorial",
    provider: "W3Schools",
    year: "2023",
    verificationUrl: "https://coursera.org/verify/7PGUFU5B75HE",
  },
  {
    title: "Introduction to Web Development with HTML, CSS, JavaScript",
    provider: "IBM",
    year: "2023",
    verificationUrl: "https://coursera.org/verify/WX3SH6PLNWPJ",
  },
  {
    title: "Getting Started with Git and GitHub",
    provider: "IBM",
    year: "2023",
    verificationUrl: "https://coursera.org/verify/SLP88HJTEFLB",
  },
  {
    title: "Introduction to Cloud Computing",
    provider: "IBM",
    year: "2023",
    verificationUrl: "https://coursera.org/verify/2PR8S738WLVS",
  },
];

export const PASSIONS = [
  {
    icon: Heart,
    title: "User Experience",
    description:
      "I strive to create interfaces that feel natural, intuitive, and effortless for users, ensuring every interaction is both meaningful and enjoyable.",
  },
  {
    icon: Coffee,
    title: "Problem Solving",
    description:
      "I enjoy breaking down complex challenges into clear, effective solutions by combining analytical thinking with creativity and clean code practices.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "I’m committed to constantly expanding my skills and staying up-to-date with the latest tools, technologies, and best practices to build better digital experiences every day",
  },
];

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    icon: FiGithub,
    url: "https://github.com/IbrahemMohammad09",
    color: "hover:text-gray-400",
    bgColor: "hover:bg-gray-900",
  },
  {
    name: "LinkedIn",
    icon: FiLinkedin,
    url: "https://www.linkedin.com/in/ibrahem-mohamad/",
    color: "hover:text-blue-400",
    bgColor: "hover:bg-blue-500/10",
  },
  // {
  //     name: "Email",
  //     icon: Mail,
  //     url: "Mailto:ibrahem.a.mohamad@gmail.com",
  //     color: "hover:text-green-400",
  //     bgColor: "hover:bg-green-500/10",
  // }
];

export const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Location",
    value: "Baunatal, Germany",
  },
  {
    icon: Mail,
    label: "Email",
    value: "ibrahem.a.mohamad@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+49 177 6906703",
  },
];
