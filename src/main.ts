import "./simple.css";
import { DOMAINS, PROFILE_CONFIG as P } from "./data/profile";
import { PROJECTS } from "./data/projects";
import { SKILLS } from "./data/skills";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const arrow = `<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;
const ext = (href: string, label: string, cls = "lnk") =>
  `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener"><span>${esc(label)}</span>${arrow}</a>`;
const url = (s: string) => (s.startsWith("http") ? s : `https://${s}`);

// Which metric each project shows on the departures board (default: first).
const KEY: Record<string, number> = { dex: 3, "smart-mcq": 1 };

const field = (k: string, v: string) => `<div class="field"><span>${k}</span><strong>${esc(v)}</strong></div>`;

const flap = (v: string) => `<span class="flap" aria-hidden="true">${esc(v)}</span><span class="sr">${esc(v)}</span>`;

const row = (p: (typeof PROJECTS)[number]) => {
  const [name, sub = ""] = p.title.split(" — ");
  const m = p.metrics[KEY[p.id] ?? 0];
  return `<details class="svc">
    <summary>
      <span class="no">${esc(p.dexCode.replace("#", ""))}</span>
      <span class="name"><span class="t">${esc(name)}</span><span class="s">${esc(sub)}</span></span>
      <span class="via">${p.stack.slice(0, 3).map(esc).join(" · ")}</span>
      <span class="fig">${flap(m.value)}<span class="s">${esc(m.label)}</span></span>
      <span class="more" aria-hidden="true"></span>
    </summary>
    <div class="body">
      <p>${esc(p.summary)}</p>
      <ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
      <dl>${p.metrics.map((x) => `<div><dt>${esc(x.label)}</dt><dd>${esc(x.value)}</dd></div>`).join("")}</dl>
      <p class="acts">${ext(p.repoUrl, "Repository", "btn")}${p.demoUrl ? ext(p.demoUrl, "Live demo", "btn ghost") : ""}</p>
    </div>
  </details>`;
};

document.querySelector("#app")!.innerHTML = `
<header class="top wrap">
  <a class="brand" href="#main">${esc(P.displayName)}</a>
  <nav aria-label="Sections"><a href="#departures">Projects</a><a href="#route">Skills</a><a href="#contact">Contact</a></nav>
</header>
<main id="main" tabindex="-1">
  <section class="ticket wrap" aria-labelledby="who">
    <div class="tmain">
      <h1 id="who">${esc(P.displayName).replace(" ", "<br>")}</h1>
      <p class="lead">${esc(P.aboutLead)}</p>
      <p class="acts"><a class="btn" href="#departures">View departures</a>${ext(url(P.github), P.github.replace("github.com/", "GitHub / "), "btn ghost")}</p>
    </div>
    <aside class="stub" aria-label="Details">
      ${field("From", P.university)}
      ${field("To", "AI/ML, data & software internships")}
      ${field("Class", "BS Data Science")}
      ${field("Valid", P.graduationYear)}
      ${field("Duty", "TA · System Commands")}
      ${field("Status", "Open to remote")}
    </aside>
  </section>

  <section id="departures" class="board" aria-labelledby="dep-h">
    <div class="wrap">
      <div class="bhd"><h2 id="dep-h">Departures</h2><span>${PROJECTS.length} projects · select a row for details</span></div>
      <div class="cols" aria-hidden="true"><span>No.</span><span>Project</span><span>Via</span><span>Key figure</span><span></span></div>
      ${PROJECTS.map(row).join("")}
    </div>
  </section>

  <section class="about wrap" aria-label="About">
    <p>${esc(P.aboutP1)}</p>
    <p>I am a Teaching Assistant for System Commands (SE2001) in the IIT Madras BS programme, where I teach classes for the whole batch of 50+ students and personally mentor 10+ of them on Linux, VMs, shell and regex. I am looking for AI/ML, data and software internships.</p>
  </section>

  <section id="route" class="route wrap" aria-labelledby="route-h">
    <h2 id="route-h">Route map</h2>
    <div class="lines">
      ${DOMAINS.map(
        (d) => `<div class="rl"><h3>${esc(d.label)}</h3><ol>${SKILLS[d.id].map((s) => `<li>${esc(s)}</li>`).join("")}</ol></div>`
      ).join("")}
    </div>
    <p class="course"><span>Coursework</span>${P.coursework.map(esc).join(" · ")}</p>
  </section>

  <section id="contact" class="enquiry wrap" aria-labelledby="enq-h">
    <h2 id="enq-h">Contact</h2>
    <a class="mail" href="mailto:${esc(P.email)}">${esc(P.email).replace("@", "<wbr>@")}</a>
    <p class="where">${esc(P.availability)}</p>
    <ul class="contacts">
      <li><span>GitHub</span>${ext(url(P.github), P.github)}</li>
      <li><span>LinkedIn</span>${ext(url(P.linkedin), P.linkedin)}</li>
      <li><span>Kaggle</span>${ext(url(P.kaggle), P.kaggle)}</li>
    </ul>
  </section>
</main>
<footer class="wrap foot">© ${new Date().getFullYear()} ${esc(P.displayName)}</footer>`;

// Motion: split-flap figures and route lines, only when the visitor allows motion.
if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const CH = "0123456789ABCDEFGHJKLMNPRSTUVWXYZ";
  const spin = (el: HTMLElement, delay: number) => {
    const final = el.textContent ?? "";
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const t = now - start;
      el.textContent = [...final]
        .map((c, i) => (t > 240 + i * 70 || !/[\w]/.test(c) ? c : CH[(Math.random() * CH.length) | 0]))
        .join("");
      if (t < 240 + final.length * 70) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target as HTMLElement;
        if (el.classList.contains("flap")) spin(el, Number(el.dataset.d));
        else el.classList.add("in");
      }),
    { threshold: 0.4 }
  );
  document.querySelectorAll<HTMLElement>(".flap").forEach((el, i) => {
    el.dataset.d = String((i % 3) * 90);
    io.observe(el);
  });
  document.querySelectorAll<HTMLElement>(".rl").forEach((el) => {
    el.classList.add("pending");
    io.observe(el);
  });
}
