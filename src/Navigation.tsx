import { useEffect, useRef, useState } from "react";
import {
  Search,
  Moon,
  Sun,
  X,
  Menu,
  ArrowUp,
  List,
  ArrowUpRight,
  CornerDownLeft,
} from "lucide-react";
import {
  profile,
  projects,
  awsCredentials,
  examStatus,
  ibmCourse,
} from "./data";

export const nav = [
  "Home",
  "About",
  "Tech Stack",
  "Projects",
  "Architecture",
  "Certifications",
  "Journey",
  "Contact",
];
export const slug = (n: string) => n.toLowerCase().replace(" ", "-");
const mainLinks = ["About", "Projects", "Tech Stack", "Journey"];
const items = [
  ...nav.map((name) => ({ name, href: "#" + slug(name) })),
  { name: "Interactive terminal", href: "#about" },
  { name: "Download résumé", href: "/resume.pdf" },
  { name: "GitHub profile", href: profile.github },
  { name: "LinkedIn profile", href: profile.linkedin },
  { name: "Credly profile", href: profile.credly },
  ...awsCredentials.map(({ name, credly }) => ({
    name: credly ? name : name + " · " + examStatus,
    href: credly || "#certifications",
  })),
  { name: ibmCourse.provider + " · " + ibmCourse.name, href: ibmCourse.url },
  { name: "All AWS projects on GitHub", href: profile.repositories },
  ...projects.map((p) => ({ name: p.title, href: p.repo || "#projects" })),
];
function useReadingProgress() {
  const [active, setActive] = useState("Home");
  const bar = useRef<HTMLDivElement>(null);
  const topLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const sections = [...nav].reverse().map((name) => ({
      name,
      element: document.getElementById(slug(name))!,
    }));
    const update = () => {
      const distance = document.documentElement.scrollHeight - innerHeight;
      const progress =
        distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
      const current = sections.find(
        ({ element }) => element.getBoundingClientRect().top < 180,
      );
      setActive(
        scrollY >= distance - 3 ? "Contact" : (current?.name ?? "Home"),
      );
      // Keep continuous progress updates out of the React render cycle.
      bar.current!.style.transform = `scaleX(${progress})`;
      topLink.current!.style.setProperty("--remaining", String(1 - progress));
      topLink.current!.classList.toggle(
        "visible-top",
        scrollY > innerHeight * 0.6,
      );
    };
    update();
    // Expanding case studies and filtering diagrams also change the page length.
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return { active, bar, topLink };
}

export function Navigation() {
  const { active, bar, topLink } = useReadingProgress();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const [dark, setDark] = useState(false);
  const results = items.filter((item) =>
    item.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  function search() {
    setOpen(false);
    setQuery("");
    setIndex(0);
    dialog.current?.showModal();
    field.current?.focus();
    dialog.current?.querySelector("ul")?.scrollTo(0, 0);
  }
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else search();
      }
    }
    const desktop = matchMedia("(min-width:1001px)");
    const reset = () => setOpen(false);
    desktop.addEventListener("change", reset);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", reset);
    };
  }, []);
  function switchTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      /* session-only when storage is disabled */
    }
  }
  return (
    <>
      <header
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            menu.current?.focus();
          }
        }}
      >
        <div className="wrap topbar">
          <a
            className="wordmark"
            href="#home"
            onClick={() => setOpen(false)}
            aria-label="Thoufiq home"
          >
            THOUFIQ
          </a>
          <nav aria-label="Primary" className={open ? "open" : ""}>
            {(open ? nav : mainLinks).map((n) => (
              <a
                key={n}
                href={"#" + slug(n)}
                aria-current={active === n ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {n === "Tech Stack"
                  ? "Stack"
                  : n === "Journey"
                    ? "Experience"
                    : n}
              </a>
            ))}
          </nav>
          <div className="tools">
            <button
              className="search-launch"
              onClick={search}
              aria-label="Search portfolio"
              aria-keyshortcuts="Control+k Meta+k"
            >
              <Search size={20} />
              <kbd>Ctrl</kbd>
              <kbd>K</kbd>
            </button>
            <button
              className="theme-switch"
              onClick={switchTheme}
              aria-label={
                dark ? "Switch to light theme" : "Switch to dark theme"
              }
              title={dark ? "Light theme" : "Dark theme"}
            >
              <Sun className="sun" />
              <Moon className="moon" />
            </button>
            <a className="talk" href="#contact" onClick={() => setOpen(false)}>
              <i />
              Let’s talk
            </a>
            <button
              ref={menu}
              className="menu"
              aria-label="Navigation menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <div ref={bar} className="progress" />
      </header>
      <div className="chapters" role="navigation" aria-label="Page sections">
        <button
          onClick={search}
          aria-label={"Jump to section. Current section: " + active}
          title="Search sections"
        >
          <List size={17} />
        </button>
        {nav.map((name) => (
          <a
            key={name}
            href={"#" + slug(name)}
            aria-current={active === name ? "location" : undefined}
          >
            <span>{name}</span>
          </a>
        ))}
      </div>
      <a
        ref={topLink}
        className="to-top"
        href="#home"
        aria-label="Back to top"
        onClick={() => setOpen(false)}
      >
        <svg className="reading-ring" viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="20" pathLength="1" />
        </svg>
        <ArrowUp size={18} aria-hidden="true" />
      </a>
      <dialog
        ref={dialog}
        className="palette"
        aria-label="Jump to a section or link"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="picker">
          <div className="query-row">
            <Search />
            <input
              aria-label="Search sections and links"
              placeholder="Search sections and links…"
              ref={field}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIndex(0);
              }}
              onKeyDown={(e) => {
                if (!results.length) return;
                if (e.key === "Enter") {
                  e.preventDefault();
                  dialog.current
                    ?.querySelectorAll<HTMLAnchorElement>("li a")
                    .item(index)
                    ?.click();
                }
                if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                  e.preventDefault();
                  const next =
                    (index + (e.key === "ArrowUp" ? -1 : 1) + results.length) %
                    results.length;
                  setIndex(next);
                  dialog.current
                    ?.querySelectorAll("li")
                    .item(next)
                    ?.scrollIntoView({ block: "nearest" });
                }
              }}
            />
            <button
              aria-label="Close search"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <ul>
            {results.map(({ name, href }, i) => (
              <li key={name}>
                <a
                  href={href}
                  download={href.endsWith(".pdf")}
                  className={i === index ? "chosen" : ""}
                  onMouseMove={() => setIndex(i)}
                  onClick={() => dialog.current?.close()}
                >
                  {name}
                  {href.startsWith("https") ? (
                    <ArrowUpRight />
                  ) : (
                    <CornerDownLeft />
                  )}
                </a>
              </li>
            ))}
          </ul>
          {!results.length && <p>No matching sections or links.</p>}
        </div>
      </dialog>
    </>
  );
}
