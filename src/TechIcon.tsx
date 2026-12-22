import { FaGithub } from "react-icons/fa";
import {
  Activity,
  Archive,
  Box,
  Cloud,
  CodeXml,
  Database,
  FileBox,
  FolderTree,
  Globe,
  HardDrive,
  LockKeyhole,
  Monitor,
  Network,
  RadioTower,
  Router,
  Scale,
  Server,
  ShieldCheck,
  SquareCheckBig,
  Terminal,
  UserRound,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const logos: Record<string, string> = {
  EC2: "aws-ec2",
  "EC2 fleet": "aws-ec2",
  Lambda: "aws-lambda",
  S3: "aws-s3",
  VPC: "aws-vpc",
  ALB: "aws-elb",
  "Route 53": "aws-route53",
  CloudFront: "aws-cloudfront",
  RDS: "aws-rds",
  IAM: "aws-iam",
  CloudWatch: "aws-cloudwatch",
  "CloudWatch Agent": "aws-cloudwatch",
  EventBridge: "aws-eventbridge",
  SNS: "aws-sns",
  Docker: "docker-icon",
  "Docker Compose": "docker-icon",
  Terraform: "terraform-icon",
  Ansible: "ansible",
  Git: "git-icon",
  Jenkins: "jenkins",
  "GitHub Actions": "github-actions",
  Actions: "github-actions",
  Linux: "linux-tux",
  Vitest: "vitest",
  Playwright: "playwright",
};
const icons: Record<string, LucideIcon> = {
  AWS: Cloud,
  "Auto Scaling": Scale,
  EBS: HardDrive,
  EFS: FolderTree,
  Subnets: Network,
  "NAT Gateway": Router,
  "Route Tables": Server,
  "CI/CD": Workflow,
  "Incident Response": Activity,
  "TCP/IP": Network,
  DNS: Globe,
  "HTTP/HTTPS": LockKeyhole,
  SSH: Terminal,
  "Security Groups": ShieldCheck,
  "Lighthouse CI": RadioTower,
  "GitHub Pages": Globe,
  "Quality gates": SquareCheckBig,
  Developer: UserRound,
  "Build artifact": FileBox,
  "Custom domain": Globe,
  Frontend: Monitor,
  Backend: CodeXml,
  Database: Database,
  Backup: Archive,
};
export function TechIcon({ name }: { name: string }) {
  const icon = logos[name];
  if (icon)
    return (
      <img
        className="tech-icon"
        src={"/icons/" + icon + ".svg"}
        alt=""
        loading="lazy"
        width="20"
        height="20"
      />
    );
  const Icon = name === "GitHub" ? FaGithub : icons[name] || Box;
  return (
    <span className="tech-icon symbol">
      <Icon aria-hidden="true" />
    </span>
  );
}
