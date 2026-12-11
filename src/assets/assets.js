import {
  FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer, FaMobileAlt,
  FaTools, FaNodeJs, FaStripe, FaVuejs, FaFire,
  FaDatabase, FaCloud, FaRobot, FaWordpress, FaUsers, FaGraduationCap, FaSearch
} from 'react-icons/fa';

import firstProfileImg from '../assets/amrin.jpg';
import profileImg from '../assets/amrin3.jpg';
import profileImg1 from '../assets/profile.jpg'
import projectImg1 from '../assets/school.png';
import projectImg2 from '../assets/ecom.png';
import projectImg3 from '../assets/petcare.png';
import projectImg4 from '../assets/employee.png';
import projectImg5 from '../assets/weather.png';
import projectImg6 from '../assets/job.png';




export const assets = {
  profileImg,
  firstProfileImg,
  profileImg1,
  projectImg1,
  projectImg2,
  projectImg3,
  projectImg4,
  projectImg5
};



export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    },
{
  icon: FaUsers,
  title: 'Team Player',
  description: 'I enjoy collaborating with others, sharing ideas, and contributing to projects in a positive and productive environment.'
},
{
  icon: FaGraduationCap,
  title: 'Fast Learner',
  description: 'I quickly adapt to new technologies and enjoy exploring modern tools and frameworks to enhance my skills.'
},
{
  icon: FaSearch,
  title: 'Detail Oriented',
  description: 'I pay close attention to design consistency, code quality, and user experience to deliver polished web applications.'
}
  ];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: ['HTML5', 'Tailwind CSS', 'React', 'JavaScript']
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Creating robust server-side applications and RESTful APIs.',
    tags: ['Node.js', 'Express']
  },
  {
    title: 'Database Management',
    icon: FaDatabase,
    description: 'Designing and optimizing databases for performance and scalability.',
    tags: ['MongoDB',  'MySQL', 'Firebase']
  },

  {
    title: 'Cloud & DevOps',
    icon: FaCloud,
    description: 'Deploying and managing applications in cloud environments.',
    tags: ['AWS', 'Docker', 'Kubernetes', 'CI/CD']
  },
  {
  title: 'WordPress & Customization',
  icon: FaWordpress,
  description: 'Creating and customizing WordPress websites with Elementor, custom coding, and SEO optimization.',
  tags: [
    'WordPress',
    'Elementor',
    'Custom CSS',
    'JavaScript',
    'HTML5',
    'SEO'
  ]
},
  {
    title: 'Tools & Technologies',
    icon: FaTools,
    description: 'Essential tools and technologies I use in my development workflow.',
    tags: ['Git & GitHub', 'vercel', 'Render', 'Figma', 'VS Code']
  }
];



export const projects = [

  {
  title: "Job Portal Platform",
  description:
    "A full-stack job portal connecting Admin, Company and job seekers with job listings, applications, authentication, and user management.",
  image: projectImg6,
  tech: ["React", "Node.js", "Express.js", "MySQL"],
  icons: [FaReact, FaNodeJs, FaDatabase],
  demo: "https://drive.google.com/file/d/1Kn-AoWol9MNE-LjJHgEU-wZdhgWlA2PC/view?usp=drive_link",
  code: "https://github.com/Amrin-Sumaiya/RootCompnay.git",
},
  {
    title: "School Management System \n(MERN Stack)",
description: `1. CRUD function in students, teachers...
2. Develop secure user authentication...
3. Create dashboards...`,

    image: projectImg1,
    tech: ["React", "Node.js", "MongoDB", "API-Express"],
    icons: [FaReact, FaNodeJs, FaDatabase , FaStripe],
    demo: "https://youtu.be/WXUPk0HsYgk?si=Vmli21KQjC_stAOb",
    code: "https://github.com/Amrin-Sumaiya/School_Management_System.git",
  },
  {
    title: "E-commerce Platform",
    description: "An online store with product listings, shopping cart, and secure checkout.",
    image: projectImg2,
    tech: ["HTML5", "React", "Tailwind CSS", "JavaScript"],
    icons: [FaVuejs, FaFire, FaCloud , FaDatabase],
    demo: "https://youtu.be/tzcZQiBgc8E?si=5CVh0zBALEf4-pY1",
    code: "https://github.com/Amrin-Sumaiya/ZapStore_Project.git",
  },
  {
    title: "PetCare Adoption and Rescue",
    description: "A mobile app for pet adoption, rescue services, and google maps.",
    image: projectImg3,
    tech: ["HTML5", "React", "Tailwind CSS", "JavaScript"],
    icons: [FaReact, FaDatabase],
    demo: "https://youtu.be/NAtafyq1XwU?si=r8U5lRdyFwpWV8DN",
    code: "https://github.com/Amrin-Sumaiya/PetCare-Local-Pet-Adoption-Rescue-Map.git",
  },
  {
    title: "Employee Management System",
    description: "A personal portfolio to showcase projects, skills, and blogs with dark/light mode support.",
    image: projectImg4,
    tech: ["HTML5", "React", "Tailwind CSS", "JavaScript"],
    icons: [FaReact, FaCloud],
    demo: "#",
    code: "https://github.com/Amrin-Sumaiya/Employee-Data-Management_system.git",
  },
  {
    title: "Weather App",
    description: "A real-time chat application with group messaging, emojis, and file sharing.",
    image: projectImg5,
    tech: ["HTML5",  "Tailwind CSS", "JavaScript"],
    icons: [FaReact, FaNodeJs, FaDatabase ],
    demo: "https://youtube.com/shorts/ZUUMIznuoJo?feature=share",
    code: "https://github.com/Amrin-Sumaiya/Weather_Web.git",
  }

];


export const workData = [
  {
    role: "Mern Stack Developer (Intern)",
    company: "Suffix IT Ltd.",
    duration: "2024, october - 2025, November",
    description:
      "Leading frontend development for enterprise clients, implementing modern frameworks, and mentoring junior developers.",
    
  }, 
{
  role: "Full Stack Developer",
  company: "IGL Web Ltd.",
  duration: "2026, January - April",
  description:
    "Developed and maintained full-stack company SaaS projects using React, Next.js, TypeScript, Node.js, Express.js, MySQL, and Postman. Designed responsive user interfaces, implemented REST APIs, and optimized application performance."
},
{
  role: "Web Developer",
  company: "Dokmi Software Company",
  duration: "2026, June - October",
  description:
    "Developing and maintaining , Creating responsive, user-friendly websites, customizing themes and layouts, implementing SEO best practices, and collaborating with the team to deliver high-quality digital solutions for clients."
},
{
  role: "Full Stack Developer",
  company: "OSES IT.",
  duration: "2026, November - Present",
  description:
    "Developed and maintained full-stack company SaaS,CRM,ERP,HRM projects using React, Next.js, TypeScript, Node.js, Express.js, SQLlite. Designed responsive user interfaces, implemented REST APIs, and optimized application performance."
},

];


