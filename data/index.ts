export const profile = {
  name: "Lim Zi Yang John",
  shortName: "John Lim",
  greeting: "Hi, I'm John.",
  tagline: "I'm a platform and infrastructure engineer in Singapore.",
  // One line under the hero headline.
  role: "I work on Kubernetes, Linux and the infrastructure behind AI workloads at DSO National Laboratories.",
  email: "ziyangjohn@gmail.com",
  photo: "/JOHNLIM.png",
  about: [
    "I studied Business and Computer Science at NTU, and these days I'm a software engineer at DSO National Laboratories.",
    "Most of my work is platform and infrastructure: Kubernetes, Linux, automation, cloud and on-premises systems, and more recently the infrastructure that runs AI workloads. I like untangling tricky technical problems and keeping systems secure, reliable and easy to maintain.",
    "I got here through seven internships across software, DevOps, data and cloud, which is how I worked out that this is the part of the stack I enjoy most.",
  ],
};

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Experience", link: "#experience" },
  { name: "Certifications", link: "#certifications" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];

export const education = [
  {
    school: "Nanyang Technological University",
    programme:
      "Double degree: Bachelor of Business (Business Analytics) and Bachelor of Engineering (Computer Science)",
    period: "Aug 2021 – May 2025",
    notes: [
      "Double Honours (Highest Distinction) / First Class Honours",
      "Dean's List AY21/22 and AY22/23 (Business)",
    ],
  },
  {
    school: "University of Waterloo",
    programme: "Overseas Student Exchange Program, Computer Science",
    period: "Jan 2024 – Apr 2024",
    notes: [
      "Distributed Systems, Machine Learning, Software Test & Quality Assurance, Advanced Topics in Networking",
    ],
  },
  {
    school: "Singapore Management University",
    programme: "Singapore University Student Exchange Program, Business",
    period: "Aug 2023 – Dec 2023",
    notes: [
      "Strategy (SMU-X), Operations Management, Service and Operations Analytics, Supply Chain Analytics",
    ],
  },
];

// Shown as a strip under the hero.
export const glance = [
  { value: "Kubestronaut", label: "CKA, CKAD and CKS among 17 certifications" },
  { value: "Locked Shields 2026", label: "On the Kubernetes side of DSO's team" },
  { value: "7 internships", label: "GovTech, ByteDance, MAS, Intel, DSO, EY, F&N" },
  { value: "Double degree", label: "NTU Business and Computer Science, First Class Honours" },
];

// Called out under the current role.
export const highlight = {
  title: "Locked Shields 2026",
  body: "I was part of the DSO team at Exercise Locked Shields 2026, working alongside Defence Cyber Command (DCCOM). My part was Kubernetes: looking after the clusters and the services running on them during the exercise. DCCOM's write-up quotes my take on why application, infrastructure and security teams have to work as one when things move fast.",
  linkLabel: "Read DCCOM's post",
  link: "https://www.linkedin.com/feed/update/urn:li:activity:7464191922841075712/",
};

export const competitions = [
  { name: "DSTA BrainHack CODE_EXP", year: "2023", result: "Finalist" },
  { name: "OGP Build for Good", year: "2024", result: "Participant" },
  { name: "NTU TechFest", year: "2023", result: "Participant" },
  { name: "CSIT TISC", year: "2023", result: "Participant" },
];

export const skillGroups = [
  {
    title: "Platform",
    skills: [
      "Kubernetes",
      "Linux (RHEL)",
      "Docker",
      "Podman",
      "Helm",
      "Prometheus",
      "Grafana",
    ],
  },
  {
    title: "Cloud & automation",
    skills: ["AWS", "Azure", "GCP", "Terraform", "Ansible", "GitLab CI/CD"],
  },
  {
    title: "Software",
    skills: [
      "Python",
      "Java",
      "C / C++",
      "Node.js",
      "React",
      "Angular",
      "Kafka",
    ],
  },
  {
    title: "Data",
    skills: ["PostgreSQL", "MongoDB", "MSSQL", "BigQuery", "Power BI"],
  },
];

// `issued` is optional.
export const certifications = [
  {
    name: "Kubestronaut",
    issuer: "CNCF",
    issued: "",
    icon: "cncf",
  },
  {
    name: "Certified Kubernetes Security Specialist (CKS)",
    issuer: "The Linux Foundation",
    issued: "Dec 2026",
    icon: "kubernetes",
  },
  {
    name: "Certified Kubernetes Application Developer (CKAD)",
    issuer: "The Linux Foundation",
    issued: "Nov 2026",
    icon: "kubernetes",
  },
  {
    name: "Certified Kubernetes Administrator (CKA)",
    issuer: "The Linux Foundation",
    issued: "Oct 2025",
    icon: "kubernetes",
  },
  {
    name: "NVIDIA-Certified Professional: AI Infrastructure (NCP-AII)",
    issuer: "NVIDIA",
    issued: "",
    icon: "nvidia",
  },
  {
    name: "Nutanix Certified Professional – Multicloud Infrastructure (NCP-MCI)",
    issuer: "Nutanix",
    issued: "",
    icon: "nutanix",
  },
  {
    name: "Red Hat Certified System Administrator (RHCSA)",
    issuer: "Red Hat",
    issued: "Dec 2025",
    icon: "redhat",
  },
  {
    name: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    issued: "Jun 2025",
    icon: "aws",
  },
  {
    name: "Junior Penetration Tester",
    issuer: "INE",
    issued: "Jul 2025",
    icon: "security",
  },
  {
    name: "Microsoft Certified: Azure Administrator Associate",
    issuer: "Microsoft",
    issued: "May 2025",
    icon: "azure",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "Jan 2025",
    icon: "aws",
  },
  {
    name: "Microsoft Certified: Azure AI Fundamentals",
    issuer: "Microsoft",
    issued: "Jul 2023",
    icon: "azure",
  },
];

