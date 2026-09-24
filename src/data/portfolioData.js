export const personalData = {
  name: "Om Gupta",
  role: "B.Tech Computer Science Student",
  specialization: "Full-Stack Developer & AI Enthusiast",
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
  bio: "Passionate B.Tech Computer Science student at S.R.M. Institute of Science & Technology (CGPA: 9.02) and Founder Scholarship recipient. Experienced in engineering full-stack web applications with Next.js/React, mobile safety navigation with Flutter & Node.js, and Java systems."
};

export const statsData = [
  { label: "Academic CGPA", value: "9.02", subtext: "SRMIST Chennai" },
  { label: "Founder Scholarship", value: "9.0+ CGPA", subtext: "Merit across 1st & 2nd Year" },
  { label: "CodeChef Solved", value: "70+", subtext: "Competitive Coding" },
  { label: "Hackathons", value: "3+", subtext: "IIT Kharagpur & Google" },
];

export const bentoItems = [
  {
    id: "academics",
    title: "S.R.M. Institute of Science & Technology",
    subtitle: "Aug 2024 - Present • Chennai, TN",
    description: "Bachelor of Technology in Computer Science with a 9.02 CGPA. Recipient of the prestigious Founder Scholarship awarded for maintaining 9.0+ CGPA across both first and second academic years.",
    type: "academic",
    tags: ["CGPA: 9.02", "Founder Scholarship", "Data Structures", "Algorithms", "Operating Systems", "DBMS"],
    icon: "GraduationCap",
    span: "col-span-12 md:col-span-8"
  },
  {
    id: "hackathons",
    title: "Hackathons & Challenges",
    subtitle: "Competitive Milestones",
    description: "Round 2 in MetaCode — COMPOSIT 31st Edition (IIT Kharagpur); Solution Challenge 2026: Build with AI prototype submission (Google); and Quantathon 3.0 (SRMIST).",
    type: "specialty",
    tags: ["IIT Kharagpur Round 2", "Google Solution Challenge", "Quantathon 3.0"],
    icon: "BrainCircuit",
    span: "col-span-12 md:col-span-4"
  },
  {
    id: "code-philosophy",
    title: "Philosophy & Standards",
    subtitle: "Clean Architecture & Purposeful Code",
    codeSnippet: `const OmGupta = {
  education: "B.Tech CSE @ SRMIST",
  cgpa: 9.02,
  languages: ["C++", "Java", "Python", "JavaScript"],
  passion: ["AI Ethics", "Smart Navigation", "Clean Code"],
  goal: "Build systems that protect, empower, and scale."
};`,
    type: "code",
    icon: "Code2",
    span: "col-span-12 md:col-span-5"
  },
  {
    id: "stats-bento",
    title: "Academic & Coding Footprint",
    subtitle: "Verified Metrics",
    stats: [
      { number: "9.02", label: "SRMIST CGPA" },
      { number: "70+", label: "CodeChef Solved" },
      { number: "3+", label: "Hackathons" },
      { number: "100%", label: "Scholarship Merit" }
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
    github: "https://github.com/CodeWithOmG",
    demo: "https://github.com/CodeWithOmG",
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
    github: "https://github.com/CodeWithOmG",
    demo: "https://github.com/CodeWithOmG",
    featured: true,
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
    github: "https://github.com/CodeWithOmG",
    demo: "https://github.com/CodeWithOmG",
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
      { name: "C++", level: 92, icon: "⚡", highlight: "Competitive Programming & Problem Solving" },
      { name: "Python", level: 90, icon: "🐍", highlight: "AI/ML, Scripting & Libraries (NumPy, Pandas)" },
      { name: "Basic Java", level: 85, icon: "☕", highlight: "OOP, Java Swing GUI & JDBC Database" },
      { name: "JavaScript & HTML/CSS", level: 88, icon: "🌐", highlight: "Modern Responsive Web Applications" },
      { name: "SQL", level: 84, icon: "🛢️", highlight: "Relational Queries & Database Management" }
    ]
  },
  {
    name: "Technologies & Frameworks",
    icon: "Layout",
    skills: [
      { name: "React & Next.js", level: 90, icon: "⚛️", highlight: "Full-Stack Web Interfaces & FairMIND" },
      { name: "Flutter & Dart", level: 88, icon: "📱", highlight: "Cross-Platform Mobile & SafePassage Map" },
      { name: "Node.js & Express", level: 85, icon: "🚀", highlight: "REST APIs, Proxy Routing & Geo-Services" },
      { name: "Java Swing", level: 82, icon: "🖥️", highlight: "Desktop GUI, JTable & Event Scheduling" }
    ]
  },
  {
    name: "Tools & Libraries",
    icon: "Terminal",
    skills: [
      { name: "Git & GitHub", level: 90, icon: "🐙", highlight: "Version Control & Collaborative Workflows" },
      { name: "VS Code & IntelliJ IDEA", level: 92, icon: "💻", highlight: "Primary IDEs for Web & Java Engineering" },
      { name: "Google Cloud Platform", level: 78, icon: "☁️", highlight: "Cloud Services & Solution Challenge" },
      { name: "NumPy, Pandas & Selenium", level: 85, icon: "📊", highlight: "Data Analysis, Manipulation & Automation" },
      { name: "OpenStreetMap & Nominatim", level: 86, icon: "🗺️", highlight: "Geo-Spatial APIs, Overpass & Reverse Geocoding" }
    ]
  },
  {
    name: "CS Fundamentals",
    icon: "Brain",
    skills: [
      { name: "Data Structures & Algorithms", level: 90, icon: "🧩", highlight: "70+ Solved on CodeChef, C++ STL" },
      { name: "Artificial Intelligence", level: 88, icon: "🧠", highlight: "Bias Detection, Gemini AI Integration" },
      { name: "Operating Systems", level: 86, icon: "⚙️", highlight: "Processes, Threads, Memory & Scheduling" },
      { name: "Computer Networks", level: 84, icon: "🌐", highlight: "TCP/IP, Routing, Protocols & HTTP" },
      { name: "DBMS & OOP", level: 88, icon: "🏛️", highlight: "Relational Schema, Indexing & Object Design" }
    ]
  }
];

