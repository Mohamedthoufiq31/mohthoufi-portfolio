import { useEffect, useState, type ReactNode, type CSSProperties } from "react";
import { useAnimate } from "framer-motion/mini";
import {
  Download,
  Mail,
  GitCommitHorizontal,
  Code,
  SquareCheckBig,
  ShieldCheck,
  Activity,
  ArrowUpRight,
  Plus,
  CalendarDays,
  ArrowUp,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Navigation } from "./Navigation";
import { Showcase } from "./Showcase";
import { Terminal } from "./Terminal";
import { Diagram } from "./Diagram";
import { TechIcon } from "./TechIcon";
import {
  profile as p,
  pipeline,
  skills,
  journey,
  awsCredentials,
  earnedAws,
  examStatus,
  ibmCourse,
  projects,
  designs,
  courses,
  virtual,
} from "./data";
declare const __BUILD__: {
  sha: string;
  repo: string;
  time: string;
  version: string;
};
const build = __BUILD__;
function usePageMotion() {
  const [main, animate] = useAnimate<HTMLElement>();
  useEffect(() => {
    const boot = document.querySelector<HTMLElement>(".boot:not([hidden])");
    if (!boot) return;
    const elapsed = performance.now() - Number(boot.dataset.start);
    const timer = window.setTimeout(
      () => boot.classList.add("loaded"),
      1350 - elapsed,
    );
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        // Leave already visible content still on reload and anchor jumps.
        if (
          reduced.matches ||
          entry.boundingClientRect.top < window.innerHeight * 0.65
        )
          continue;
        animate(
          entry.target,
          { transform: ["translateY(24px)", "none"], opacity: [0.15, 1] },
          { duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] },
        );
        delay = Math.min(delay + 0.065, 0.195);
      }
    });
    main.current
      .querySelectorAll(
        ".pipeline, .highlight, section:not(#contact) > .heading, .bio > *, .two-up > article, .filters, .design-card, .credentials > article, .training, .milestone, #contact",
      )
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [main, animate]);
  return main;
}
function Heading({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="heading">
      <div className="eyebrow">{label}</div>
      <h2>{children}</h2>
    </div>
  );
}

function Resume() {
  return (
    <a className="btn" href="/resume.pdf" download>
      <Download /> Download résumé
    </a>
  );
}

function SocialLinks() {
  return (
    <>
      {[
        { name: "LinkedIn", url: p.linkedin, Icon: FaLinkedinIn },
        { name: "GitHub", url: p.github, Icon: FaGithub },
      ].map(({ name, url, Icon }) => {
        const label = (
          <>
            <Icon aria-hidden="true" />
            {name}
          </>
        );
        return url ? (
          <a key={name} className="btn" href={url}>
            {label}
          </a>
        ) : (
          <span
            className="btn unavailable"
            key={name}
            aria-disabled="true"
            tabIndex={0}
          >
            {label}
            <span role="tooltip">Profile link unavailable</span>
          </span>
        );
      })}
    </>
  );
}

function Emphasis({ text, phrase }: { text: string; phrase: string }) {
  const pos = text.indexOf(phrase);
  return pos < 0 ? (
    text
  ) : (
    <>
      {text.slice(0, pos)}
      <strong>{phrase}</strong>
      {text.slice(pos + phrase.length)}
    </>
  );
}

