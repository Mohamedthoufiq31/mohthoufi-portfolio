import { MapPin, AtSign, Orbit, Layers3, BadgeCheck } from "lucide-react";
import { FaAws } from "react-icons/fa";
import { profile as p, projects } from "./data";
export function Showcase() {
  return (
    <div className="identity">
      <div className="portrait">
        <img
          width="360"
          height="360"
          src="/mohamed.jpg"
          alt="Mohamed Thoufiq K"
          fetchPriority="high"
        />
      </div>
      <div className="person">
        <div className="profile-links">
          <a
            href={p.credly}
            className="aws"
            aria-label="AWS Certified · View my Credly profile"
          >
            <FaAws aria-hidden="true" size={23} />
            <strong>AWS</strong> Certified
          </a>
          <a className="project-count" href="#projects">
            <Layers3 size={17} />
            {projects.length} projects
          </a>
        </div>
        <div className="person-name">
          <h1>{p.name}</h1>
          <a
            href={p.credly}
            title="View my Credly profile"
            aria-label="View my Credly profile"
          >
            <BadgeCheck />
          </a>
        </div>
        <div className="role">{p.role}.</div>
        <div className="profile-meta">
          <span>
            <MapPin />
            {p.location}
          </span>
          <a href={p.github}>
            <AtSign />
            {p.github.split("/").pop()}
          </a>
          <a href="#projects">
            <Orbit />
            Exploring AI for SRE
          </a>
        </div>
      </div>
    </div>
  );
}