export const timelineData = [
  {
    year: "Aug 2024 - Present",
    title: "B.Tech in Computer Science — SRMIST Chennai",
    period: "Chennai, Tamil Nadu",
    description: "Pursuing Bachelor of Technology in Computer Science with a 9.02 CGPA. Awarded the prestigious Founder Scholarship for maintaining 9.0+ CGPA across both first and second academic years.",
    highlights: ["CGPA: 9.02", "Founder Scholarship Awardee", "Core CS & AI Specialization"]
  },
  {
    year: "2021 – 2023",
    title: "Class XII — S.S.K.B High School Dumri",
    period: "Dumri, Jharkhand",
    description: "Completed higher secondary education in Science and Mathematics stream with 75% score.",
    highlights: ["Score: 75%", "Mathematics & Physics Foundation"]
  },
  {
    year: "2009 – 2021",
    title: "Class X — Progressive Public School",
    period: "Dumri, Jharkhand",
    description: "Completed secondary education scoring 80.4%, establishing foundational analytical and computational skills.",
    highlights: ["Score: 80.4%", "Academic Excellence"]
  }
];

export const achievementsData = [
  {
    category: "Academic",
    title: "Founder Scholarship",
    description: "Awarded for maintaining a CGPA of 9.0+ across both the first and second academic years at SRMIST."
  },
  {
    category: "Coding Platform",
    title: "CodeChef Problem Solver",
    description: "Solved 70+ problems demonstrating proficiency in algorithms and data structures in C++."
  },
  {
    category: "Hackathons",
    title: "MetaCode — COMPOSIT 31st Edition (IIT Kharagpur)",
    description: "Advanced to Round 2 in the prestigious coding challenge conducted by IIT Kharagpur."
  },
  {
    category: "Hackathons",
    title: "Google Solution Challenge 2026 - Build with AI",
    description: "Participated and submitted working prototype addressing real-world problem statements."
  },
  {
    category: "Hackathons",
    title: "Quantathon 3.0 (SRMIST)",
    description: "Participated in the competitive algorithmic and quantitative problem-solving event."
  },
  {
    category: "Certifications",
    title: "Java & Basic Python Programming",
    description: "Completed certifications via HackerRank and NPTEL."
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
    keywords: ["skill", "stack", "language", "tech", "python", "cpp", "c++", "java", "react", "flutter"],
    response: "Om's technical skill set includes C++, Basic Java, Python, HTML/CSS, JavaScript, SQL, React, Node.js, Next.js, Flutter, Java Swing, Express, GCP, Git, NumPy, Pandas, Selenium, and core CS fundamentals (DSA, OS, AI, Networks, DBMS, OOP)."
  },
  {
    keywords: ["project", "fairmind", "safepassage", "hospital", "projects"],
    response: "Om's key projects include: 1) FairMIND (Demographic bias dataset auditor built with Next.js, React, Tailwind & Gemini API), 2) SafePassage (Intelligent safety-first pedestrian navigation with Flutter, Node.js, Express & OSM Overpass API), and 3) Hospital Management System (Java Swing & JDBC desktop application)."
  },
  {
    keywords: ["hackathon", "achievement", "award", "iit", "google", "codechef", "certificate"],
    response: "Om qualified for Round 2 in MetaCode — COMPOSIT 31st Edition by IIT Kharagpur, submitted a prototype for Google Solution Challenge 2026: Build with AI, participated in Quantathon 3.0 at SRMIST, solved 70+ problems on CodeChef, and earned HackerRank & NPTEL certifications."
  },
  {
    keywords: ["contact", "email", "phone", "reach", "hire", "internship", "github", "linkedin"],
    response: "You can reach Om Gupta at omg720944@gmail.com, check his GitHub at github.com/CodeWithOmG, or connect on LinkedIn at linkedin.com/in/omgupta720."
  }
];
