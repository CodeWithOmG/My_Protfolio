export const personalData = {
  name: "Om Gupta",
  role: "B.Tech Computer Science Student",
  specialization: "",

  tagline: "Architecting Intelligent Systems, Safe Navigation & Bias-Audited AI",
  college: "S.R.M. Institute of Science & Technology, Chennai",
  degree: "B.Tech in Computer Science & Engineering (CGPA: 9.02)",
  academicPeriod: "Aug 2024 - Present",
  location: "Giridih, Jharkhand",
  status: "Open for Software & AI Engineering Internships",
  email: "omg720944@gmail.com",
  github: "https://github.com/CodeWithOmG",
  linkedin: "https://linkedin.com/in/omgupta720",
  resumeUrl: "#resume-download",
  defaultSplineUrl: "https://prod.spline.design/CU3L-GIfzlJnjy4a/scene.splinecode",
  bio: "Pre-final year CSE student at SRMIST (CGPA: 9.02) who likes turning ideas into working code. My core focus is software engineering—building strong foundations in C++ and Data Structures & Algorithms while exploring full-stack development and AI/ML."
};

export const statsData = [
  { label: "Academic CGPA", value: "9.02", subtext: "SRMIST Chennai" },
  { label: "Cloud Practitioner, AI Practitioner", value: "AWS Certified" },
  { label: "Problem Solving", value: "100+", subtext: "Competitive Coding" },
  { label: "Hackathons Participated", value: "7+", subtext: "MetaCode IIT Kharagpur, Build with AI '26" },
];

export const bentoItems = [
  {
    id: "academics",
    title: "S.R.M. Institute of Science & Technology",
    subtitle: "Aug 2024 - Present • Chennai, TN",
    description: "Pursuing my B.Tech in Computer Science and Engineering at SRMIST has given me a solid base, while hands-on building is what really teaches me how things work. I enjoy taking a rough idea from scratch, breaking it into smaller pieces, and turning it into something people can actually use. Whether I’m practicing problem-solving in C++ or working on projects, I try to keep learning by doing and focus on steady progress every single day.",
    tags: ["CGPA: 9.02", "Data Structures & Algorithms", "Operating Systems", "DBMS", "Artificial Intelligence"],
    icon: "GraduationCap",
    span: "col-span-12 md:col-span-8"
  },
  {
    id: "hackathons",
    title: "Hackathons & Challenges",
    subtitle: "Competitive Milestones",
    description: "Hands-on problem solving across national and campus events—advancing to Round 2 in MetaCode (IIT Kharagpur), submitting a prototype for Solution Challenge 2026, and competing in Bharat Academix CodeQuest and Quantathon 3.0.",
    type: "specialty",
    tags: ["IIT Kharagpur Round 2", "Solution Challenge '26", "Bharat Academix CodeQuest"],
    icon: "BrainCircuit",
    span: "col-span-12 md:col-span-4"
  },
  {
    id: "code-philosophy",
    title: "Philosophy & Standards",
    subtitle: "Purposeful Code",
    codeSnippet: `const OmGupta = {
  education: "B.Tech CSE @ SRMIST",
  cgpa: 9.02,
  languages: ["C++", "Java", "C", "JavaScript"],
  passion: ["DSA", "Full-Stack Development", "Clean Code"],
  goal: "Turn complex ideas into simple software."
};`,
    type: "code",
    icon: "Code2",
    span: "col-span-12 md:col-span-5"
  },
  {
    id: "stats-bento",
    title: "GitHub & Coding Profiles",
    subtitle: "Hands-on Problem Solving",
    description: "Practicing Data Structures & Algorithms in C++ to sharpen problem solving, pattern recognition, and clean implementation.",
    stats: [
      { number: "GitHub", label: "View Profile", url: "https://github.com/CodeWithOmG" },
      { number: "LeetCode", label: "View Profile", url: "https://leetcode.com/u/omg720/" },
      { number: "CodeChef", label: "View Profile", url: "https://www.codechef.com/users/omgupta_720" },
    ],
    type: "stats",
    icon: "BarChart3",
    span: "col-span-12 md:col-span-7"
  }
];

