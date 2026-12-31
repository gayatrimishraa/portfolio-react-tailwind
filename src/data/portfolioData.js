export const personalInfo = {
  monogram: "GM.",
  name: "Gayatri Mishra",
  role: "AI/ML & Cloud Engineer",
  eyebrow: "COMPUTER SCIENCE STUDENT / CLOUD & AI",
  heroDescription:
    "Computer Science student specializing in Cloud Computing, with a passion for building intelligent, scalable and cloud-native systems. Experienced in developing AI-assisted applications, serverless architectures and automated deployment platforms.",
  location: "Bengaluru, India",
  educationStatus: "Computer Science | Class of 2027",
  email: "gayatrimishra2424@gmail.com",
  resumePath: "/resume.pdf",
  resumeDownloadName: "Gayatri_Mishra_Resume.pdf",
  portfolioUrl: "https://portfolio-react-tailwind-gules.vercel.app/",
  repoUrl: "https://github.com/gayatrimishraa/portfolio-react-tailwind",
};

export const socialLinks = [
  {
    name: "GitHub",
    label: "github.com/gayatrimishraa",
    url: "https://github.com/gayatrimishraa",
  },
  {
    name: "LinkedIn",
    label: "linkedin.com/in/gayatri-mishraa",
    url: "https://www.linkedin.com/in/gayatri-mishraa/",
  },
  {
    name: "LeetCode",
    label: "leetcode.com/u/gattumishra",
    url: "https://leetcode.com/u/gattumishra/",
  },
  {
    name: "GeeksforGeeks",
    label: "geeksforgeeks.org/profile/gayatrimilprp",
    url: "https://www.geeksforgeeks.org/profile/gayatrimilprp?tab=activity",
  },
];

