import { useEffect, useMemo, useRef, useState, useCallback } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: 1,
    title: "Gravitational Wave Signal Analysis",
    year: "2025",
    category: "Computational Physics",
    icon: "GW",
    color: "#d7a84c",
    tags: ["Python", "NumPy", "SciPy", "Signal Processing"],
    summary:
      "Matched filtering on simulated gravitational-wave signals with PSD estimation inspired by LIGO-style analysis pipelines.",
    impact:
      "Built a cleaner numerical workflow for extracting weak astrophysical signatures from noisy data.",
    link: "#contact",
  },
  {
    id: 2,
    title: "CMB Power Spectrum Visualiser",
    year: "2025",
    category: "Cosmology",
    icon: "CMB",
    color: "#c96a46",
    tags: ["Python", "Matplotlib", "Visualisation"],
    summary:
      "Interactive visual breakdown of spherical harmonics and angular power spectra for Cosmic Microwave Background datasets.",
    impact:
      "Turned abstract cosmology ideas into explorable visuals for teaching and self-study.",
    link: "#research",
  },
  {
    id: 3,
    title: "Schwarzschild Geodesics Simulator",
    year: "2024",
    category: "General Relativity",
    icon: "GR",
    color: "#3ea394",
    tags: ["Python", "ODE Solver", "GR", "Numerics"],
    summary:
      "Numerical integration of timelike and null geodesics around Schwarzschild spacetime, including light bending and photon sphere trajectories.",
    impact:
      "Connected GR equations directly to visual intuition through simulation-driven exploration.",
    link: "#projects",
  },
  {
    id: 4,
    title: "GM Counter Spectral Analysis",
    year: "2024",
    category: "Experimental Physics",
    icon: "GM",
    color: "#8d6cbc",
    tags: ["ROOT", "Statistics", "Calibration"],
    summary:
      "Gamma-ray spectral processing with dead-time correction, Poisson/Gaussian fits, and detector calibration curves.",
    impact:
      "Improved confidence in extracting physical meaning from laboratory detector measurements.",
    link: "#contact",
  },
];

const NOTES = [
  {
    id: 1,
    symbol: "R",
    title: "Raychaudhuri Equation & Focusing Theorem",
    category: "General Relativity",
    date: "March 2025",
    accent: "#d7a84c",
    preview: "The geometric machinery behind geodesic congruence evolution and singularity theorems.",
    description:
      "A compact study note on congruence kinematics, expansion, shear, vorticity, and how energy conditions drive spacetime focusing.",
    equations: [
      "dθ/dτ = -⅓θ² - σ_μν σ^μν + ω_μν ω^μν - R_μν u^μ u^ν",
      "θ = ∇_μ u^μ",
    ],
  },
  {
    id: 2,
    symbol: "Ψ",
    title: "Path Integral Formulation",
    category: "Quantum Mechanics",
    date: "January 2025",
    accent: "#c96a46",
    preview: "From the sum over histories to the stationary-phase recovery of classical mechanics.",
    description:
      "An intuitive note on Feynman's formulation, action functionals, and why classical paths emerge in the small-ℏ limit.",
    equations: [
      "⟨x_f,t_f|x_i,t_i⟩ = ∫𝒟[x(t)] e^{iS[x]/ℏ}",
      "S[x] = ∫_{t_i}^{t_f} ℒ(x,ẋ,t) dt",
    ],
  },
  {
    id: 3,
    symbol: "Ω",
    title: "Dark Matter: Candidates & Evidence",
    category: "Cosmology",
    date: "November 2024",
    accent: "#3ea394",
    preview: "Rotation curves, lensing, structure formation, and the leading particle candidates.",
    description:
      "A concise survey of observational evidence for dark matter and the main frameworks used to interpret it.",
    equations: [
      "ρ(r) = ρ₀ / [(r/r_s)(1 + r/r_s)²]",
      "Ω_DM h² ≈ 0.120",
    ],
  },
  {
    id: 4,
    symbol: "Λ",
    title: "Lie Groups in Physics",
    category: "Mathematical Methods",
    date: "September 2024",
    accent: "#8d6cbc",
    preview: "A bridge from Lie algebras to gauge symmetry in the Standard Model.",
    description:
      "An algebra-first note on commutators, generators, representation theory, and why symmetry organizes modern field theories.",
    equations: [
      "[T_a, T_b] = i f_{abc} T_c",
      "[J_i, J_j] = i ε_{ijk} J_k",
    ],
  },
];