export const projectsData = [
  {
    id: "fairmind",
    title: "FairMIND",
    tagline: "Demographic Bias Dataset Auditor & Mitigation Simulator",
    category: "Web & AI / Ethics",
    description: "Audits datasets for demographic bias and runs simulations to show how to fix it without hurting model accuracy, featuring side-by-side comparison and code scanning.",
    fullDescription: "Designed an interactive comparison screen showing a side-by-side 'Before vs. After' view of demographic group scores to compare bias-fixing strategies. Developed a code scanner allowing developers to upload ZIP files to scan program logic for sensitive keywords and hardcoded biases. Integrated Gemini AI and modular PDF exporter to generate detailed auditor insights and download professional compliance reports.",
    tech: ["Next.js", "React", "Tailwind CSS", "Gemini API"],
    metrics: ["Zero Accuracy Loss", "Before/After Diff", "Gemini AI Insights"],
    github: "https://github.com/CodeWithOmG/AI_Bias_Detector.git",
    featured: true,
    accentColor: "from-blue-500/20 to-purple-500/20",
    badge: "AI Ethics & Audit"
  },
  {
    id: "safepassage",
    title: "SafePassage",
    tagline: "Intelligent Safety-First Pedestrian Navigation Assistant",
    category: "Mobile & Navigation",
    description: "Guides pedestrians along well-lit, busy pathways while avoiding high-risk shortcuts with dynamic vector maps, real-time safety hubs, and live hazard reporting.",
    fullDescription: "Designed a dynamic map viewport with custom vector overlays (flutter_map) displaying distinct pedestrian routes including Safe Passage detours, Main Street thoroughfares, and High-Risk Alleys. Engineered a proxy-routing backend in Node.js reverse-geocoding coordinates via Nominatim API and querying OpenStreetMap Overpass API in real time for safety hubs. Integrated a bento-style incident reporting system to flag hazards globally.",
    tech: ["Flutter", "Dart", "Node.js", "Express", "OpenStreetMap (OSM) API", "Nominatim API"],
    metrics: ["Overpass API Real-Time", "Vector Map Overlays", "Live Incident Feeds"],
    github: "https://github.com/CodeWithOmG/SafePassage.git",
    accentColor: "from-purple-500/20 to-emerald-500/20",
    badge: "Safety Navigation"
  },
  {
    id: "hospital-management",
    title: "Hospital Management System",
    tagline: "Desktop Hospital Operations, Staff & Appointment Engine",
    category: "Java Desktop Systems",
    description: "Desktop application for hospital operations, patient registration, doctor/nurse management, and preference-based appointment booking.",
    fullDescription: "Developed a Java Swing desktop application featuring animated loading with Timer, secure login, dashboard, add/edit forms via JTable/DefaultTableModel, and confirmation flows. Utilized ArrayList + DefaultTableModel for real-time tables, LocalDateTime timestamps, and JDBC for structured database interactions.",
    tech: ["Java", "Java Swing", "JDBC", "SQL"],
    metrics: ["Animated UI Timer", "Real-Time Tables", "LocalDateTime Logs"],
    github: "https://github.com/CodeWithOmG/HOSPITAL-MANAGEMENT-SYSTEM.git",
    featured: true,
    accentColor: "from-emerald-500/20 to-cyan-500/20",
    badge: "Java Desktop"
  }
];

export const skillsCategories = [
  {
    name: "Languages",
    icon: "Code",
    skills: [
      { name: "C++", icon: "⚡", highlight: "DSA & Competitive Programming" },
      { name: "C", icon: "💻", highlight: "Procedural Programming & Core Fundamentals" },
      { name: "HTML/CSS", icon: "🎨", highlight: "Semantic Markup & Responsive Styling" },
      { name: "Java", icon: "☕", highlight: "OOP, Java Swing GUI & JDBC Database" },
      { name: "JavaScript", icon: "🌐", highlight: "Interactive & Responsive Web UIs" },
      { name: "SQL", icon: "🛢️", highlight: "Relational Queries & Database Management" }
    ]
  },
  {
    name: "Technologies & Frameworks",
    icon: "Layout",
    skills: [
      { name: "React & Next.js", level: 90, icon: "⚛️", highlight: "Modern Web Interfaces & Full-Stack Apps" },
      { name: "Flutter & Dart", level: 88, icon: "📱", highlight: "Cross-Platform Mobile Apps & UI" },
      { name: "Node.js & Express", level: 85, icon: "🚀", highlight: "Backend Services, REST APIs & Middleware" },
      { name: "Java Swing", level: 82, icon: "🖥️", highlight: "Desktop GUIs & Event-Driven Apps" }
    ]
  },
  {
    name: "Tools & Libraries",
    icon: "Terminal",
    skills: [
      { name: "Git & GitHub", level: 90, icon: "🐙", highlight: "Version Control & Collaborative Workflows" },
      { name: "VS Code & IntelliJ IDEA", level: 92, icon: "💻", highlight: "Code Editing, Debugging & Development" },
      { name: "Google Cloud Platform", level: 78, icon: "☁️", highlight: "Cloud Services, APIs & Deployment" },
      { name: "Cisco Packet Tracer", level: 85, icon: "📊", highlight: "Network Simulation & Topology Design" },
    ]
  },
  {
    name: "CS Fundamentals",
    icon: "Brain",
    skills: [
      { name: "Data Structures & Algorithms", level: 90, icon: "🧩", highlight: "C++ STL & Problem Solving" },
      { name: "Artificial Intelligence", level: 88, icon: "🧠", highlight: "ML Fundamentals, NLP & AI Applications" },
      { name: "OOP", level: 88, icon: "🧠", highlight: "Classes, Inheritance, Polymorphism & Design" },
      { name: "Operating Systems", level: 86, icon: "⚙️", highlight: "Processes, Threads, Memory & Scheduling" },
      { name: "Computer Networks", level: 84, icon: "🌐", highlight: "TCP/IP, Routing, Protocols & HTTP" },
      { name: "DBMS", level: 88, icon: "🏛️", highlight: "SQL, Normalization, Indexing & Transactions" }
    ]
  }
];