export const currentRole = {
  company: "DSO National Laboratories",
  title: "Software Engineer",
  team: "Digital Tech Stack, Digital Division",
  location: "Singapore",
  period: "Aug 2025 – Present",
  thumbnail: "/dso.png",
  points: [
    "Day to day I work on platform engineering, Kubernetes, Linux, infrastructure automation, security and AI infrastructure.",
    "Work with infrastructure, networking and other divisions to investigate incidents and get services back up.",
    "Mentor an intern on Kubernetes, containerisation and cloud-native deployment.",
  ],
};

// Internships, newest first. `team`, `period` and `thumbnail` are optional.
export const workExperience = [
  {
    id: 1,
    title: "Solutions Engineer Intern",
    company: "GovTech Singapore",
    team: "Government on Commercial Cloud (GCC)",
    period: "Jan – May 2025",
    thumbnail: "/govtech.png",
  },
  {
    id: 2,
    title: "Backend Engineer Intern",
    company: "ByteDance",
    team: "Cloud Infrastructure, SRE",
    period: "Aug – Dec 2024",
    thumbnail: "/bytedance.png",
  },
  {
    id: 3,
    title: "Data Analyst Intern",
    company: "Monetary Authority of Singapore",
    team: "Data Management",
    period: "May – Aug 2024",
    thumbnail: "/mas2.png",
  },
  {
    id: 4,
    title: "DevOps Engineer Intern",
    company: "Intel Corporation",
    team: "Technical Solutions & Enabling",
    period: "Nov – Dec 2023",
    thumbnail: "/Intel.png",
  },
  {
    id: 5,
    title: "Software Engineer Intern",
    company: "DSO National Laboratories",
    team: "Apps, Digital Division",
    period: "May – Jul 2023",
    thumbnail: "/dso.png",
  },
  {
    id: 6,
    title: "Technology Risk Intern",
    company: "EY",
    team: "Technology Risk (FAIT), Business Consulting",
    period: "Dec 2022 – Jan 2023",
    thumbnail: "/EY.png",
  },
  {
    id: 7,
    title: "Digitalisation Intern",
    company: "Fraser and Neave Limited",
    team: "Infrastructure, Group IT",
    period: "May – Jul 2022",
    thumbnail: "/fnn2.png",
  },
];

export const projects = [
  {
    id: 1,
    name: "LastCallSG",
    kind: "E-commerce Platform",
    des: "At LastCallSG, we're driven to combat food waste through innovative tech solutions. Our mission is to create a sustainable ecosystem where small actions by online grocery retailers collectively make a significant impact in reducing food waste and promoting environmental sustainability.",
    img: "/lastcall.png",
    fit: "cover",
    stack: ["React", "Tailwind CSS", "TypeScript", "AWS"],
    link: "https://github.com/Yuandjom/LastCallSG",
  },
  {
    id: 2,
    name: "Ascendo",
    kind: "Mobile Work Companion",
    des: "Ascendo is a two-pronged, innovative mobile application aimed at enhancing employee experience and increasing work efficiency through the means of gamification.",
    img: "/ascendo2.png",
    fit: "contain",
    stack: ["React", "Tailwind CSS", "TypeScript", "AWS"],
    link: "https://github.com/weikangg/Ascendo",
  },
  {
    id: 3,
    name: "GetFit",
    kind: "Social Media Platform",
    des: "One stop social media web application for users who want to kickstart their fitness routines!",
    img: "/getfit.png",
    fit: "cover",
    stack: ["React", "Tailwind CSS", "TypeScript", "MongoDB", "Node.js"],
    link: "https://github.com/Yuandjom/SC2006-GETFIT-TeamError202",
  },
  {
    id: 4,
    name: "TechTitans",
    kind: "Career Platform",
    des: "TechTitans aims to bring creative solutions to help aspiring techies determine their career paths in the tech industry through increasing outreach to the student population. We hope to give users a customized experience in navigating their journey to clinch their desired jobs.",
    img: "/techtitans.png",
    fit: "cover",
    stack: ["React", "Tailwind CSS", "MongoDB", "Node.js"],
    link: "https://tech-titans-techfest-project.vercel.app/",
  },
];

export const testimonials = [
  {
    quote:
      "Beyond technical skills, John exhibited strong communication and collaboration abilities. He worked effectively within the team, ensuring his contributions were integrated seamlessly with the project objectives. His enthusiasm for learning and problem-solving was evident throughout his internship.",
    name: "Ayush Batra",
    title: "Regional Director for Technical Enablement",
    img: "/ayush.png",
  },
  {
    quote:
      "I had the pleasure of working with John during his time at GovTech, where he consistently demonstrated strong technical capabilities and a proactive attitude. He was quick to adapt, eager to learn, and always willing to lend a hand when needed.",
    name: "Jun Jie Thum",
    title: "Digital Business Analyst, GovTech Singapore",
    img: "",
  },
];

export const socialMedia = [
  { id: 1, name: "GitHub", link: "https://github.com/Yuandjom" },
  {
    id: 2,
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/john-lim-zi-yang/",
  },
  { id: 3, name: "Medium", link: "https://medium.com/@ziyangjohn" },
];