const EXPERIENCE = [
  {
    year: "2023 – Present",
    title: "BS-MS in Physical Sciences",
    place: "IISER Kolkata",
    detail: "Focused on general relativity, cosmology, computation, and mathematical physics.",
    icon: "🎓",
  },
  {
    year: "2024 – Present",
    title: "Computational Project Work",
    place: "Independent Research Portfolio",
    detail: "Built numerical and data-analysis mini-projects around gravity, cosmology, and detector physics.",
    icon: "💻",
  },
  {
    year: "2022 – 2024",
    title: "Workshops & Conferences",
    place: "IIT Kharagpur · IUCAA · IISER Kolkata",
    detail: "Attended advanced sessions on cosmology, black holes, and gravitational waves.",
    icon: "🔭",
  },
];

const TOPICS = ["General Relativity", "Cosmology", "Quantum Mechanics", "Mathematical Physics", "Computational Physics", "Signal Analysis"];

// ─── PARTICLE CANVAS ─────────────────────────────────────────────────────────

function ParticleBackground({ mousePos }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Spawn particles
    const COUNT = 120;
    particlesRef.current = Array.from({ length: COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.8 + 0.4,
      alpha: Math.random() * 0.5 + 0.1,
      pulse: Math.random() * Math.PI * 2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      const mx = mousePos.current.x;
      const my = mousePos.current.y;

      // Draw connections
      const pts = particlesRef.current;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(215,168,76,${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      pts.forEach((p) => {
        p.pulse += 0.018;
        const pulsed = p.alpha + Math.sin(p.pulse) * 0.12;

        // Mouse repulsion
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 0) {
          const force = (120 - dist) / 120;
          p.vx += (dx / dist) * force * 0.18;
          p.vy += (dy / dist) * force * 0.18;
        }

        // Damping
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.x += p.vx;
        p.y += p.vy;

        // Wrap
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        // Color based on proximity to mouse
        const hue = dist < 200 ? "#d7a84c" : "rgba(200,210,230";
        ctx.beginPath();
        if (dist < 200) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = "#d7a84c";
          ctx.fillStyle = `rgba(215,168,76,${Math.min(pulsed * 1.4, 0.9)})`;
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle = `rgba(180,195,220,${pulsed})`;
        }
        ctx.arc(p.x, p.y, p.r + (dist < 200 ? 0.8 : 0), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        opacity: 0.85,
      }}
    />
  );
}

// ─── RIPPLE HOOK ─────────────────────────────────────────────────────────────

function useRipple() {
  const [ripples, setRipples] = useState([]);
  const addRipple = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((r) => [...r, { x, y, id }]);
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 700);
  }, []);
  return [ripples, addRipple];
}

// ─── SCROLL SPY ──────────────────────────────────────────────────────────────

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

// ─── TILT CARD ───────────────────────────────────────────────────────────────

function TiltCard({ children, style, className }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHover(false); }}
      style={{
        ...style,
        transform: hover
          ? `perspective(800px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) scale(1.02)`
          : "perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)",
        transition: "transform 0.18s ease",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}

// ─── ANIMATED COUNTER ────────────────────────────────────────────────────────

function AnimCounter({ to, suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let start = 0;
        const num = parseFloat(to);
        const step = num / 40;
        const t = setInterval(() => {
          start += step;
          if (start >= num) { setVal(to); clearInterval(t); }
          else setVal(Number.isInteger(num) ? Math.floor(start) : start.toFixed(2));
        }, 30);
        obs.disconnect();
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

// ─── ORBIT VISUAL ────────────────────────────────────────────────────────────

function OrbitVisual() {
  const [angle, setAngle] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setAngle((a) => (a + 0.4) % 360), 30);
    return () => clearInterval(t);
  }, []);

  const topics = [
    { label: "GR", radius: 38, speed: 1, color: "#d7a84c" },
    { label: "QM", radius: 52, speed: 0.7, color: "#c96a46" },
    { label: "Cosmo", radius: 68, speed: 0.5, color: "#3ea394" },
    { label: "Math", radius: 85, speed: 0.35, color: "#8d6cbc" },
  ];

  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: "1", maxWidth: 400, margin: "0 auto" }}>
      {/* Rings */}
      {topics.map((t, i) => (
        <div key={i} style={{
          position: "absolute", borderRadius: "50%",
          border: `1px dashed rgba(255,255,255,0.1)`,
          width: `${t.radius * 2}%`, height: `${t.radius * 2}%`,
          top: `${50 - t.radius}%`, left: `${50 - t.radius}%`,
        }} />
      ))}
      {/* Core */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: 18, height: 18, borderRadius: "50%",
        background: "radial-gradient(circle, #ffe7a0, #d7a84c)",
        boxShadow: "0 0 30px #d7a84c, 0 0 60px rgba(215,168,76,0.4)",
      }} />
      {/* Orbiting nodes */}
      {topics.map((t, i) => {
        const a = ((angle * t.speed) % 360) * (Math.PI / 180) + i * 1.2;
        const cx = 50 + t.radius * Math.cos(a);
        const cy = 50 + t.radius * Math.sin(a);
        return (
          <div key={i} style={{
            position: "absolute",
            left: `${cx}%`, top: `${cy}%`,
            transform: "translate(-50%,-50%)",
            padding: "5px 10px", borderRadius: 999,
            border: `1px solid ${t.color}44`,
            background: `${t.color}18`,
            color: t.color, fontSize: 11, fontFamily: "monospace",
            whiteSpace: "nowrap",
            backdropFilter: "blur(8px)",
            boxShadow: `0 0 12px ${t.color}30`,
            zIndex: 2,
          }}>{t.label}</div>
        );
      })}
    </div>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────

