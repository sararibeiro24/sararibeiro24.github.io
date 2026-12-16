
export const EXPERIENCE = [
  {
    role: "Teaching Assistant",
    org: "Faculty of Engineering, University of Porto",
    when: "Sept 2026 — Present",
    points: [
      "Supervised first-year engineering teams across orientation and semester-long project milestones, providing ongoing guidance during classes and project reviews.",
      "Supported students' academic onboarding while cultivating essential engineering practices in team collaboration, communication, and time management.",
    ],
  },
  {
    role: "Undergraduate Research Fellow (BII)",
    org: "INEGI",
    when: "Oct 2025 — Jun 2026",
    points: [
       "Developed Power BI reports, with a finance report as the main project: data preparation and understanding of Excel data stored in a database, and row-level security (RLS)."
    ],
  },
  {
    role: "XR Software Intern",
    org: "INESC TEC",
    when: "Summer 2025",
    points: [
      "Extended an industrial XR training platform using Unity (C#), implementing CAD model import and conversion through Python scripts, integrated PDF document reading and interface enhancements. Independently planned, implemented and tested assigned features."
    ],
  },
  {
    role: "Store Assistant",
    org: "Pans & Company",
    when: "Jun 2024 — Jul 2025",
    points: [
      "Customer service and food preparation under quality and safety standards, alongside full-time studies."
    ],
  }
];

export const SKILLS = [
  { label: "Programming Languages", items: ["C", "C++", "Java", "C#", "JavaScript", "Python", "PHP", "SQL"] },
  { label: "Web Development", items: ["HTML", "CSS", "React", "Node.js", "Laravel"] },
  { label: "Databases", items: ["PostgreSQL", "SQLite"] },
  { label: "Tools & Systems", items: ["Git", "Linux", "Bash", "Docker", "Wireshark", "VirtualBox", "Vite"] },
  { label: "Other Technologies", items: ["Unity (XR)", "Flutter", "Power BI", "Figma", "Ollama"] },
];

export const LANGUAGES = [
  { name: "Portuguese", level: "Native", percent: 100 },
  { name: "English", level: "C1", percent: 90 },
];

export const VOLUNTEER = [
  { org: "FEUP Buddies", role: "Academic Mentor", when: "Sep 2024 — Jun 2026", text: "Helping incoming Erasmus students adapt to university life and integrate into the FEUP community." },
  { org: "Community Outreach", role: "Volunteer", text: "\"Banco Alimentar\", beach cleanups, homeless support." },
];

export const GITHUB_USERNAME = "sararibeiro24";

export const AI_ASSISTANT_URL = "https://sara-ai-assistant.saramribeiro24.workers.dev";

export const SOCIALS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/sara-ribeiro22/", image: "linkedin" },
  { name: "GitHub", href: `https://github.com/${GITHUB_USERNAME}`, image: "github" },
  { name: "Email", href: "mailto:saramribeiro24@gmail.com", image: "email" },  
];

export const EDUCATION = [
  {
    name: "Bachelor in Informatics and Computing Engineering",
    where: "Faculty of Engineering, University of Porto",
    when: "Sept 2023 — Jun 2026",
    text: "Completed in the standard 3 years, focused on the foundations of software development and computing systems."
  },
  {
    name: "Master in Informatics and Computing Engineering",
    where: "Faculty of Engineering, University of Porto",
    when: "Sept 2026 — Present",
    text: "Interests in computer networks, systems and low-level programming, and immersive technologies."
  }

];

