import { useEffect, useRef, useState } from "react";
import {
  profile as p,
  skills,
  projects,
  journey,
  awsCredentials,
  earnedAws,
  examStatus,
  ibmCourse,
  stages,
  designs,
} from "./data";
export const prompt = "thoufiq@devops:~$";
const files: Record<string, string> = {
  "about.txt": p.about.join("\n\n"),
  "skills.txt": skills.map((a) => a.join(" — ")).join("\n"),
  "projects.json": JSON.stringify(
    projects.map((a) => a.title),
    null,
    2,
  ),
  "resume.pdf": "Download résumé",
};
const outputs: Record<string, string> = {
  whoami: p.name + " · " + p.role,
  about: p.about.join("\n\n"),
  skills: files["skills.txt"],
  projects: projects.map((a) => a.title).join("\n"),
  certifications: [
    ...awsCredentials.map(({ name, credly }) =>
      credly ? name : name + " · " + examStatus,
    ),
    `${ibmCourse.name} · ${ibmCourse.provider} · ${ibmCourse.issuer}`,
  ].join("\n"),
  education: journey[2].join(" · "),
  experience: journey
    .slice(0, 2)
    .map((a) => a.join(" · "))
    .join("\n"),
  contact: p.email || p.availability,
  github: p.github || "GitHub profile unavailable",
  linkedin: p.linkedin || "LinkedIn profile unavailable",
  resume: files["resume.pdf"],
  architecture: designs.map((d) => d.name).join("\n"),
  sre: projects[0].summary + " Work in progress.",
  pipeline: "Illustration · " + stages.join(" → "),
  status: p.availability,
  ls: Object.keys(files).join("  "),
  pwd: "/home/thoufiq",
  neofetch: [
    "MTK @ devops",
    p.location,
    ...earnedAws.map(({ name }) => name),
  ].join("\n"),
  exit: "Session closed.",
  clear: "",
};
const commands = [...Object.keys(outputs), "cat", "date", "history", "help"];
export function run(cmd: string, history: string[]) {
  const [name, arg] = cmd.trim().split(/\s+/);
  if (name === "cat")
    return Object.hasOwn(files, arg)
      ? files[arg]
      : "Try cat about.txt, skills.txt, projects.json or resume.pdf";
  if (name === "help") return commands.join("  ");
  if (name === "history")
    return history.map((s, i) => i + 1 + "  " + s).join("\n");
  if (name === "date") return new Date().toString();
  return Object.hasOwn(outputs, name)
    ? outputs[name]
    : "Command not found. Type help for commands.";
}
const links: Record<string, string> = {
  resume: "/resume.pdf",
  "cat resume.pdf": "/resume.pdf",
  github: p.github,
  certifications: "#certifications",
  linkedin: p.linkedin,
  contact: p.email ? "mailto:" + p.email : "#contact",
  architecture: "#architecture",
  projects: "#projects",
};
const help: Record<string, string> = {
  whoami: "who I am",
  skills: "tech stack",
  experience: "work history",
  projects: "what I’ve shipped",
  certifications: "credentials",
  about: "background",
  education: "education",
  contact: "get in touch",
  github: "GitHub profile",
  linkedin: "LinkedIn profile",
  resume: "open résumé (PDF)",
  architecture: "system designs",
  sre: "current project",
  pipeline: "delivery stages",
  status: "availability",
  ls: "list files",
  pwd: "current directory",
  cat: "read a file",
  date: "local time",
  neofetch: "system info",
  history: "command history",
  help: "list commands",
  clear: "clear the screen",
  exit: "end session",
};
export function Terminal() {
  const [history, save] = useState<string[]>([]),
    [pos, move] = useState(0),
    [value, write] = useState(""),
    [lines, print] = useState<string[][]>([["help", ""]]),
    [closed, close] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const output = log.current;
    const last = output?.lastElementChild;
    if (history.length && output && last instanceof HTMLElement)
      output.scrollTop = last.offsetTop - 8;
  }, [history, lines]);
  return (
    <div
      className="shell panel"
      onClick={(e) => {
        if (
          !(e.target as HTMLElement).closest("a,button") &&
          !window.getSelection()?.toString()
        )
          ref.current?.focus({ preventScroll: true });
      }}
    >
      <div className="bar">
        <i />
        <i />
        <i /> thoufiq@devops — ~ (interactive)
      </div>
      <div className="console">
        <div role="log" ref={log} tabIndex={0} aria-label="Terminal output">
          {lines.length > 0 && (
            <>
              thoufiq-portfolio — interactive shell. type{" "}
              <span className="whitespace-nowrap">
                <strong>help</strong> to explore.
              </span>
            </>
          )}
          {lines.map(([cmd, result], i) => (
            <div key={i}>
              <strong>{prompt}</strong> {cmd}
              <pre>
                {cmd === "help" ? (
                  <>
                    available commands:
                    {Object.entries(help).map(([name, description]) => (
                      <span className="help" key={name}>
                        <strong>{name}</strong> {description}
                      </span>
                    ))}
                  </>
                ) : cmd === "projects" ? (
                  <>
                    <span className="comment"># featured</span>
                    {projects.map((project, i) => (
                      <a key={i} href={project.repo || "#projects"}>
                        {project.title}
                      </a>
                    ))}
                  </>
                ) : cmd === "contact" ? (
                  <>
                    <a href={p.linkedin}>LinkedIn ↗</a>
                    <a href={p.github}>GitHub ↗</a>
                    {p.email && <a href={"mailto:" + p.email}>{p.email}</a>}
                  </>
                ) : Object.hasOwn(links, cmd) && links[cmd] ? (
                  <a href={links[cmd]} download={cmd.includes("resume")}>
                    {result} ↗
                  </a>
                ) : (
                  result
                )}
              </pre>
            </div>
          ))}
        </div>
        {closed ? (
          <button
            onClick={() => {
              close(false);
              print([]);
            }}
          >
            Restart session
          </button>
        ) : (
          <form
            className="flex"
            onSubmit={(e) => {
              e.preventDefault();
              const cmd = value.trim().replace(/\s+/g, " ");
              if (!cmd) return;
              const all = [...history, cmd];
              save(all);
              move(all.length);
              print(cmd === "clear" ? [] : [...lines, [cmd, run(cmd, all)]]);
              close(cmd === "exit");
              write("");
              if (cmd === "resume")
                window.open("/resume.pdf", "_blank", "noopener,noreferrer");
            }}
          >
            <span className="sr-only" id="shell-hint">
              Simulated terminal. Type help and press Enter to list commands.
            </span>
            <strong>{prompt}</strong>
            <input
              placeholder=" "
              ref={ref}
              aria-label="Terminal command"
              aria-describedby="shell-hint"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              value={value}
              onChange={(e) => write(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                  e.preventDefault();
                  const next = Math.max(
                    0,
                    Math.min(
                      history.length,
                      pos + (e.key === "ArrowUp" ? -1 : 1),
                    ),
                  );
                  move(next);
                  write(history[next] || "");
                }
                if (e.key === "Tab" && !e.shiftKey && value) {
                  const matches = [
                    ...commands,
                    ...Object.keys(files).map((f) => "cat " + f),
                  ].filter((s) => s.startsWith(value) && s !== value);
                  if (matches.length) {
                    e.preventDefault();
                    write(matches[0]);
                  }
                }
              }}
            />
          </form>
        )}
      </div>
    </div>
  );
}