function Nav({ active, dark, onToggleTheme, scrollY }) {
  const [open, setOpen] = useState(false);
  const items = ["home", "about", "projects", "research", "contact"];
  const scrolled = scrollY > 40;

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      transition: "background 0.3s, box-shadow 0.3s",
      background: scrolled ? "rgba(48, 149, 238, 0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
    }}>
      <div style={{ maxWidth: "100%", margin: "0 auto", padding: "0 32px", minHeight: 72, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <button onClick={() => go("home")} style={{ display: "flex", alignItems: "center", gap: 14, background: "none", border: 0, color: "var(--text)", cursor: "pointer", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 14 }}>
          <span style={{ width: 40, height: 40, borderRadius: "50%", display: "grid", placeItems: "center", border: "1px solid rgba(215,168,76,0.4)", background: "rgba(215,168,76,0.1)", color: "#d7a84c", fontSize: 13, fontWeight: 700 }}>HS</span>
          Harshaad
        </button>

        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {items.map((item) => (
            <button key={item} onClick={() => go(item)} style={{
              background: "none", border: 0, cursor: "pointer", fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase",
              color: active === item ? "#d7a84c" : "rgba(180,190,210,0.7)",
              fontWeight: active === item ? 700 : 400,
              transition: "color 0.2s",
              borderBottom: active === item ? "1px solid #d7a84c" : "1px solid transparent",
              paddingBottom: 2,
            }}>{item}</button>
          ))}
          <button onClick={onToggleTheme} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 999, padding: "6px 16px", color: "var(--muted)", cursor: "pointer", fontSize: 12 }}>
            {dark ? "☀ Light" : "☾ Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
}

// ─── PROJECT CARD ────────────────────────────────────────────────────────────

function ProjectCard({ project, index }) {
  const [ripples, addRipple] = useRipple();
  const [expanded, setExpanded] = useState(false);

  return (
    <TiltCard
      className="glass-card project-card"
      style={{ cursor: "pointer", animationDelay: `${index * 0.08}s` }}
    >
      <div onClick={(e) => { addRipple(e); setExpanded((x) => !x); }} style={{ position: "relative", padding: 28, overflow: "hidden" }}>
        {ripples.map((r) => (
          <span key={r.id} style={{
            position: "absolute", left: r.x, top: r.y,
            width: 0, height: 0, borderRadius: "50%",
            background: `${project.color}33`,
            animation: "rippleAnim 0.7s ease-out forwards",
            pointerEvents: "none", transform: "translate(-50%,-50%)",
          }} />
        ))}

        {/* Glow orb */}
        <div style={{ position: "absolute", right: -40, top: -40, width: 180, height: 180, borderRadius: "50%", background: `radial-gradient(circle, ${project.color}20, transparent 70%)`, pointerEvents: "none" }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div>
            <div style={{ fontFamily: "monospace", fontSize: 28, fontWeight: 700, color: project.color, letterSpacing: 2 }}>{project.icon}</div>
            <div style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: project.color, marginTop: 4, opacity: 0.8 }}>{project.category}</div>
          </div>
          <span style={{ padding: "6px 14px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.1)", fontSize: 12, color: "var(--muted)" }}>{project.year}</span>
        </div>

        <h3 style={{ margin: "0 0 10px", fontSize: 22, lineHeight: 1.2 }}>{project.title}</h3>
        <p style={{ margin: 0, color: "var(--muted)", fontSize: 14, lineHeight: 1.7 }}>{project.summary}</p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
          {project.tags.map((tag) => (
            <span key={tag} style={{ fontSize: 12, color: "var(--muted)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 999, padding: "4px 10px" }}>{tag}</span>
          ))}
        </div>

        {/* Expanded */}
        <div style={{ overflow: "hidden", maxHeight: expanded ? 200 : 0, transition: "max-height 0.4s ease", marginTop: expanded ? 16 : 0 }}>
          <div style={{ padding: "16px", borderRadius: 14, background: `${project.color}10`, border: `1px solid ${project.color}25` }}>
            <div style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: project.color, marginBottom: 8 }}>Impact</div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: "var(--text)" }}>{project.impact}</p>
          </div>
        </div>

        <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: project.color }}>
          <span>{expanded ? "▲ Collapse" : "▼ Show Impact"}</span>
        </div>
      </div>
    </TiltCard>
  );
}