const stageIcons = [
  GitCommitHorizontal,
  Code,
  SquareCheckBig,
  ShieldCheck,
  Download,
  Activity,
];
function Pipeline() {
  return (
    <div className="pipeline panel">
      <div className="caption">
        <h2>// How I deliver</h2>
        <span>● Pipeline demo</span>
      </div>
      <ol className="steps">
        {pipeline.map(([name, note], i) => {
          const Icon = stageIcons[i];
          return (
            <li key={name} style={{ "--index": i } as CSSProperties}>
              <span className="stage">
                <Icon aria-hidden="true" />
              </span>
              <b>{name}</b>
              <small>{note}</small>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Hero() {
  return (
    <div id="home">
      <div className="hero">
        <Showcase />
        <div className="intro">
          <h2>
            Cloud systems built for
            <br />
            scale and <em>reliability.</em>
          </h2>
          <p>{p.intro}</p>
          <div className="actions">
            <a className="btn primary" href="#contact">
              <Mail />
              Get in touch
            </a>
            <Resume />
            <SocialLinks />
          </div>
        </div>
      </div>
      <Pipeline />
      <div className="highlights">
        {[
          [String(projects.length), "Explore projects", "#projects"],
          [
            String(earnedAws.length),
            earnedAws.length === 1 ? "AWS certification" : "AWS certifications",
            "#certifications",
          ],
          ["2", "Internships", "#journey"],
          ["7.5", "B.Tech GPA", "#journey"],
        ].map(([value, label, target]) => (
          <a className="panel highlight" key={label} href={target}>
            <strong>{value}</strong>
            <span>
              {label}
              {target === "#projects" && <ArrowUpRight size={15} />}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about">
      <Heading label="Whoami">
        Cloud engineering, from build to recovery.
      </Heading>
      <div className="bio">
        <div>
          {p.about.map((t, i) => (
            <p key={t}>
              <Emphasis
                text={t}
                phrase={
                  [
                    "AWS-certified Cloud & DevOps Engineer",
                    "CI/CD pipelines",
                    "monitoring and incident response",
                  ][i]
                }
              />
            </p>
          ))}
        </div>
        <Terminal />
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id="tech-stack">
      <Heading label="Tech stack">Tools I work with.</Heading>
      <div className="two-up">
        {skills.map(([title, body], i) => (
          <article className="panel skill-card" key={title}>
            <h3>
              <span>0{i + 1}</span> {title}
            </h3>
            {title === "AI & SRE" ? (
              <p>{body}</p>
            ) : (
              <div className="chips">
                {body.split(", ").map((name) => (
                  <span key={name}>
                    <TechIcon name={name} />
                    {name}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects">
      <Heading label="Projects">Selected projects.</Heading>
      <a className="all-projects" href={p.repositories}>
        <FaGithub aria-hidden="true" />
        All AWS projects <ArrowUpRight size={16} />
      </a>
      <div className="two-up project-list">
        {projects.map((pr, i) => (
          <article
            className={"panel project " + (i === 0 ? "flagship" : "")}
            key={pr.title}
          >
            <div className="project-meta">
              <span className="label">{pr.category}</span>
              <span className="state">{pr.status}</span>
              <span>0{i + 1}</span>
            </div>
            <h3>{pr.title}</h3>
            <p>{pr.summary}</p>
            <div className="tags">
              {pr.stack.split(", ").map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {pr.repo && (
              <a
                className="repo-link"
                href={pr.repo}
                aria-label={"View on GitHub · " + pr.title}
              >
                <FaGithub aria-hidden="true" />
                View on GitHub <ArrowUpRight size={15} />
              </a>
            )}
            <details>
              <summary>
                Technical case study <Plus size={16} />
              </summary>
              <div className="case-study">
                {[pr.problem, pr.solution, pr.features, pr.decision].map(
                  (t, j) => (
                    <p key={j}>
                      <strong>
                        {
                          [
                            "Problem",
                            "Solution",
                            "Implementation",
                            "Engineering decision",
                          ][j]
                        }
                      </strong>
                      <br />
                      {t}
                    </p>
                  ),
                )}
                {pr.diagram !== null ? (
                  <Diagram index={pr.diagram} />
                ) : (
                  <p>Architecture diagram pending project documentation.</p>
                )}
              </div>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}

function Architecture() {
  const [design, select] = useState(-1);
  return (
    <section id="architecture">
      <Heading label="System design">How the systems fit together.</Heading>
      <div role="group" className="filters" aria-label="Filter architectures">
        {["All systems", ...designs.map((d) => d.name)].map((name, i) => (
          <button
            key={name}
            aria-pressed={design === i - 1}
            onClick={() => select(i - 1)}
          >
            {name}
          </button>
        ))}
      </div>
      {designs.map(
        (d, i) =>
          (design === -1 || design === i) && (
            <article className="panel design-card" key={d.name}>
              <div className="design-title">
                <h3>{d.title}</h3>
                <span className="label">{d.name}</span>
              </div>
              <Diagram index={i} />
            </article>
          ),
      )}
    </section>
  );
}

function Credentials() {
  return (
    <section id="certifications">
      <Heading label="Credentials">Certifications and training.</Heading>
      <div className="credentials">
        {awsCredentials.map(({ name, image, level, credly }) => (
          <article className="panel aws-credential" key={name}>
            <img
              className="aws-badge"
              alt=""
              loading="lazy"
              width="68"
              height="68"
              src={image}
            />
            <h3>{name}</h3>
            <small>
              {level} {credly ? "certification" : "exam"}
            </small>
            {credly ? (
              <a className="verify" href={credly}>
                Verify on Credly ↗
              </a>
            ) : (
              <span className="exam-status">
                <CalendarDays size={17} aria-hidden="true" />
                {examStatus}
              </span>
            )}
          </article>
        ))}
        <article className="panel">
          <div className="ibm-provider">{ibmCourse.provider}</div>
          <h3>{ibmCourse.name}</h3>
          <small>Course certificate · {ibmCourse.code}</small>
          <p>
            Issued by {ibmCourse.issuer}
            <br />
            {ibmCourse.issued}
          </p>
          <a className="verify" href={ibmCourse.url}>
            View certificate ↗
          </a>
        </article>
      </div>
      <div className="panel training">
        <h3>// Additional training</h3>
        <div className="chips">
          {courses.map((course) => (
            <span key={course}>{course}</span>
          ))}
          <span>Virtual experience · {virtual}</span>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey">
      <Heading label="Journey">Experience &amp; education.</Heading>
      <div className="timeline">
        {journey.map(([date, title, desc]) => (
          <div key={date} className="milestone">
            <small>{date}</small>
            <h3>{title.split(" · ")[0]}</h3>
            <div>{title.split(" · ")[1] || "B.Tech · GPA 7.5"}</div>
            <p>{desc.split(" · ")[0]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="panel">
      <Heading label="Let's connect">Let's build something reliable.</Heading>
      <p>
        {p.availability}
        <br />
        {p.location}
      </p>
      <div className="actions">
        {p.email ? (
          <a className="btn primary" href={"mailto:" + p.email}>
            <Mail />
            {p.email}
          </a>
        ) : (
          <Resume />
        )}
        <SocialLinks />
        {p.email && <Resume />}
      </div>
      {!p.email && !p.linkedin && !p.github && (
        <small>Contact details pending confirmation.</small>
      )}
    </section>
  );
}

export function App() {
  const main = usePageMotion();
  return (
    <>
      <Navigation />
      <main ref={main} className="wrap">
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Architecture />
        <Credentials />
        <Journey />
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          <span>
            © {build.time.slice(0, 4)} {p.name} · {p.role}
          </span>
          <a href="#home">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </footer>
    </>
  );
}