export const timelineData = [
  {
    year: "Aug 2024 - Present",
    title: "B.Tech in Computer Science — SRMIST Chennai",
    period: "Chennai, Tamil Nadu",
    description: "Pursuing Bachelor of Technology in Computer Science with a 9.02 CGPA. Awarded the prestigious Founder Scholarship for maintaining 9.0+ CGPA across both first and second academic years.",
    highlights: ["CGPA: 9.02", "CSE Core"]
  },
  {
    year: "2021 – 2023",
    title: "Class XII — S.S.K.B High School Dumri",
    period: "Dumri, Jharkhand",
    description: "Completed higher secondary education in Science and Mathematics stream with 75% score.",
    highlights: ["Score: 75%", "PCM"]
  },
  {
    year: "2009 – 2021",
    title: "Class X — Progressive Public School",
    period: "Dumri, Jharkhand",
    description: "Completed secondary education scoring 80.4%, establishing foundational analytical and computational skills.",
    highlights: ["Score: 80.4%"]
  }
];

export const experienceData = [
  {
    id: "icfict-2026",
    title: "ICFICT-2026",
    role: "Research Paper Presenter",
    type: "Conference",
    period: "2026",
    description: 'Presented a research paper titled "Semantic Communication-Based AI Network for Context-Aware 6G Internet-of-Everything Applications" at the International Conference on The Future of Intelligent and Connected Technologies (ICFICT-2026), organized by the Depts. of CSE, ISE, and AI & ML at BGSIT.',
    highlights: ["Research Paper", "Semantic Communication", "6G IoE", "AI Network"],
    certificateUrl: "https://drive.google.com/file/d/1n1Vu_r9MEtoz6TEUQ7k1UCC4VTTmSGhv/view?usp=sharing"
  }
];

export const certificationsData = [
  {
    id: "aws-cloud-practitioner",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    category: "AWS Certification",
    description: "Foundational understanding of AWS Cloud concepts, security, compliance, architecture, billing, and core cloud services.",
    certificateUrl: "" // Paste your AWS Cloud Practitioner certificate link here
  },
  {
    id: "aws-ai-practitioner",
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services (AWS)",
    category: "AWS Certification",
    description: "Foundational knowledge of Artificial Intelligence, Machine Learning, Generative AI concepts, and AWS AI/ML services.",
    certificateUrl: "https://drive.google.com/file/d/1VnSKoydpT_5gPABnzoRWfrhc82tumCU-/view?usp=sharing"
  },
  {
    id: "nptel-course-1",
    title: "Fundamentals of Object Oriented Programming",
    issuer: "NPTEL",
    category: "NPTEL Course",
    description: "Covered core object-oriented concepts including classes, inheritance, polymorphism, and abstraction.",
    certificateUrl: "https://drive.google.com/file/d/14I5B58Nkrgtgnd81ylXORkv-J4qY-e8N/view?usp=sharing"
  },
  {
    id: "nptel-course-2",
    title: "Database Management System",
    issuer: "NPTEL",
    category: "NPTEL Course",
    description: "Covered relational schemas, SQL queries, normalization, indexing, and transaction management.",
    certificateUrl: "https://drive.google.com/file/d/1stBYvhD-OIJJLYCy-oL0frrhQ0z49CW6/view?usp=sharing"
  }
];