// ─── NOTE MODAL ──────────────────────────────────────────────────────────────

function NoteModal({ note, onClose }) {
  useEffect(() => {
    const fn = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onClose]);

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(2,6,12,0.75)", backdropFilter: "blur(16px)",
      display: "grid", placeItems: "center", padding: 24, zIndex: 200, animation: "fadeIn 0.2s ease",
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: "min(820px,100%)", maxHeight: "85vh", overflow: "auto", padding: 36,
        borderRadius: 28, border: "1px solid rgba(255,255,255,0.1)",
        background: "rgba(12,20,32,0.98)", boxShadow: `0 0 80px ${note.accent}20, 0 40px 80px rgba(0,0,0,0.6)`,
        animation: "slideUp 0.3s ease",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <span style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: note.accent }}>{note.category}</span>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 999, padding: "6px 16px", color: "var(--muted)", cursor: "pointer" }}>✕ Close</button>
        </div>

        <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 20 }}>
          <div style={{ fontFamily: "serif", fontSize: 72, color: note.accent, lineHeight: 1, filter: `drop-shadow(0 0 20px ${note.accent}60)` }}>{note.symbol}</div>
          <div>
            <h2 style={{ margin: "0 0 8px", fontSize: "clamp(24px,4vw,38px)" }}>{note.title}</h2>
            <div style={{ fontSize: 11, fontFamily: "monospace", color: "var(--soft)", letterSpacing: "0.1em" }}>{note.date}</div>
          </div>
        </div>

        <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: 24 }}>{note.description}</p>

        <div style={{ display: "grid", gap: 12 }}>
          {note.equations.map((eq, i) => (
            <div key={i} style={{
              fontFamily: "monospace", padding: "16px 20px", borderRadius: 14,
              background: "rgba(255,255,255,0.03)", border: `1px solid ${note.accent}30`,
              color: note.accent, fontSize: 15, overflowX: "auto",
              boxShadow: `inset 0 1px 0 ${note.accent}20`,
            }}>{eq}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PROGRESS BAR ────────────────────────────────────────────────────────────

function SkillBar({ label, value, color = "#d7a84c" }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setWidth(value); obs.disconnect(); }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div ref={ref} style={{ padding: "18px 20px", borderRadius: 16, border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <strong style={{ fontSize: 14 }}>{label}</strong>
        <span style={{ fontFamily: "monospace", fontSize: 12, color: "var(--soft)" }}>{value}%</span>
      </div>
      <div style={{ height: 6, borderRadius: 999, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
        <div style={{ height: "100%", borderRadius: 999, width: `${width}%`, transition: "width 1.2s cubic-bezier(0.22,1,0.36,1)", background: `linear-gradient(90deg, ${color}, #3ea394)` }} />
      </div>
    </div>
  );
}

// ─── CONTACT FORM ────────────────────────────────────────────────────────────

function ContactForm({ copied, onCopy }) {
  const [vals, setVals] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const send = () => {
    const s = encodeURIComponent(`Portfolio inquiry from ${vals.name}`);
    const b = encodeURIComponent(`Name: ${vals.name}\nEmail: ${vals.email}\n\n${vals.message}`);
    window.location.href = `mailto:hs23ms194@iiserkol.ac.in?subject=${s}&body=${b}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div style={{ display: "grid", gap: 14 }}>
      {["name", "email"].map((f) => (
        <input key={f} placeholder={f === "name" ? "Your name" : "Your email"} type={f} value={vals[f]}
          onChange={(e) => setVals((v) => ({ ...v, [f]: e.target.value }))}
          style={{ width: "100%", borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)", color: "var(--text)", padding: "13px 16px", outline: "none", fontSize: 14, boxSizing: "border-box", transition: "border-color 0.2s" }}
          onFocus={(e) => e.target.style.borderColor = "rgba(215,168,76,0.5)"}
          onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
        />
      ))}
      <textarea placeholder="What would you like to discuss?" rows={5} value={vals.message}
        onChange={(e) => setVals((v) => ({ ...v, message: e.target.value }))}
        style={{ width: "100%", borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)", color: "var(--text)", padding: "13px 16px", outline: "none", resize: "vertical", fontSize: 14, boxSizing: "border-box" }}
        onFocus={(e) => e.target.style.borderColor = "rgba(215,168,76,0.5)"}
        onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
      />
      <button onClick={send} style={{
        padding: "14px 24px", borderRadius: 999, border: "none", cursor: "pointer", fontWeight: 700, fontSize: 14,
        background: sent ? "#3ea394" : "linear-gradient(135deg,#d7a84c,#e8c070)", color: "#081019",
        transition: "all 0.3s", transform: sent ? "scale(0.98)" : "scale(1)",
      }}>
        {sent ? "✓ Mail Draft Opened" : "Open Mail Draft →"}
      </button>
    </div>
  );
}

// ─── GLOBAL STYLES ───────────────────────────────────────────────────────────

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  :root {
    --bg: #071018;
    --bg-deep: #03080f;
    --panel: rgba(12,20,32,0.72);
    --panel-strong: rgba(14,24,38,0.94);
    --border: rgba(255,255,255,0.07);
    --text: #eeeae1;
    --muted: #96a6bc;
    --soft: #667080;
    --accent: #d7a84c;
    --accent-2: #3ea394;
    --accent-3: #c96a46;
  }
  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--bg-deep);
    color: var(--text);
    overflow-x: hidden;
  }
  .glass-card {
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 24px;
    backdrop-filter: blur(20px);
    box-shadow: 0 20px 60px rgba(0,0,0,0.25);
  }
  .project-card { transition: box-shadow 0.2s; }
  .project-card:hover { box-shadow: 0 30px 80px rgba(0,0,0,0.35); }
  section { position: relative; z-index: 1; }
  @keyframes rippleAnim {
    from { width: 0; height: 0; opacity: 1; }
    to { width: 400px; height: 400px; opacity: 0; }
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes slideUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  .fade-in { animation: fadeIn 0.6s ease both; }
  .float { animation: float 6s ease-in-out infinite; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(215,168,76,0.3); border-radius: 3px; }
`;

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [dark] = useState(true);
  const [filter, setFilter] = useState("All");
  const [selectedNote, setSelectedNote] = useState(null);
  const [copied, setCopied] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const mousePos = useRef({ x: -999, y: -999 });
  const active = useScrollSpy(["home", "about", "projects", "research", "contact"]);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    const onMouse = (e) => { mousePos.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("scroll", onScroll);
    window.addEventListener("mousemove", onMouse);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("mousemove", onMouse); };
  }, []);

  const categories = useMemo(() => ["All", ...new Set(PROJECTS.map((p) => p.category))], []);
  const filtered = useMemo(() => filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter), [filter]);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText("hs23ms194@iiserkol.ac.in"); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { }
  };

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const PW = "100%";
  const pad = "0 clamp(20px,5vw,72px)";

  return (
    <div style={{ minHeight: "100vh", position: "relative", isolation: "isolate" }}>
      <style>{CSS}</style>
      <ParticleBackground mousePos={mousePos} />

      {/* Gradient mesh background */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 80% 50% at 20% 10%, rgba(215,168,76,0.07) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 30%, rgba(62,163,148,0.06) 0%, transparent 50%), radial-gradient(ellipse 50% 60% at 50% 90%, rgba(201,106,70,0.05) 0%, transparent 50%)" }} />

      <Nav active={active} dark={dark} onToggleTheme={() => {}} scrollY={scrollY} />

      {/* ── HERO ── */}
      <section id="home" style={{ minHeight: "100vh", display: "grid", alignItems: "center", padding: "120px 0 80px" }}>
        <div style={{ width: PW, padding: pad, display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 60, alignItems: "center" }}>
          <div className="fade-in">
            <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d7a84c", marginBottom: 18 }}>
              ◈ BS-MS Physical Sciences · IISER Kolkata
            </div>
            <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(60px,9vw,120px)", lineHeight: 0.92, letterSpacing: "-0.02em", marginBottom: 24 }}>
              Harshaad{" "}
              <em style={{ color: "#d7a84c", fontStyle: "italic", display: "block", backgroundImage: "linear-gradient(135deg,#d7a84c,#e8c488,#c96a46)", backgroundSize: "200%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "gradientShift 4s ease infinite" }}>Shukoor</em>
            </h1>
            <p style={{ fontSize: "clamp(16px,1.8vw,20px)", lineHeight: 1.8, color: "var(--muted)", maxWidth: 560, marginBottom: 36 }}>
              Building physics-driven computational work around spacetime, cosmology, and mathematical structure—turned into simulations, notes, and clear visual explanations.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 28 }}>
              <button onClick={() => go("projects")} style={{ padding: "13px 28px", borderRadius: 999, border: "none", background: "linear-gradient(135deg,#d7a84c,#e8c070)", color: "#071018", fontWeight: 700, cursor: "pointer", fontSize: 14, boxShadow: "0 8px 30px rgba(215,168,76,0.3)", transition: "transform 0.2s,box-shadow 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 14px 40px rgba(215,168,76,0.4)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 8px 30px rgba(215,168,76,0.3)"; }}>
                View Projects ↗
              </button>
              <button onClick={() => go("research")} style={{ padding: "13px 28px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.04)", color: "var(--text)", cursor: "pointer", fontSize: 14, transition: "all 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(215,168,76,0.4)"; e.currentTarget.style.background = "rgba(215,168,76,0.08)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}>
                Read Notes
              </button>
              <button onClick={copyEmail} style={{ padding: "13px 24px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: copied ? "#3ea394" : "var(--muted)", cursor: "pointer", fontSize: 14, transition: "color 0.3s" }}>
                {copied ? "✓ Copied" : "⊕ Copy Email"}
              </button>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {TOPICS.map((t) => (
                <span key={t} style={{ padding: "7px 14px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.08)", fontSize: 12, color: "var(--muted)", background: "rgba(255,255,255,0.02)" }}>{t}</span>
              ))}
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginTop: 44 }}>
              {[["8.13", "CGPA / 10"], ["4+", "Notes"], ["4", "Projects"], ["3+", "Workshops"]].map(([v, l]) => (
                <div key={l} style={{ padding: "20px 16px", borderRadius: 18, border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.03)", textAlign: "center" }}>
                  <div style={{ fontFamily: "Playfair Display,serif", fontSize: "clamp(28px,3vw,42px)", color: "#d7a84c", lineHeight: 1 }}>
                    <AnimCounter to={v.replace("+", "")} suffix={v.includes("+") ? "+" : ""} />
                  </div>
                  <div style={{ fontFamily: "JetBrains Mono,monospace", fontSize: 10, color: "var(--soft)", marginTop: 6, letterSpacing: "0.1em", textTransform: "uppercase" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Orbit panel */}
          <div className="float glass-card" style={{ padding: 32, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 70% 70%, rgba(215,168,76,0.06), transparent 60%)", pointerEvents: "none" }} />
            <OrbitVisual />
            <div style={{ marginTop: 24, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 20 }}>
              <div style={{ fontFamily: "JetBrains Mono,monospace", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "#d7a84c", marginBottom: 10 }}>Current Direction</div>
              <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.75, margin: 0 }}>
                Exploring gravity, black hole physics, detector analysis, and numerical methods bridging elegant theory with computable models.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: "96px 0" }}>
        <div style={{ width: PW, padding: pad }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16, alignItems: "end" }}>
            <div>
              <div style={{ fontFamily: "JetBrains Mono,monospace", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d7a84c", marginBottom: 14 }}>About</div>
              <h2 style={{ fontFamily: "Playfair Display,serif", fontSize: "clamp(38px,6vw,70px)", lineHeight: 0.95 }}>Physics, code, and <em style={{ color: "#d7a84c" }}>clean thinking</em></h2>
            </div>
            <p style={{ color: "var(--muted)", lineHeight: 1.85, fontSize: 15 }}>
              This portfolio captures a physics student's journey through theory, simulation, and mathematical exploration—built to show work, not just list it.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
            <div className="glass-card" style={{ padding: 32 }}>
              <h3 style={{ fontFamily: "Playfair Display,serif", fontSize: 28, marginBottom: 16 }}>Profile Snapshot</h3>
              <p style={{ color: "var(--muted)", lineHeight: 1.85, marginBottom: 14, fontSize: 14 }}>Especially interested in general relativity, cosmology, and the mathematical structure of modern physics—starting with equations, then pushing into code, simulation, and visual understanding.</p>
              <p style={{ color: "var(--muted)", lineHeight: 1.85, fontSize: 14, margin: 0 }}>On the experimental side: spectroscopy, interferometry, and detector-based lab analysis. On the computational side: Python, scientific libraries, numerical solvers, and plotting workflows.</p>
            </div>
            <div className="glass-card" style={{ padding: 32 }}>
              <h3 style={{ fontFamily: "Playfair Display,serif", fontSize: 28, marginBottom: 16 }}>Experience</h3>
              <div style={{ display: "grid", gap: 14 }}>
                {EXPERIENCE.map((e) => (
                  <div key={e.title} style={{ padding: "16px 18px", borderRadius: 16, border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", display: "flex", gap: 14 }}>
                    <div style={{ fontSize: 22 }}>{e.icon}</div>
                    <div>
                      <div style={{ fontFamily: "JetBrains Mono,monospace", fontSize: 10, color: "#d7a84c", letterSpacing: "0.1em", marginBottom: 4 }}>{e.year}</div>
                      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{e.title}</div>
                      <div style={{ fontSize: 12, color: "#3ea394", marginBottom: 4 }}>{e.place}</div>
                      <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.6 }}>{e.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: 32 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24, alignItems: "end" }}>
              <div>
                <div style={{ fontFamily: "JetBrains Mono,monospace", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "#d7a84c", marginBottom: 10 }}>Capabilities</div>
                <h3 style={{ fontFamily: "Playfair Display,serif", fontSize: "clamp(28px,4vw,44px)", lineHeight: 1 }}>Technical <em style={{ color: "#d7a84c" }}>strengths</em></h3>
              </div>
              <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.75, margin: 0 }}>Areas actively developed across coursework, projects, and self-directed study.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
              {[["General Relativity", 82, "#d7a84c"], ["Quantum Mechanics", 78, "#c96a46"], ["Python & Scientific Computing", 86, "#3ea394"], ["Mathematical Methods", 80, "#8d6cbc"]].map(([l, v, c]) => (
                <SkillBar key={l} label={l} value={v} color={c} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ padding: "96px 0" }}>
        <div style={{ width: PW, padding: pad }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32, alignItems: "end" }}>
            <div>
              <div style={{ fontFamily: "JetBrains Mono,monospace", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d7a84c", marginBottom: 14 }}>Projects</div>
              <h2 style={{ fontFamily: "Playfair Display,serif", fontSize: "clamp(38px,6vw,70px)", lineHeight: 0.95 }}>Selected <em style={{ color: "#d7a84c" }}>research builds</em></h2>
            </div>
            <p style={{ color: "var(--muted)", lineHeight: 1.85, fontSize: 15 }}>Click any card to reveal impact. Filter by research area using the tabs below.</p>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
            {categories.map((c) => (
              <button key={c} onClick={() => setFilter(c)} style={{
                padding: "9px 18px", borderRadius: 999, border: "1px solid",
                borderColor: filter === c ? "transparent" : "rgba(255,255,255,0.1)",
                background: filter === c ? "#d7a84c" : "transparent",
                color: filter === c ? "#071018" : "var(--muted)",
                fontWeight: filter === c ? 700 : 400, cursor: "pointer", fontSize: 13,
                transition: "all 0.2s",
              }}>{c}</button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18 }}>
            {filtered.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── RESEARCH NOTES ── */}
      <section id="research" style={{ padding: "96px 0" }}>
        <div style={{ width: PW, padding: pad }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32, alignItems: "end" }}>
            <div>
              <div style={{ fontFamily: "JetBrains Mono,monospace", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d7a84c", marginBottom: 14 }}>Research Notes</div>
              <h2 style={{ fontFamily: "Playfair Display,serif", fontSize: "clamp(38px,6vw,70px)", lineHeight: 0.95 }}>Notes that make <em style={{ color: "#d7a84c" }}>math visible</em></h2>
            </div>
            <p style={{ color: "var(--muted)", lineHeight: 1.85, fontSize: 15 }}>Click any note to expand equations and full descriptions in a focused reading mode.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18 }}>
            {NOTES.map((note) => (
              <TiltCard key={note.id} className="glass-card" style={{ cursor: "pointer" }}>
                <button onClick={() => setSelectedNote(note)} style={{ all: "unset", display: "block", width: "100%", padding: 28, borderRadius: 24, textAlign: "left" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <div style={{ fontFamily: "Playfair Display,serif", fontSize: 64, color: note.accent, lineHeight: 1, filter: `drop-shadow(0 0 15px ${note.accent}50)` }}>{note.symbol}</div>
                    <span style={{ padding: "6px 14px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.1)", fontSize: 11, color: "var(--muted)" }}>{note.date}</span>
                  </div>
                  <div style={{ fontFamily: "JetBrains Mono,monospace", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: note.accent, marginBottom: 10 }}>{note.category}</div>
                  <h3 style={{ fontFamily: "Playfair Display,serif", fontSize: 26, marginBottom: 10, lineHeight: 1.2 }}>{note.title}</h3>
                  <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7, margin: "0 0 18px" }}>{note.preview}</p>
                  <span style={{ fontSize: 13, color: note.accent, borderBottom: `1px solid ${note.accent}40` }}>Open Note →</span>
                </button>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "96px 0 120px" }}>
        <div style={{ width: PW, padding: pad }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32, alignItems: "end" }}>
            <div>
              <div style={{ fontFamily: "JetBrains Mono,monospace", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d7a84c", marginBottom: 14 }}>Contact</div>
              <h2 style={{ fontFamily: "Playfair Display,serif", fontSize: "clamp(38px,6vw,70px)", lineHeight: 0.95 }}>Available for <em style={{ color: "#d7a84c" }}>research conversations</em></h2>
            </div>
            <p style={{ color: "var(--muted)", lineHeight: 1.85, fontSize: 15 }}>Interested in computational physics, theory-heavy projects, or academic collaboration? Let's talk.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            <div className="glass-card" style={{ padding: 32 }}>
              <h3 style={{ fontFamily: "Playfair Display,serif", fontSize: 28, marginBottom: 14 }}>Contact Details</h3>
              <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.75, marginBottom: 22 }}>If you're interested in theory-heavy projects or academic collaboration, feel free to reach out.</p>
              <div style={{ display: "grid", gap: 0 }}>
                {[["Email", "hs23ms194@iiserkol.ac.in"], ["Phone", "+91 999 234 6272"], ["GitHub", "github.com/HarshaadShuk"], ["Location", "IISER Kolkata, India"]].map(([l, v], i, arr) => (
                  <div key={l} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "13px 0", borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                    <span style={{ fontFamily: "JetBrains Mono,monospace", fontSize: 10, color: "var(--soft)", letterSpacing: "0.1em", textTransform: "uppercase", alignSelf: "center" }}>{l}</span>
                    <span style={{ fontSize: 13, color: "var(--text)" }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                <button onClick={copyEmail} style={{ flex: 1, padding: "12px 0", borderRadius: 999, border: "none", background: copied ? "#3ea394" : "linear-gradient(135deg,#d7a84c,#e8c070)", color: "#071018", fontWeight: 700, cursor: "pointer", fontSize: 13, transition: "all 0.3s" }}>
                  {copied ? "✓ Copied" : "Copy Email"}
                </button>
                <a href="https://github.com/HarshaadShuk" style={{ flex: 1, padding: "12px 0", borderRadius: 999, border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "var(--text)", cursor: "pointer", fontSize: 13, textAlign: "center", transition: "all 0.2s", display: "block" }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(215,168,76,0.4)"}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"}>
                  GitHub ↗
                </a>
              </div>
            </div>

            <div className="glass-card" style={{ padding: 32 }}>
              <h3 style={{ fontFamily: "Playfair Display,serif", fontSize: 28, marginBottom: 20 }}>Send a Message</h3>
              <ContactForm copied={copied} onCopy={copyEmail} />
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "28px 0", position: "relative", zIndex: 1 }}>
        <div style={{ width: PW, padding: pad, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ color: "var(--soft)", fontSize: 13 }}>Harshaad Shukoor · Physics Portfolio</span>
          <span style={{ fontFamily: "JetBrains Mono,monospace", fontSize: 11, color: "var(--soft)", letterSpacing: "0.08em" }}>React · Full-width · Interactive</span>
        </div>
      </footer>

      {selectedNote && <NoteModal note={selectedNote} onClose={() => setSelectedNote(null)} />}
    </div>
  );
}