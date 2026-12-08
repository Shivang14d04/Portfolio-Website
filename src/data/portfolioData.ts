import bankingPreview from '../assets/banking-overview.png';
import aetherInboxPreview from '../assets/aether-inbox-preview.png';
import shopGridCatalog from '../assets/shopgrid-catalog.png';

import bDriveHome from '../assets/b-drive-home.png';
import rateLimiterDashboard from '../assets/rate-limiter-dashboard.png';
import cosmicDashboard from '../assets/cosmicview-dashboard.png';

export interface Project {
  preview?: { src: string; alt: string };
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level: number; // 0 to 100
  }[];
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  duration: string;
  bullets: string[];
  tags: string[];
  links?: { label: string; url: string }[];
}

export interface Achievement {
  title: string;
  details: string;
}

export const portfolioData = {
  profile: {
    name: "Shivang Kumar Nayak",
    title: "Backend Engineer | Cloud & DevOps",
    subtitle: "Building scalable applications, distributed systems, and cloud-native infrastructure.",
    bio: "I am a B.Tech Information Technology student at Indian Institute of Information Technology, Bhopal, specializing in backend engineering and DevOps. Passionate about building robust backend architectures with Java and Spring Boot, optimizing databases (PostgreSQL, Cassandra, Redis), and orchestrating containerized environments (Docker, Kubernetes) via automated CI/CD pipelines.",
    email: "kshivang679@gmail.com",
    phone: "+91 7409735442",
    location: "Bhopal, India",
    socials: {
      github: "https://github.com/Shivang14d04",
      linkedin: "https://www.linkedin.com/in/shivang-nayak-64aa6428b/",
      leetcode: "https://leetcode.com/u/shivang_1207/",
      codechef: "https://www.codechef.com/users/shivang_1207",
      hashnode: "https://hashnode.com/@shivang12",
      twitter: "https://x.com/Shivang141204"
    }
  },
  education: {
    institution: "Indian Institute of Information Technology, Bhopal",
    degree: "Bachelor of Technology in Information Technology",
    duration: "August 2023 - May 2027",
    coursework: [
      "Object Oriented Programming",
      "Database Management Systems",
      "Data Structures and Algorithms",
      "System Design"
    ]
  },
  skills: [
    {
      title: "Backend Development",
      skills: [
        { name: "Java", level: 90 },
        { name: "Spring Boot", level: 88 },
        { name: "Spring AI", level: 80 },
        { name: "REST APIs", level: 92 },
        { name: "Microservices", level: 82 },
        { name: "Maven", level: 80 },
        { name: "Hibernate/JPA", level: 85 }
      ]
    },
    {
      title: "DevOps & Cloud",
      skills: [
        { name: "Docker", level: 88 },
        { name: "Kubernetes", level: 75 },
        { name: "AWS (EKS, S3)", level: 80 },
        { name: "Terraform", level: 78 },
        { name: "Jenkins", level: 82 },
        { name: "CI/CD (GitHub Actions)", level: 85 },
        { name: "Linux", level: 85 },
        { name: "Grafana", level: 80 }
      ]
    },
    {
      title: "Databases & Caching",
      skills: [
        { name: "PostgreSQL", level: 88 },
        { name: "MySQL", level: 85 },
        { name: "Apache Cassandra", level: 80 },
        { name: "Redis", level: 82 },
        { name: "MongoDB", level: 75 }
      ]
    },
    {
      title: "Programming Languages",
      skills: [
        { name: "Java", level: 90 },
        { name: "Python", level: 80 },
        { name: "JavaScript", level: 82 },
        { name: "TypeScript", level: 80 },
        { name: "SQL", level: 88 },
        { name: "Bash Scripting", level: 75 }
      ]
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", level: 80 },
        { name: "HTML & CSS", level: 85 },
        { name: "Tailwind CSS", level: 85 },
        { name: "Bootstrap", level: 75 }
      ]
    },
    {
      title: "Engineering Tools",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Postman", level: 85 },
        { name: "IntelliJ IDEA", level: 90 },
        { name: "VS Code", level: 85 },
        { name: "Prometheus", level: 70 }
      ]
    }
  ] as SkillCategory[],
  projects: [
    {
      title: "ShopGrid E-Commerce",
      preview: { src: shopGridCatalog, alt: "ShopGrid catalog with category filters and product listings" },
      description: "Layered enterprise e-commerce backend platform featuring cached product catalog queries, JWT transaction security, and Spring AOP performance monitoring.",
      techStack: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Spring Security", "Spring Data JPA", "JWT", "Spring AOP"],
      githubUrl: "https://github.com/Shivang14d04/ShopGrid"
    },
    {
      title: "CosmicView Space Platform",
      preview: { src: cosmicDashboard, alt: "CosmicView astronomy dashboard showing a NASA photograph of the Great Lakes" },
      description: "Production-ready DevOps showcase deploying a space exploration platform on AWS EKS via automated Jenkins CI/CD and Terraform infrastructure.",
      techStack: ["AWS", "EKS", "Terraform", "Kubernetes", "Jenkins", "Docker", "SonarQube", "Trivy", "S3"],
      githubUrl: "https://github.com/Shivang14d04/Cosmic-View"
    },
    {
      title: "Distributed Rate Limiter",
      preview: { src: rateLimiterDashboard, alt: "Grafana dashboard showing request latency, rate limit rejections, and Redis connections" },
      description: "A distributed, per-user rate-limiting system using Redis as a centralized state store with Lua scripting for atomic token bucket operations. Deployed across multiple Spring Boot instances behind Nginx load balancer with Prometheus & Grafana observability.",
      techStack: ["Java 21", "Spring Boot", "Redis", "Lua", "Nginx", "Docker", "Docker Compose", "Prometheus", "Grafana", "Micrometer", "Maven"],
      githubUrl: "https://github.com/Shivang14d04/Distributed-rate-limiter",
      featured: true
    },
    {
      title: "B-Drive",
      preview: { src: bDriveHome, alt: "B-Drive homepage introducing decentralized file storage with a link to the dashboard" },
      description: "Decentralized cloud storage application on Ethereum with IPFS and Scaffold-ETH 2. Upload, view, and manage files securely on-chain.",
      techStack: ["TypeScript", "Solidity", "Ethereum", "IPFS", "Scaffold-ETH 2"],
      githubUrl: "https://github.com/Shivang14d04/B-Drive",
      liveUrl: "https://b-drive-nextjs.vercel.app/"
    },
    {
      title: "Banking & Money Transfer System",
      preview: { src: bankingPreview, alt: "Finance dashboard showing income and expenses, wallet balances, and recent payments" },
      description: "A backend banking application providing REST APIs for account management, deposits, withdrawals, and atomic money transfers with pessimistic locking, consistent lock ordering, and transactional integrity using Spring Data JPA and PostgreSQL.",
      techStack: ["Java 21", "Spring Boot", "Spring Data JPA", "Hibernate", "PostgreSQL", "Docker", "Docker Compose", "JUnit 5", "Mockito", "Maven"],
      githubUrl: "https://github.com/Shivang14d04/Banking-application"
    },
    {
      title: "Messaging System",
      preview: { src: aetherInboxPreview, alt: "Aether Inbox design mockup with folder navigation and two messages" },
      description: "Decoupled messaging platform managing end-to-end messaging workflows, atomic unread-count, and core mailbox operations.",
      techStack: ["Java", "Spring Boot", "Apache Cassandra", "Spring Security", "OAuth2", "React", "JWT"],
      githubUrl: "https://github.com/Shivang14d04/Messaging-System"
    }
  ] as Project[],
  experience: [
    {
      company: "Kestra, FOSSASIA, OpenZeppelin",
      role: "Open Source Contributor",
      location: "Remote",
      duration: "Dec 2024 - Present",
      bullets: [
        "Improved UI consistency in Kestra by implementing a global spacing system and resolving styling issues across 15+ core pages, enhancing maintainability and visual coherence.",
        "Contributed UI fixes and usability enhancements to FOSSASIA Open Event Frontend, improving component behavior and user experience across key event management workflows.",
        "Enhanced OpenZeppelin Contracts documentation through merged open-source contributions, improving clarity, accuracy, and developer experience for smart contract developers."
      ],
      tags: ["Open Source", "UI Consistency", "Git/GitHub", "Smart Contracts", "Documentation"]
    },
    {
      company: "Apache Dubbo & Apache Wicket",
      role: "Open Source Contributor",
      location: "Remote",
      duration: "Nov–Dec 2026",
      bullets: [
        "Proposed replacing Dubbo’s fixed ZooKeeper startup delay with a port check so startup can continue as soon as ZooKeeper is ready.",
        "Added a Wicket test helper that selects an AJAX behavior by component and class.",
        "Traced duplicate autocomplete parameters to shared AJAX arrays and proposed copying them for each request."
      ],
      tags: ["Java", "ZooKeeper", "AJAX", "Unit testing"],
      links: [
        { label: "Dubbo #16667", url: "https://github.com/apache/dubbo/pull/16667" },
        { label: "Wicket #2048", url: "https://github.com/apache/wicket/pull/2048" },
        { label: "Wicket #2047", url: "https://github.com/apache/wicket/pull/2047" }
      ]
    }
  ] as Experience[],
  achievements: [
    {
      title: "LeetCode Contest Rating: 1859 (Knight)",
      details: "Achieved Knight badge, ranking in the top tier globally among active competitive programmers."
    },
    {
      title: "Codechef Rating: 1586",
      details: "Active competitor in Codechef challenges and contests with a peak rating of 1586."
    },
    {
      title: "800+ DSA Problems Solved",
      details: "Demonstrated strong algorithmic problem-solving ability in Java across LeetCode, GFG, and Hackerrank."
    },
    {
      title: "Hackathon Coordination",
      details: "Led and coordinated teams in multiple national hackathons, shipping projects under tight deadlines."
    }
  ] as Achievement[]
};
