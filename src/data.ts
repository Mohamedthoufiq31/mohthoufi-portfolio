const github = "https://github.com/Mohamedthoufiq31";
const repositories = github + "/AWS-Projects";
export const profile = {
  name: "Mohamed Thoufiq K",
  role: "Cloud & DevOps Engineer",
  location: "Tamil Nadu, India",
  domain: "moh.thoufi.me",
  email: "",
  github,
  repositories,
  linkedin: "https://www.linkedin.com/in/mohamed-thoufiq-3665ba255",
  credly: "https://www.credly.com/users/mohamed-thoufiq.def6d00e",
  availability: "Open to Cloud, DevOps & SRE Opportunities",
  intro:
    "I build secure, scalable cloud infrastructure, automate software delivery, and explore AI‑powered reliability engineering using AWS, Infrastructure as Code, CI/CD, and modern DevOps practices.",
  about: [
    "I’m an AWS-certified Cloud & DevOps Engineer based in Tamil Nadu, India. My background in Artificial Intelligence and Data Science shapes how I approach reliability.",
    "In my projects, I use Linux and networking fundamentals to design AWS infrastructure, configure servers with Ansible and package services with Docker. I build CI/CD pipelines to make deployments repeatable.",
    "I’m interested in what happens after a release, from monitoring and incident response to how AI could help engineers interpret alerts.",
  ],
};
export const awsCredentials = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    level: "Associate",
    image: "/aws-saa.png",
    credly:
      "https://www.credly.com/badges/4d3b7dfc-8e91-420d-b9a3-d0f03155d5a8/public_url",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    level: "Foundational",
    image: "/aws-clf.png",
    credly: "",
  },
];
export const earnedAws = awsCredentials.filter((item) => item.credly);
export const examStatus = "Exam scheduled";
export const ibmCourse = {
  name: "DevOps Fundamentals",
  provider: "IBM Skills Network",
  code: "CD0115EN",
  issuer: "SLA Institute",
  issued: "December 1, 2026",
  url: "https://courses.slainstitute.skillsnetwork.site/certificates/059aa3e55b654139b3fd1545ff7ac432",
};
export const courses = [
  "AWS Cloud Computing Essentials",
  "Terraform for Beginners · KodeKloud",
  "Networking Basics · Cisco",
  "Python · Udemy",
  "Advanced Java Programming · Silicon Academy",
];
export const virtual =
  "GenAI-powered Data Analytics and Data Visualization for Business Insights · Tata Forage";
