import { useState, useRef } from "react";
import ShapeGrid from "./components/ShapeGrid";
import TargetCursor from "./components/TargetCursor";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import { PROJECTS_DATA } from "./data/projects";

const HERO_ROLES = [
  "Software Engineer",
  "Full-Stack Developer",
  "Open Source Contributor",
];

const INSPECTOR_TABS = [
  { id: "profile", label: "profile.ts" },
  { id: "projects", label: "projects.json" },
  { id: "stack", label: "stack.yml" },
];

const HERO_STACK_GROUPS = [
  { key: "languages", values: ["Python", "JavaScript", "Go"] },
  { key: "frontend", values: ["React", "Next.js", "Tailwind CSS", "Electron.js"] },
  { key: "backend & data", values: ["Node.js", "PostgreSQL", "MongoDB"] },
  { key: "tools & fundamentals", values: ["Docker", "Git", "GitHub", "n8n", "DSA"] },
];

function scrollToSection(id) {
  const element = document.getElementById(id);
  if (!element) return;
  const prefersReducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  element.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });
}

function HeroInspector() {
  const [activeTab, setActiveTab] = useState("profile");
  const panelRef = useRef(null);
  const tabRefs = useRef([]);

  const handlePointerMove = (event) => {
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % INSPECTOR_TABS.length;
    else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + INSPECTOR_TABS.length) % INSPECTOR_TABS.length;
    } else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = INSPECTOR_TABS.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = INSPECTOR_TABS[nextIndex];
      setActiveTab(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="hero-panel-frame hero-enter hero-enter-panel">
      <span className="hero-corner hero-corner--tl" aria-hidden="true" />
      <span className="hero-corner hero-corner--tr" aria-hidden="true" />
      <span className="hero-corner hero-corner--bl" aria-hidden="true" />
      <span className="hero-corner hero-corner--br" aria-hidden="true" />

      <div
        ref={panelRef}
        className="hero-panel"
        onPointerMove={handlePointerMove}
      >
        <div className="hero-panel-header">
          <div className="hero-panel-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="hero-panel-tabs" role="tablist" aria-label="Developer profile views">
            {INSPECTOR_TABS.map((tab, index) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={`hero-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`hero-tabpanel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  className={`cursor-target hero-panel-tab${isSelected ? " is-active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="hero-panel-body">
          {activeTab === "profile" && (
            <div
              key="profile"
              id="hero-tabpanel-profile"
              role="tabpanel"
              aria-labelledby="hero-tab-profile"
              className="hero-panel-view"
            >
              <pre className="hero-code" aria-label="Kanika Sharma profile summary">
                <code>
                  <span className="hero-code-line">
                    <span className="hero-ln">1</span>
                    <span>
                      <span className="tok-kw">const</span>{" "}
                      <span className="tok-id">engineer</span>{" "}
                      <span className="tok-punc">=</span>{" "}
                      <span className="tok-punc">{"{"}</span>
                    </span>
                  </span>
                  <span className="hero-code-line">
                    <span className="hero-ln">2</span>
                    <span>
                      {"  "}
                      <span className="tok-prop">name</span>
                      <span className="tok-punc">:</span>{" "}
                      <span className="tok-str">&quot;Kanika Sharma&quot;</span>
                      <span className="tok-punc">,</span>
                    </span>
                  </span>
                  <span className="hero-code-line">
                    <span className="hero-ln">3</span>
                    <span>
                      {"  "}
                      <span className="tok-prop">study</span>
                      <span className="tok-punc">:</span>{" "}
                      <span className="tok-str">&quot;Computer Science (AI/ML)&quot;</span>
                      <span className="tok-punc">,</span>
                    </span>
                  </span>
                  <span className="hero-code-line">
                    <span className="hero-ln">4</span>
                    <span>
                      {"  "}
                      <span className="tok-prop">focus</span>
                      <span className="tok-punc">:</span>{" "}
                      <span className="tok-punc">[</span>
                    </span>
                  </span>
                  <span className="hero-code-line">
                    <span className="hero-ln">5</span>
                    <span>
                      {"    "}
                      <span className="tok-str">&quot;Full-Stack Systems&quot;</span>
                      <span className="tok-punc">,</span>
                    </span>
                  </span>
                  <span className="hero-code-line">
                    <span className="hero-ln">6</span>
                    <span>
                      {"    "}
                      <span className="tok-str">&quot;AI / ML Engineering&quot;</span>
                      <span className="tok-punc">,</span>
                    </span>
                  </span>
                  <span className="hero-code-line">
                    <span className="hero-ln">7</span>
                    <span>
                      {"    "}
                      <span className="tok-str">&quot;Open Source&quot;</span>
                    </span>
                  </span>
                  <span className="hero-code-line">
                    <span className="hero-ln">8</span>
                    <span>
                      {"  "}
                      <span className="tok-punc">],</span>
                    </span>
                  </span>
                  <span className="hero-code-line">
                    <span className="hero-ln">9</span>
                    <span>
                      {"  "}
                      <span className="tok-prop">core</span>
                      <span className="tok-punc">:</span>{" "}
                      <span className="tok-str">&quot;Python · Go · React&quot;</span>
                    </span>
                  </span>
                  <span className="hero-code-line">
                    <span className="hero-ln">10</span>
                    <span>
                      <span className="tok-punc">{"};"}</span>
                    </span>
                  </span>
                </code>
              </pre>
            </div>
          )}

          {activeTab === "projects" && (
            <div
              key="projects"
              id="hero-tabpanel-projects"
              role="tabpanel"
              aria-labelledby="hero-tab-projects"
              className="hero-panel-view hero-project-list"
            >
              {PROJECTS_DATA.map((project) => (
                <a
                  key={project.id}
                  href="#projects"
                  className="cursor-target hero-project-row"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection("projects");
                  }}
                >
                  <div>
                    <span className="hero-project-title">{project.title}</span>
                    <span className="hero-project-sub">{project.subtitle}</span>
                    <div className="hero-project-tags">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span key={tech.name} className="hero-project-tag">
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>
                  <svg
                    className="hero-project-arrow"
                    viewBox="0 0 16 16"
                    width="14"
                    height="14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              ))}
            </div>
          )}

          {activeTab === "stack" && (
            <div
              key="stack"
              id="hero-tabpanel-stack"
              role="tabpanel"
              aria-labelledby="hero-tab-stack"
              className="hero-panel-view hero-stack-groups"
            >
              {HERO_STACK_GROUPS.map((group) => (
                <div key={group.key} className="hero-stack-group">
                  <span className="hero-stack-key">{group.key}:</span>
                  <div className="hero-stack-values">
                    {group.values.map((item) => (
                      <span key={item} className="hero-stack-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="hero-panel-footer">
          <span className="hero-panel-footer-branch">
            <span className="hero-panel-footer-dot" aria-hidden="true" />
            <span>kanika/portfolio</span>
          </span>
          <span>CS · AI/ML</span>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#000", position: "relative" }}>
      <Navbar />
      <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn hoverDuration={0.2} />

      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          background: "#000",
          pointerEvents: "none",
        }}
      >
        <ShapeGrid
          speed={0.28}
          squareSize={52}
          direction="diagonal"
          borderColor="rgba(148, 163, 184, 0.08)"
          hoverFillColor="rgba(147, 180, 255, 0.08)"
          shape="square"
          hoverTrailAmount={12}
        />
      </div>

      <section id="about" className="hero-root" aria-labelledby="hero-title">
        <div className="hero-backdrop" aria-hidden="true">
          <div className="hero-glow-primary" />
          <div className="hero-glow-secondary" />
          <div className="hero-dot-grid" />
          <div className="hero-noise" />
          <div className="hero-bottom-fade" />
        </div>

        <div className="hero-shell">
          <main className="hero-grid">
            <div className="hero-content">
              <div className="hero-status-line hero-enter hero-enter-1">
                <span className="hero-status-dot" aria-hidden="true" />
                <span>CS · AI/ML</span>
                <span className="hero-status-sep" aria-hidden="true">/</span>
                <span>Open Source</span>
              </div>

              <p className="hero-greeting hero-enter hero-enter-2">
                Hello, I&apos;m
              </p>

              <h1 id="hero-title" className="hero-title hero-enter hero-enter-2">
                Kanika Sharma
              </h1>

              <p className="hero-headline hero-enter hero-enter-3">
                Engineering{" "}
                <span className="hero-headline-accent">intelligent, reliable software</span>{" "}
                from interface to backend.
              </p>

              <p className="hero-description hero-enter hero-enter-4">
                Computer Science student specializing in AI/ML and active software developer. I
                design and build reliable, production-quality software—from interactive user
                interfaces to scalable backend systems.
              </p>

              <ul className="hero-roles hero-enter hero-enter-4" aria-label="Core roles">
                {HERO_ROLES.map((role) => (
                  <li key={role} className="hero-role-item">
                    <span className="hero-role-tick" aria-hidden="true" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>

              <div className="hero-actions hero-enter hero-enter-5">
                <button
                  type="button"
                  className="cursor-target hero-btn-primary"
                  onClick={() => scrollToSection("projects")}
                >
                  <span>View Projects</span>
                  <svg
                    className="hero-btn-arrow"
                    viewBox="0 0 16 16"
                    width="15"
                    height="15"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.25 8h9.5M8.75 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  className="cursor-target hero-btn-secondary"
                  onClick={() => scrollToSection("contact")}
                >
                  <span>Get in Touch</span>
                  <svg
                    className="hero-btn-arrow"
                    viewBox="0 0 16 16"
                    width="14"
                    height="14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              <dl className="hero-meta-strip hero-enter hero-enter-6">
                <div className="hero-meta-item">
                  <dt className="hero-meta-label">Specialization</dt>
                  <dd className="hero-meta-value">AI/ML &amp; Systems</dd>
                </div>
                <div className="hero-meta-item">
                  <dt className="hero-meta-label">Core Stack</dt>
                  <dd className="hero-meta-value">Python · Go · React</dd>
                </div>
                <div className="hero-meta-item">
                  <dt className="hero-meta-label">Community</dt>
                  <dd className="hero-meta-value">Open Source</dd>
                </div>
              </dl>
            </div>

            <aside className="hero-visual" aria-label="Interactive developer profile preview">
              <HeroInspector />
            </aside>
          </main>

          <div className="hero-scroll-row hero-enter hero-enter-6">
            <button
              type="button"
              className="cursor-target hero-scroll-cue"
              onClick={() => scrollToSection("projects")}
              aria-label="Scroll to Projects section"
            >
              <span>Explore work</span>
              <svg
                className="hero-scroll-icon"
                viewBox="0 0 16 16"
                width="13"
                height="13"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 3.25v9.5M4.5 9.25 8 12.75l3.5-3.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <Projects />

      <div id="experience" style={{ paddingTop: "20px" }} />

      <TechStack />

      <Contact />
    </div>
  );
}

export default App;
