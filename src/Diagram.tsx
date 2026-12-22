import { useState, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { designs } from "./data";
import { TechIcon } from "./TechIcon";

export function Diagram({ index }: { index: number }) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const target = container.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1000px 0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={container}
      className="diagram"
      role="group"
      aria-label={designs[index].name + " architecture"}
    >
      {ready ? (
        <Flow index={index} />
      ) : (
        <div className="reserve" aria-hidden="true" />
      )}
    </div>
  );
}
function Flow({ index }: { index: number }) {
  const { kind, nodes, track, notes, captions, edges } = designs[index];
  const [active, show] = useState<number | null>(null);
  const branches = edges.filter(
    ([a, b]) => !track.includes(a) || track[track.indexOf(a) + 1] !== b,
  );
  function node(id: number) {
    return (
      <button
        type="button"
        key={id}
        title={notes[id]}
        className={"node" + (active === id ? " selected" : "")}
        onMouseEnter={() => show(id)}
        onFocus={() => show(id)}
        onClick={() => show(id)}
      >
        <TechIcon name={nodes[id]} />
        <span>
          <b>{nodes[id]}</b>
          <small>{captions[id]}</small>
        </span>
      </button>
    );
  }
  return (
    <>
      <div className="schema">
        <div className="legend">{kind}</div>
        <div className="flow">
          {track.map((id, i) => (
            <div key={id} className="flow-step">
              {i > 0 && <ArrowRight className="connector" aria-hidden="true" />}
              {node(id)}
            </div>
          ))}
        </div>
        {branches.length > 0 && (
          <div className="branches">
            {branches.map(([a, b]) => (
              <div className="branch" key={a + "-" + b}>
                {!track.includes(a) &&
                !branches.some((edge) => edge[1] === a) ? (
                  node(a)
                ) : (
                  <span>{nodes[a]}</span>
                )}
                <ArrowRight className="connector" aria-hidden="true" />
                {track.includes(b) ? <span>{nodes[b]}</span> : node(b)}
              </div>
            ))}
          </div>
        )}
      </div>
      <p className="explain" aria-live="polite">
        {active === null ? (
          "Select a component to see its role."
        ) : (
          <>
            <strong>{nodes[active]}</strong> · {notes[active]}
          </>
        )}
      </p>
    </>
  );
}
