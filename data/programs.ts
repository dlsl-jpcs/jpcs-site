export type Program = {
  slug: string;
  short: string;
  title: string;
  tagline: string;
  duration: string;
  degree: string;
  accreditation: string;
  overviewParagraphs: string[];
  curriculum: string[];
  careers: { name: string; tag: string; desc: string; subTags: string[] }[];
  highlights: { title: string; desc: string }[];
};

export const programs: Program[] = [
  {
    slug: "bscs",
    short: "BSCS",
    title: "Computer Science",
    tagline:
      "Don't just use technology, create it. Dive into algorithms, software engineering, and AI.",
    duration: "4 Years",
    degree: "BS Degree",
    accreditation: "CHED",
    overviewParagraphs: [
      "The **BS Computer Science program** teaches you why technology works, then how to build it, with deep foundations in algorithms, computing systems, and software development.",
      "Explore everything from **artificial intelligence and machine learning** to software engineering and the theory of computation, and sharpen the critical thinking that real innovation demands.",
      "Come out ready for **tech leadership, software development, and research**, or take the next step into graduate school.",
    ],
    curriculum: [
      "Data Structures & Algorithms",
      "Discrete Mathematics",
      "Object-Oriented Programming",
      "Web Development",
      "Mobile Application Development",
      "Data Science",
      "Software Engineering",
      "Networking and Communications",
      "Data Structures and Algorithms",
      "Architecture and Organization",
      "Information Management",
      "Information Assurance and Security",
      "Project Management",
      "Operating Systems",
      "Programming Languages",
      "Human-Computer Interaction",
      "Automata and Theory Formal Languages",
    ],
    careers: [
      { name: "Software Engineer", tag: "High Demand", desc: "Turn ideas into software that scales, at product companies, startups, or large enterprises.", subTags: ["Backend", "Frontend", "Full-Stack", "Mobile"] },
      { name: "Data Scientist", tag: "Growing Fast", desc: "Find the story hidden in data, and build models that help people decide with confidence.", subTags: ["Analytics", "ML", "Python", "Statistics"] },
      { name: "AI / ML Engineer", tag: "Cutting Edge", desc: "Teach machines to see, read, and predict, then ship those models into real products.", subTags: ["Deep Learning", "NLP", "Computer Vision", "MLOps"] },
      { name: "Systems Architect", tag: "Senior Level", desc: "Draw the blueprint for large systems, and make sure every part holds up as they grow.", subTags: ["Cloud", "Distributed Systems", "DevOps", "Infrastructure"] },
      { name: "Research Scientist", tag: "PhD Pathway", desc: "Chase the unanswered questions in algorithms, AI, and theory, in universities or industry labs.", subTags: ["Academia", "R&D", "Publications", "PhD Track"] },
      { name: "Backend / Full-Stack Developer", tag: "Full Stack", desc: "Power the apps people rely on, from server logic and APIs to the screen they tap.", subTags: ["Node.js", "Python", "Databases", "REST APIs"] },
      { name: "CTO / Tech Lead", tag: "Leadership", desc: "Set the technical direction, and lead the team that turns it into reality.", subTags: ["Leadership", "Strategy", "Architecture", "Management"] },
    ],
    highlights: [
      {
        title: "Theory + Practice",
        desc: "Learn to think like a computer scientist and build like an engineer, with solid theory and hands-on projects side by side.",
      },
      {
        title: "Grad School Ready",
        desc: "A strong academic base if your sights are set on a master's or doctorate, here or abroad.",
      },
      {
        title: "High Demand",
        desc: "Software, data, and AI skills are sought after, and this degree lets you pursue any of them.",
      },
      {
        title: "JPCS Network",
        desc: "Find your people. Hackathons, seminars, mentors, and opportunities are all better with JPCS behind you.",
      },
    ],
  },
  {
    slug: "bsit",
    short: "BSIT",
    title: "Information Technology",
    tagline:
      "Build, secure, and run the systems organizations depend on, from the web to the cloud.",
    duration: "4 Years",
    degree: "BS Degree",
    accreditation: "CHED",
    overviewParagraphs: [
      "The **BS Information Technology program** turns you into the person businesses count on to deploy, manage, and secure their technology.",
      "Get your hands on **web development, network administration, cybersecurity**, cloud platforms, and enterprise IT, and turn what you learn into job-ready skill.",
      "Graduate ready to make a difference in any industry, in roles spanning **IT management, cloud architecture, and cybersecurity**.",
    ],
    curriculum: [
      "Web Systems & Technologies",
      "Network Administration",
      "Cybersecurity Fundamentals",
      "Cloud Computing (AWS / Azure)",
      "Database Administration",
      "Systems Integration & Architecture",
      "IT Project Management",
      "Enterprise Resource Planning (ERP)",
      "Information Assurance & Security",
      "Mobile Application Development",
      "Technical Documentation",
      "Capstone Project",
    ],
    careers: [
      { name: "Web Developer / Full-Stack Developer", tag: "High Demand", desc: "Bring websites and web apps to life for clients in every kind of industry.", subTags: ["HTML/CSS", "JavaScript", "React", "Node.js"] },
      { name: "IT Manager", tag: "Leadership", desc: "Lead the people and systems that keep an organization moving toward its goals.", subTags: ["Management", "Strategy", "Budgeting", "Teams"] },
      { name: "Cybersecurity Analyst", tag: "Critical", desc: "Stand between attackers and the data people trust you to protect.", subTags: ["Penetration Testing", "SIEM", "Compliance", "Forensics"] },
      { name: "Cloud Solutions Architect", tag: "Cloud", desc: "Design cloud infrastructure on AWS and Azure that grows as the business does.", subTags: ["AWS", "Azure", "DevOps", "Infrastructure"] },
      { name: "Systems Administrator", tag: "Infra", desc: "Keep the servers and networks running, so everyone else can get their work done.", subTags: ["Linux", "Windows Server", "Networking", "Virtualization"] },
      { name: "DevOps Engineer", tag: "Infra", desc: "Help teams ship faster and break less, through automation and reliable pipelines.", subTags: ["CI/CD", "Docker", "Kubernetes", "Automation"] },
      { name: "IT Consultant", tag: "Consulting", desc: "Be the trusted voice that shows organizations how technology can move them forward.", subTags: ["Strategy", "Analysis", "Solutions", "Communication"] },
    ],
    highlights: [
      {
        title: "Industry-Ready Skills",
        desc: "Train on real enterprise tools and workflows, so your first day on the job feels familiar.",
      },
      {
        title: "Broad Coverage",
        desc: "Web, cloud, and cybersecurity in one program. Try them all, then chase the one you love.",
      },
      {
        title: "Fast Career Entry",
        desc: "IT skills are needed in every industry, so there are many doors to walk through after graduation.",
      },
      {
        title: "JPCS Network",
        desc: "Find your people. Hackathons, seminars, mentors, and opportunities are all better with JPCS behind you.",
      },
    ],
  },
  {
    slug: "act",
    short: "ACT",
    title: "Computer Technology",
    tagline:
      "Get job-ready in two years with hands-on programming, networking, and hardware training.",
    duration: "2 Years",
    degree: "Associate Degree",
    accreditation: "TESDA / CHED",
    overviewParagraphs: [
      "The **Associate in Computer Technology program** gives you the essentials in two focused years: programming, hardware servicing, networking, and technical support.",
      "Want to start working sooner? ACT pairs **hands-on training with industry-relevant certifications**, aligned to TESDA NC II and Cisco NetAcad standards.",
      "Step into roles in **technical support, hardware servicing, and web design**, or keep climbing with a solid base for BSIT or BSCS.",
    ],
    curriculum: [
      "Computer Programming Fundamentals",
      "Computer Hardware Servicing & Troubleshooting",
      "Network Fundamentals (Cisco NetAcad)",
      "Web Design & Development Basics",
      "Office Productivity & Desktop Support",
      "Technical Support & Help Desk Operations",
      "Database Fundamentals",
      "Cybersecurity Awareness",
    ],
    careers: [
      { name: "Computer Technician", tag: "Entry Level", desc: "Be the one people call when a computer quits, and get them back up and running.", subTags: ["Hardware", "Troubleshooting", "Repair", "Maintenance"] },
      { name: "IT Support Specialist / Help Desk Analyst", tag: "High Demand", desc: "Turn frustrating tech problems into solved ones, and keep people working.", subTags: ["Help Desk", "Ticketing", "Remote Support", "Customer Service"] },
      { name: "Web Designer", tag: "Creative", desc: "Shape layouts and interfaces that look great and feel effortless to use.", subTags: ["UI/UX", "Figma", "HTML/CSS", "Graphics"] },
      { name: "Network Technician", tag: "Infra", desc: "Wire, configure, and maintain the routers and switches that keep people connected.", subTags: ["Cisco", "Networking", "Cabling", "Troubleshooting"] },
      { name: "Desktop Support Engineer", tag: "Entry Level", desc: "Step in on site and fix hardware and software problems fast.", subTags: ["Windows", "Hardware", "Software", "Support"] },
      { name: "Junior Developer", tag: "Growing Fast", desc: "Write real code alongside senior developers, and grow into a full engineering role.", subTags: ["Programming", "Git", "Debugging", "Collaboration"] },
    ],
    highlights: [
      {
        title: "Shorter Duration",
        desc: "Two years, then you're working. Build skills employers can use and start your career sooner.",
      },
      {
        title: "Certification Paths",
        desc: "Work toward TESDA NC II and Cisco certifications that give your resume real weight.",
      },
      {
        title: "Stepping Stone",
        desc: "Start here and keep going. ACT builds a firm foundation for BSIT or BSCS.",
      },
      {
        title: "JPCS Network",
        desc: "Find your people. Hackathons, seminars, mentors, and opportunities are all better with JPCS behind you.",
      },
    ],
  },
];
