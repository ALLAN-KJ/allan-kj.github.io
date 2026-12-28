export interface ProjectData {
  title: string;
  category: string;
  description: string;
  github?: string;
  link: string | null;
  isCurrent?: boolean;
  buttonText: string;
}

export const FEATURED_PROJECTS: ProjectData[] = [
  {
    title: "Personal Portfolio Website",
    category: "Interactive Portfolio",
    description:
      "Personal portfolio with smooth momentum scrolling, dynamic typography, and an interactive command terminal emulator.",
    github: "https://github.com/ALLAN-KJ/allan-kj.github.io",
    link: null,
    isCurrent: true,
    buttonText: "Currently Viewing",
  },
  {
    title: "Smart India Hackathon 2026",
    category: "IPsec Sentinel • PS 26160",
    description:
      "AI-powered IPsec VPN analyzer with XGBoost risk classification and Merkle tree audit trails.",
    github: "https://github.com/ALLAN-KJ/SIH-2026",
    link: "https://sih-2026-frontend-eight.vercel.app",
    buttonText: "View Live",
  },
  {
    title: "Student LMS Platform",
    category: "Full-Stack Web App",
    description:
      "Full-stack LMS built with REST API integration during the 3-week Qaroo internship, deployed live for students on Render.",
    github: "https://github.com/ALLAN-KJ/Quaro-internship",
    link: "https://student-lms-vds8.onrender.com/",
    buttonText: "View Live",
  },
  {
    title: "ProofAnalyst",
    category: "Hacknex Hackathon • AI / Data",
    description:
      "AI CSV data scanner and analysis sandbox using Gemini 2.0 Flash, FastAPI, and pandas to flag data issues and verify answers.",
    github: "https://github.com/ALLAN-KJ/HACKNEX",
    link: "https://github.com/ALLAN-KJ/HACKNEX",
    buttonText: "View Code",
  },
  {
    title: "Cognitive Echo Sentinel",
    category: "Aurelion Hackathon • AI / Health",
    description:
      "24-hour proof-of-concept voice analyzer using HTML/CSS/JS, Python, and ElevenLabs API to screen for early Alzheimer's and Parkinson's speech markers.",
    link: null,
    buttonText: "Prototype",
  },
  {
    title: "GHOST",
    category: "AI Voice Assistant",
    description:
      "Python and NLP voice assistant using SpeechRecognition to automate WhatsApp messaging and browser navigation.",
    github: "https://github.com/ALLAN-KJ/GHOST2",
    link: null,
    buttonText: "In Progress",
  },
  {
    title: "Education-Themed 3D Website",
    category: "Interactive 3D Web (In Progress)",
    description:
      "Interactive 3D educational web project featuring custom book geometry and animated page flipping.",
    github: "https://github.com/ALLAN-KJ/BOOK",
    link: null,
    buttonText: "In Progress",
  },
];