export const PROJECTS = [
  {
    role: "Personal Portfolio",
    org: "React & Cloudflare Workers",
    description: "Bilingual portfolio built with React and Tailwind CSS, featuring a custom AI assistant powered by a Cloudflare Worker and the Gemini API.",
    points: [
      "Designed and built a minimalist, responsive bilingual interface (EN/PT) using React, Vite and Tailwind CSS.",
      "Built an AI assistant with a Cloudflare Worker as a proxy to the Gemini API, keeping the API key out of the frontend.",
      "Implemented per-browser and per-IP rate limiting with Durable Objects, balancing abuse protection with visitors on shared networks.",
      "Automated daily GitHub contribution stats updates and deployment to GitHub Pages with GitHub Actions.",
    ],
  },
  {
    role: "Serial Link Layer Protocol ",
    org: "C",
    description: "Reliable data link layer protocol implemented in C over a serial interface (RS-232), supporting frame framing, byte stuffing, and Stop-and-Wait ARQ error control for file transfers.",
    points: [
      "Designed and implemented a reliable Data Link Layer protocol over RS-232 serial communication in C to transmit data between two systems.",
      "Engineered frame synchronization, byte stuffing/destuffing for data transparency, and error detection using BCC checksums.",
      "Implemented flow control and error recovery mechanisms via Stop-and-Wait ARQ with timeout handling, acknowledgments (RR), and rejections (REJ).",
      "Built an application layer on top to reliably transfer files of arbitrary size, evaluating throughput and transmission efficiency under simulated noisy channel conditions.",
    ],
    info: "https://github.com/sararibeiro24/Y3S1-COMPUTER_NETWORKS",
  },
  {
    role: "Distributed Chat Application ",
    org: "Java",
    description: "Scalable, multithreaded distributed chatroom built in Java using socket programming, supporting concurrent rooms, user presence, synchronized messaging, and an AI room using Ollama.",
    points: [
      "Developed a fault-tolerant, multithreaded distributed chatroom system in Java utilizing TCP/UDP sockets for real-time client-server communication.",
      "Engineered concurrency controls and thread-safe data structures to manage concurrent user sessions and eliminate race conditions.",
      "Implemented core messaging features: multi-channel rooms, private and broadcast messaging, user registration, active presence tracking, and an AI room using Ollama to answer user questions.",
      "Designed distributed state coordination to ensure message consistency and graceful recovery during client disconnections or network faults.",
    ],
    info: "https://github.com/sararibeiro24/Y3S2-PARALLEL_DISTRIBUTED_COMPUTING/tree/main/assign2",
  },
  {
    role: "Compilers ",
    org: "Java & JVM Bytecode",
    description: "Full compiler for the Java-- language written with JavaCC, featuring AST construction, semantic type checking, and optimized JVM bytecode generation via Jasmin.",
    points: [
      "Constructed a complete compiler front-end using JavaCC for lexical and syntactic analysis, parsing Java-- code into an Abstract Syntax Tree (AST) with error recovery.",
      "Engineered semantic analysis routines: symbol table creation, type checking, method resolution, and variable initialization verification.",
      "Implemented JVM bytecode generation using the Jasmin assembler format, handling control flow, expressions, arrays, and method invocations.",
      "Applied compiler optimizations including register allocation via variable liveness analysis and graph coloring, as well as dead code elimination.",
    ],
    info: "https://github.com/sararibeiro24/Y3S2-COMPILERS",
  },
  {
    role: "GameVerse ",
    org: "Full-Stack",
    description: "Full-stack, database-driven web platform for video game exploration and community discussions, built with PostgreSQL, backend APIs, and responsive design.",
    points: [
      "Architected and implemented a relational database in PostgreSQL featuring normalized schemas (3NF), indexes, transactions, triggers, and stored procedures.",
      "Developed full-stack features including user authentication, personalized game libraries, reviews, ratings, and threaded discussion boards.",
      "Integrated role-based access control (RBAC) supporting distinct permissions for users, moderators, and administrators.",
      "Hardened the application against common security vulnerabilities: SQL injection, Cross-Site Scripting (XSS), and Cross-Site Request Forgery (CSRF).",
    ],
    info: "https://github.com/sararibeiro24/Y3S1-DATABASE_WEB_APPLICATIONS_LABORATORY",
  },
];

export const ACTIVITIES = [
  {
    org: "BEST Porto",
    role: "Topic Intern - EBEC’27",
    when: "Nov 2026 — Present",
    description: "Supporting the preparation, topic definition and running of Case Study, Innovative Design and Hackathon.",
    points: [
      "Participate in brainstorming sessions and testing meetings to define competition topics.",
      "Support the selection and definition of the Case Study, Innovative Design and Hackathon challenges.",
      "Work with the Topic Responsibles on the briefs and assist with their presentations to participants.",
      "Support organisers and participants during the event.",
    ],
  },
  {
    org: "BEST Porto",
    role: "IT Responsible - SciTeCh 26 ",
    when: "Aug 2026 — Oct 2026",
    description: "Responsible for IT development and maintenance of SciTeCh.",
    info: "https://scitech.bestporto.org/",
    linkLabel: "View Website",
    points: [
      "Maintain and update the SciTeCh website.",
      "Develop new features for the Competition App.",
      "Assist in preparing IT training sessions.",
      "Support the technical topics during the Hackathon.",
    ],
  },
];