export const achievementsData = [
  {
    category: "Academic",
    title: "Scholarship",
    description: "Awarded for maintaining a CGPA of 9.0+ across both the first and second academic years at SRMIST.",
    certificateUrl: "" // Paste your Founder Scholarship certificate link here
  },
  {
    category: "Hackathons",
    title: "Bharat Academix CodeQuest",
    description: "Participated in the Prototype Development round as Team CodeHack, organized by Bharat Academix.",
    certificateUrl: "https://drive.google.com/file/d/1hqEJV9njVndsdKHeNKZqUJyWq57v0j8-/view?usp=sharing" // Paste your CodeQuest certificate link here
  },
  {
    category: "Hackathons",
    title: "MetaCode — COMPOSIT 31st Edition (IIT Kharagpur)",
    description: "Advanced to Round 2 in the prestigious coding challenge conducted by IIT Kharagpur.",
    certificateUrl: "https://drive.google.com/file/d/11fUCnNbLFIHNg0Rx1vemfoz7aC2rfjUr/view?usp=sharing" // Paste your MetaCode certificate link here
  },
  {
    category: "Hackathons",
    title: "Solution Challenge 2026 - Build with AI",
    description: "Participated and submitted a working prototype addressing real-world problem statements.",
    certificateUrl: "https://drive.google.com/file/d/1gMr4nDT0E900uQ9B7enZmSTOyxEbOpf6/view?usp=sharing" // Paste your Solution Challenge certificate link here
  },
  {
    category: "Hackathons",
    title: "Quantathon 3.0 (SRMIST)",
    description: "Participated in the competitive algorithmic and quantitative problem-solving event.",
    certificateUrl: "https://drive.google.com/file/d/1T1urfYvNNj3s_l7IGtZ1EBp2CzDm0n4M/view?usp=sharing" // Paste your Quantathon certificate link here
  },
  {
    category: "Certifications",
    title: "Java & Python Programming",
    description: "Completed certifications via HackerRank and NPTEL.",
    certificateUrl: "" // Paste your certificate link here
  }
];

export const aiAssistantKnowledge = [
  {
    keywords: ["who", "about", "bio", "om", "student", "btech", "college", "srm"],
    response: "Om Gupta is a B.Tech Computer Science student at S.R.M. Institute of Science & Technology, Chennai (CGPA: 9.02) and a Founder Scholarship recipient from Giridih, Jharkhand."
  },
  {
    keywords: ["cgpa", "marks", "grades", "scholarship", "score", "school"],
    response: "Om holds a 9.02 CGPA at SRMIST Chennai, earned the Founder Scholarship for maintaining 9.0+ CGPA across both academic years, scored 75% in Class XII (S.S.K.B High School Dumri), and 80.4% in Class X (Progressive Public School)."
  },
  {
    keywords: ["skill", "stack", "language", "tech", "cpp", "c++", "java", "react", "flutter"],
    response: "Om's technical skill set includes C++, C, Java, HTML/CSS, JavaScript, SQL, React, Next.js, Node.js, Express, Flutter, Dart, Java Swing, GCP, Git & GitHub, Cisco Packet Tracer, and core CS fundamentals (DSA, AI, OOP, OS, Computer Networks, DBMS)."
  },
  {
    keywords: ["project", "fairmind", "safepassage", "hospital", "projects"],
    response: "Om's key projects include: 1) FairMIND (Demographic bias dataset auditor built with Next.js, React, Tailwind & Gemini API), 2) SafePassage (Intelligent safety-first pedestrian navigation with Flutter, Node.js, Express & OSM Overpass API), and 3) Hospital Management System (Java Swing & JDBC desktop application)."
  },
  {
    keywords: ["hackathon", "achievement", "award", "iit", "google", "codechef", "certificate"],
    response: "Om qualified for Round 2 in MetaCode — COMPOSIT 31st Edition by IIT Kharagpur, submitted a prototype for Google Solution Challenge 2026: Build with AI, participated in Bharat Academix CodeQuest and Quantathon 3.0 at SRMIST, solved 100+ problems in competitive coding, and earned AWS, HackerRank & NPTEL certifications."
  },
  {
    keywords: ["contact", "email", "phone", "reach", "hire", "internship", "github", "linkedin"],
    response: "You can reach Om Gupta at omg720944@gmail.com, check his GitHub at github.com/CodeWithOmG, or connect on LinkedIn at linkedin.com/in/omgupta720."
  }
];