export const journey = [
  [
    "Jul – Aug 2024",
    "Adroidconnectz · Internship",
    "Developed responsive websites using HTML, CSS, JavaScript and modern frontend frameworks.",
  ],
  [
    "Oct – Nov 2023",
    "Technohack · Virtual internship",
    "Provisioned resources and explored cloud deployment with AWS EC2, S3 and IAM.",
  ],
  [
    "2022–2026",
    "Ramco Institute of Technology",
    "B.Tech in Artificial Intelligence and Data Science · GPA 7.5",
  ],
];
export const skills = [
  ["Cloud & compute", "AWS, EC2, Lambda, Auto Scaling, S3, EBS, EFS, RDS"],
  [
    "Networking & delivery",
    "VPC, ALB, Route 53, CloudFront, Subnets, Route Tables, NAT Gateway",
  ],
  ["IaC & automation", "Terraform, Ansible, Docker, Docker Compose"],
  ["CI/CD", "Jenkins, Git, GitHub, GitHub Actions, CI/CD"],
  [
    "Observability",
    "CloudWatch, CloudWatch Agent, EventBridge, SNS, Incident Response",
  ],
  [
    "Linux & security",
    "Linux, TCP/IP, DNS, HTTP/HTTPS, SSH, IAM, Security Groups",
  ],
  [
    "AI & SRE",
    "Exploring how AI can support incident response. The project is still in progress.",
  ],
  [
    "Portfolio automation",
    "GitHub Actions, Vitest, Playwright, Lighthouse CI, GitHub Pages",
  ],
];
export const pipeline = [
  ["Commit", "Git · GitHub"],
  ["Build", "Node.js · Vite"],
  ["Test", "Vitest · Playwright"],
  ["Security Scan", "npm audit"],
  ["Deploy", "GitHub Pages"],
  ["Monitor", "CloudWatch · SNS"],
];
export const stages = pipeline.map(([stage]) => stage);
export const designs = [
  {
    name: "Three-tier app",
    title: "SecureBank — Three-tier application",
    kind: "Docker · AWS EC2",
    track: [0, 1, 3, 4, 5, 6],
    captions: [
      "source",
      "CI/CD",
      "configuration",
      "Compose host",
      "React",
      "Spring Boot",
      "PostgreSQL",
    ],
    nodes: [
      "GitHub",
      "Jenkins",
      "Ansible",
      "EC2",
      "Frontend",
      "Backend",
      "Database",
    ],
    notes: [
      "Source and pipeline inputs",
      "Runs the CI/CD pipeline on a dedicated EC2 instance",
      "Configures the Linux host",
      "Hosts Docker Compose services behind an Application Load Balancer",
      "Serves the React and TypeScript banking simulation",
      "Exposes Spring Boot REST endpoints",
      "Stores simulated accounts in PostgreSQL",
    ],
    edges: [
      [0, 1],
      [1, 3],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
  },
  {
    name: "Incident response",
    title: "Automated incident response",
    kind: "AWS · Event-driven",
    track: [0, 1, 2, 3, 4],
    captions: [
      "metrics",
      "CPU alarm",
      "event rule",
      "automation",
      "incident logs",
      "notifications",
    ],
    nodes: ["EC2", "CloudWatch", "EventBridge", "Lambda", "S3", "SNS"],
    notes: [
      "Instance metrics and CloudWatch Agent system data",
      "Evaluates CPU utilization alarms",
      "Routes alarm state changes",
      "Processes the incident event",
      "Archives incident logs",
      "Sends notifications",
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [3, 5],
    ],
  },
  {
    name: "High availability",
    title: "Highly available cloud platform",
    kind: "AWS · VPC",
    track: [0, 1, 2, 3, 4],
    captions: [
      "DNS",
      "edge delivery",
      "load balancer",
      "Auto Scaling",
      "shared files",
      "cron backup",
      "metrics",
      "alerts",
    ],
    nodes: [
      "Route 53",
      "CloudFront",
      "ALB",
      "EC2 fleet",
      "EFS",
      "S3",
      "CloudWatch",
      "SNS",
    ],
    notes: [
      "Resolves the application domain",
      "Delivers content at the edge",
      "Distributes requests",
      "Auto Scaling adjusts capacity inside the VPC",
      "Shares files across instances",
      "Stores backups scheduled by cron on EC2",
      "Monitors infrastructure metrics",
      "Delivers alarm notifications",
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [3, 5],
      [3, 6],
      [6, 7],
    ],
  },
];
export type Project = {
  title: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  features: string;
  decision: string;
  stack: string;
  repo: string;
  diagram: number | null;
  status: string;
};
export const projects: Project[] = [
  {
    category: "AI · SRE",
    title: "AI-Powered Site Reliability Engineering",
    summary:
      "I’m exploring how AI could help an on-call engineer interpret monitoring signals during an incident.",
    problem: "How can AI help an engineer make sense of an incident?",
    solution: "Architecture pending documentation.",
    features: "Implementation details pending.",
    decision: "Design choices pending review.",
    stack: "Technology stack pending",
    repo: "",
    diagram: null,
    status: "Work in progress",
  },
  {
    category: "Containers",
    title: "SecureBank – 3-Tier Banking Application",
    summary:
      "I separated the web, API and database services with Docker Compose and automated deployment to EC2 using Jenkins and Ansible.",
    problem:
      "Manual server configuration makes a three-tier release difficult to reproduce.",
    solution:
      "Ansible configures the application host. Docker Compose runs a React frontend, a Spring Boot API and PostgreSQL for the banking simulation.",
    features:
      "Jenkins runs on a separate EC2 instance. An Application Load Balancer routes HTTPS requests to the application.",
    decision:
      "Separate containers keep service configuration independent while Compose defines the application as a unit.",
    stack: "Docker, AWS EC2, Ansible, Linux, Jenkins, GitHub",
    repo: repositories + "/tree/main/securebank-3-tier-devops",
    diagram: 0,
    status: "Implemented project",
  },
  {
    category: "Observability",
    title:
      "Enterprise AWS Production Observability & Automated Incident Response",
    summary:
      "I connected CloudWatch alarms to Lambda through EventBridge to archive incident records in S3 and send SNS notifications.",
    problem:
      "A CPU alarm alone leaves the engineer to collect incident details manually.",
    solution:
      "EC2 metrics and CloudWatch Agent data feed monitoring. EventBridge invokes Lambda on CloudWatch alarm events.",
    features:
      "Lambda archives each incident as JSON in S3 and sends an SNS notification.",
    decision:
      "EventBridge separates detection from response so alarm evaluation stays in CloudWatch.",
    stack:
      "EC2, CloudWatch, CloudWatch Agent, Lambda, EventBridge, SNS, S3, IAM",
    repo: repositories + "/tree/main/enterprise-aws-production-observability",
    diagram: 1,
    status: "Implemented project",
  },
  {
    category: "Infrastructure",
    title: "Enterprise Cloud DevOps Platform",
    summary:
      "I combined load balancing and EC2 Auto Scaling with a shared EFS file system and scheduled backups to S3.",
    problem:
      "Files stored on one web server are difficult to share as capacity changes.",
    solution:
      "Route 53 and CloudFront direct traffic to a load balancer backed by EC2 Auto Scaling inside a VPC.",
    features:
      "CloudWatch and SNS handle alerts. Linux cron jobs automate S3 backups.",
    decision:
      "EFS keeps shared files independent of the lifetime of any one instance.",
    stack:
      "VPC, EC2, EFS, ALB, Auto Scaling, CloudWatch, SNS, Route 53, CloudFront, S3",
    repo: repositories + "/tree/main/enterprise-cloud-devops-platform-main",
    diagram: 2,
    status: "Implemented project",
  },
];