export const navItems = [
  { name: "Home", href: "#home", id: "home" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "About", href: "#about", id: "about" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export const projects = [
  {
    id: "01",
    slug: "carbon-aware-serverless-scheduler",
    featured: true,
    title: "Carbon-Aware Serverless Scheduler",
    shortTitle: "Carbon-Aware Scheduler",
    category: "Cloud Computing / Machine Learning",
    year: "2026",
    teamSize: "1 — Solo Project",
    accent: {
      primary: "#34D399",
      secondary: "#60A5FA",
      borderHover: "hover:border-emerald-400/40",
      badgeText: "text-emerald-300",
      badgeBg: "bg-emerald-400/10 border-emerald-400/20",
      glow: "rgba(52, 211, 153, 0.08)",
    },
    description:
      "A multi-region, carbon-aware serverless scheduling system that uses machine learning and AWS infrastructure to forecast carbon intensity and intelligently route workloads across cloud regions.",
    githubUrl: "https://github.com/gayatrimishraa/carbon-scheduler",
    overview:
      "Carbon-Aware Serverless Scheduler combines machine learning forecasting with multi-region AWS serverless infrastructure to direct compute workloads toward cloud regions with lower predicted carbon intensity.",
    problem:
      "Cloud workloads are commonly dispatched to fixed or default regions without accounting for temporal and regional variations in grid carbon intensity, missing opportunities to schedule flexible workloads more responsibly.",
    solution:
      "The system runs periodic carbon intensity forecasts via EventBridge and a NumPy-based Ridge regression pipeline, persists regional predictions and scheduling state in DynamoDB, and exposes routing and telemetry operations through a FastAPI backend deployed across AWS Lambda in Mumbai, Stockholm, and North Virginia.",
    architectureSummary:
      "Three regional AWS Lambda targets (ap-south-1 Mumbai, eu-north-1 Stockholm, and us-east-1 North Virginia) connect to a central FastAPI scheduling layer backed by a Ridge regression forecasting module. Amazon EventBridge triggers scheduled forecast runs, DynamoDB stores regional intensity predictions and state, AWS SAM defines the infrastructure as code, GitHub Actions automates deployments, and CloudWatch dashboards track operational metrics.",
    architectureNodes: [
      { label: "Ingestion & Triggers", detail: "EventBridge periodic schedules trigger carbon intensity forecasting workflows." },
      { label: "ML Forecasting Engine", detail: "Ridge regression pipeline built with NumPy generates regional carbon intensity forecasts." },
      { label: "State & API Layer", detail: "FastAPI backend with eight REST API endpoints reading and persisting state in DynamoDB." },
      { label: "Multi-Region Routing", detail: "Workloads routed across AWS Lambda deployments in Mumbai, Stockholm, and North Virginia." },
      { label: "Observability & Delivery", detail: "AWS SAM IaC, GitHub Actions CI/CD, and CloudWatch dashboards for latency, errors, invocations, and cold starts." },
    ],
    keyFeatures: [
      "Multi-region workload routing across Mumbai, Stockholm, and North Virginia",
      "Ridge regression carbon intensity forecasting pipeline using NumPy",
      "Scheduled forecast generation powered by Amazon EventBridge",
      "FastAPI backend exposing eight structured REST API endpoints",
      "Regional forecast persistence and state tracking in Amazon DynamoDB",
      "Infrastructure as Code provisioning with AWS SAM and automated GitHub Actions CI/CD",
      "CloudWatch monitoring dashboards covering latency, errors, invocations, and cold starts",
    ],
    contributions: [
      "Developed a multi-region AWS Lambda scheduling system.",
      "Implemented carbon-aware workload routing across Mumbai, Stockholm and North Virginia.",
      "Built a FastAPI backend with eight REST API endpoints.",
      "Implemented a Ridge regression forecasting pipeline using NumPy.",
      "Used EventBridge to trigger periodic carbon intensity forecasts.",
      "Stored regional forecasts and state in DynamoDB.",
      "Provisioned infrastructure using AWS SAM.",
      "Automated deployments through GitHub Actions.",
      "Built CloudWatch dashboards for monitoring latency, errors, invocations and cold starts.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "NumPy",
      "Ridge Regression",
      "AWS Lambda",
      "DynamoDB",
      "EventBridge",
      "AWS SAM",
      "CloudWatch",
      "GitHub Actions",
      "REST APIs",
      "IaC",
    ],
  },
  {
    id: "02",
    slug: "nexel-cloud-deployment-platform",
    featured: false,
    title: "NEXEL — Cloud Deployment Platform",
    shortTitle: "NEXEL",
    category: "Cloud Engineering / DevOps / AI",
    year: "2026",
    teamSize: "4",
    accent: {
      primary: "#60A5FA",
      secondary: "#93C5FD",
      borderHover: "hover:border-blue-400/40",
      badgeText: "text-blue-300",
      badgeBg: "bg-blue-400/10 border-blue-400/20",
      glow: "rgba(96, 165, 250, 0.09)",
    },
    description:
      "A distributed Git-to-cloud deployment platform that automates application containerization, deployment and real-time build monitoring, with LLM-assisted log analysis.",
    githubUrl: "https://github.com/gayatrimishraa/nexel",
    overview:
      "NEXEL is a distributed Git-to-cloud deployment platform designed to streamline taking application source code from a Git repository through containerized builds into cloud hosting with real-time build observability and AI-assisted error analysis.",
    problem:
      "Manual deployment workflows require repetitive container configuration, infrastructure wiring, and time-consuming log inspection when builds fail across distributed services.",
    solution:
      "NEXEL orchestrates isolated containerized builds via a central REST API and Apache Kafka event pipeline, executes workloads on AWS ECS Fargate, serves static assets from AWS S3 through a Node.js reverse proxy, streams live logs with Socket.IO, and integrates a DeepSeek-based LLM log analyzer to identify errors and suggest fixes.",
    architectureSummary:
      "A Git repository triggers the central REST API, which dispatches build events over Apache Kafka to isolated Docker build environments running on AWS ECS Fargate. Live build logs stream to the frontend through Socket.IO, built static artifacts are stored in AWS S3 and routed via a Node.js reverse proxy for deployment subdomains, Redis and MongoDB handle runtime state and metadata, and a DeepSeek-based LLM service analyzes failure logs.",
    architectureNodes: [
      { label: "Git & Control API", detail: "Central REST API coordinates repository ingestion and isolated build environment provisioning." },
      { label: "Event Pipeline", detail: "Apache Kafka decouples deployment triggers and build orchestration stages." },
      { label: "Container Runtime", detail: "Dockerized build steps run on AWS ECS Fargate with static outputs persisted in AWS S3." },
      { label: "Routing & Live Logs", detail: "Node.js reverse proxy serves deployment subdomains while Socket.IO streams real-time build output." },
      { label: "LLM Diagnostics", detail: "DeepSeek-based LLM log analyzer examines build errors and suggests actionable fixes." },
    ],
    keyFeatures: [
      "Automated Git-to-cloud deployment workflow with containerized Docker builds",
      "Event-driven build orchestration using Apache Kafka",
      "Isolated build execution hosted on AWS ECS Fargate",
      "Real-time build log streaming over Socket.IO",
      "Node.js reverse proxy routing traffic to deployment subdomains",
      "Static asset storage backed by AWS S3",
      "DeepSeek-based LLM log analyzer for identifying errors and suggesting fixes",
    ],
    contributions: [
      "Developed a Git-to-cloud deployment workflow.",
      "Automated application builds using Docker.",
      "Deployed applications using AWS ECS Fargate.",
      "Built an event-driven build pipeline using Apache Kafka.",
      "Implemented real-time logs using Socket.IO.",
      "Developed a central REST API for isolated build environments.",
      "Implemented a Node.js reverse proxy for deployment subdomains.",
      "Integrated AWS S3 for static assets.",
      "Integrated a DeepSeek-based LLM log analyzer for identifying errors and suggesting fixes.",
    ],
    technologies: [
      "Node.js",
      "React.js",
      "Next.js",
      "AWS ECS Fargate",
      "Docker",
      "Apache Kafka",
      "Socket.IO",
      "Redis",
      "MongoDB",
      "AWS S3",
      "EC2",
      "REST APIs",
      "LLMs",
    ],
  },
  {
    id: "03",
    slug: "rtaas-red-team-as-a-service",
    featured: false,
    title: "RTaaS — Red Team as a Service",
    shortTitle: "RTaaS",
    category: "Cloud Security / Cybersecurity",
    year: "2026",
    teamSize: "4",
    accent: {
      primary: "#A78BFA",
      secondary: "#60A5FA",
      borderHover: "hover:border-violet-400/40",
      badgeText: "text-violet-300",
      badgeBg: "bg-violet-400/10 border-violet-400/20",
      glow: "rgba(167, 139, 250, 0.08)",
    },
    description:
      "A cloud-native security testing platform designed for controlled vulnerability simulations, real-time monitoring and automated security reporting in an isolated AWS environment.",
    githubUrl: "https://github.com/gayatrimishraa/Rtaas",
    overview:
      "RTaaS (Red Team as a Service) provides a controlled, cloud-native environment for executing security testing simulations, observing live telemetry, and generating structured vulnerability reports.",
    problem:
      "Security testing and vulnerability simulations need strict network and access isolation along with timely visibility into test execution and consistent reporting formats.",
    solution:
      "The platform isolates containerized testing modules inside an AWS VPC governed by IAM policies, pairs a Flask backend with a React dashboard for real-time telemetry over Socket.IO and WebSockets, and automates CVSS-based PDF report generation using AWS Lambda and S3.",
    architectureSummary:
      "Inside an isolated AWS VPC protected by scoped IAM policies, Dockerized testing modules communicate with a Flask backend. Real-time execution telemetry streams to the React dashboard via WebSockets and Socket.IO, while a serverless pipeline built with AWS Lambda and Amazon S3 compiles CVSS-based PDF security reports.",
    architectureNodes: [
      { label: "Network Isolation", detail: "Dedicated AWS VPC boundary paired with IAM policies constrains simulation environments." },
      { label: "Testing Modules", detail: "Containerized security testing modules packaged with Docker for repeatable execution." },
      { label: "Backend & Telemetry", detail: "Flask backend streams real-time operational telemetry via WebSockets and Socket.IO." },
      { label: "Operator Dashboard", detail: "React.js dashboard surfaces live simulation activity and status monitoring." },
      { label: "Serverless Reporting", detail: "AWS Lambda and S3 generate and store structured CVSS-based PDF reports." },
    ],
    keyFeatures: [
      "Isolated AWS VPC architecture governed by IAM policies",
      "Containerized security testing modules using Docker",
      "Flask backend paired with a React monitoring dashboard",
      "Real-time telemetry streaming over Socket.IO and WebSockets",
      "Serverless PDF reporting pipeline powered by AWS Lambda and S3",
      "Structured CVSS-based vulnerability reporting",
    ],
    contributions: [
      "Developed a cloud-native security testing platform.",
      "Used isolated AWS VPC infrastructure with IAM policies.",
      "Containerized testing modules using Docker.",
      "Built a Flask backend and React dashboard.",
      "Implemented real-time telemetry using Socket.IO and WebSockets.",
      "Developed a serverless PDF reporting pipeline using AWS Lambda and S3.",
      "Included CVSS-based vulnerability reporting.",
    ],
    technologies: [
      "Python",
      "Flask",
      "React.js",
      "AWS",
      "Docker",
      "AWS Lambda",
      "S3",
      "VPC",
      "IAM",
      "WebSockets",
      "Socket.IO",
    ],
  },
];

export const aboutContent = {
  heading: "About Me",
  paragraphs: [
    "I'm Gayatri Mishra, a Computer Science student specializing in Cloud Computing at RV University.",
    "My interests lie at the intersection of artificial intelligence, machine learning, cloud infrastructure and software engineering.",
    "I enjoy building intelligent systems that solve practical problems, from machine learning-powered cloud scheduling to automated deployment platforms and cloud-native applications.",
    "My experience includes working with AWS, Python, full-stack development, containerization, serverless architectures and CI/CD pipelines.",
    "I am particularly interested in developing reliable, scalable and intelligent systems that combine AI with modern cloud technologies.",
  ],
  focusAreas: [
    {
      index: "01",
      title: "Artificial Intelligence & Machine Learning",
      description: "Forecasting pipelines, regression modeling, NLP, and LLM-assisted developer tools.",
    },
    {
      index: "02",
      title: "Cloud Computing",
      description: "Multi-region AWS architecture across Lambda, ECS Fargate, DynamoDB, S3, VPC, and IAM.",
    },
    {
      index: "03",
      title: "Serverless Architecture",
      description: "Event-driven systems with EventBridge, Lambda, DynamoDB, and CloudWatch monitoring.",
    },
    {
      index: "04",
      title: "DevOps & Automation",
      description: "Docker containerization, Infrastructure as Code with AWS SAM, and GitHub Actions CI/CD.",
    },
    {
      index: "05",
      title: "Full-Stack Development",
      description: "React, Next.js, Node.js, FastAPI, Flask, REST APIs, and real-time WebSocket interfaces.",
    },
  ],
};

export const skillCategories = [
  {
    index: "01",
    title: "AI & Machine Learning",
    icon: "brain",
    skills: [
      "Python",
      "Machine Learning",
      "Generative AI",
      "Large Language Models",
      "NLP",
      "Scikit-learn",
      "PyTorch",
      "NumPy",
      "Regression",
      "Prompt Engineering",
    ],
  },
  {
    index: "02",
    title: "Cloud Computing",
    icon: "cloud",
    skills: [
      "AWS",
      "EC2",
      "S3",
      "Lambda",
      "DynamoDB",
      "ECS Fargate",
      "IAM",
      "VPC",
      "CloudWatch",
      "API Gateway",
      "RDS",
      "EventBridge",
      "AWS SAM",
    ],
  },
  {
    index: "03",
    title: "DevOps & Infrastructure",
    icon: "layers",
    skills: [
      "Docker",
      "Git",
      "GitHub Actions",
      "CI/CD",
      "Infrastructure as Code",
      "Apache Kafka",
      "Redis",
    ],
  },
  {
    index: "04",
    title: "Programming Languages",
    icon: "code",
    skills: ["Python", "Java", "C++", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    index: "05",
    title: "Full-Stack Development",
    icon: "terminal",
    skills: [
      "React.js",
      "React Native",
      "Next.js",
      "Node.js",
      "Express.js",
      "Flask",
      "FastAPI",
      "REST APIs",
      "MongoDB",
      "MySQL",
      "Tailwind CSS",
    ],
  },
];

export const education = [
  {
    primary: true,
    institution: "RV University",
    degree: "B.Tech. — Computer Science & Engineering",
    specialization: "Cloud Computing",
    period: "2023–2027",
    score: "CGPA: 8.97 / 10",
    location: "Bengaluru, Karnataka, India",
  },
  {
    primary: false,
    institution: "The Vivekanand School, Narela",
    degree: "Class XII — CBSE",
    specialization: null,
    period: "2023",
    score: "81.80%",
    location: null,
  },
  {
    primary: false,
    institution: "Shiv Nadar School, Noida",
    degree: "Class X — CBSE",
    specialization: null,
    period: "2021",
    score: "94.20%",
    location: null,
  },
];

export const achievements = {
  technical: {
    title: "Rewind & Recode Hackathon",
    tag: "National Finalist",
    points: [
      "Represented Karnataka at the national finals held at IIIT Bhubaneswar.",
      "Finalist in the hackathon.",
    ],
  },
  extracurricular: [
    "State and National Level Karate Player",
    "National Level Chess Player",
    "Public Speaking and Debating",
  ],
};

export const certifications = [
  {
    index: "01",
    title: "Distributed System",
    provider: "NPTEL",
  },
  {
    index: "02",
    title: "Affective Computing",
    provider: "NPTEL",
  },
  {
    index: "03",
    title: "Programming in Modern C++",
    provider: "NPTEL",
  },
  {
    index: "04",
    title: "Design & Implementation of Human-Computer Interfaces",
    provider: "NPTEL",
  },
];
