const ME = {
  name: "V SS Karthik",
  bio: "Low-level logic, high-level curiosity.",
  about:
    "B.Tech Computer Science student (AI/ML) at VIT-AP University. I build the parts of software most people never look at: write-ahead logs, skip lists, wire protocols, and models that can explain their own failures.",
  focus: ["Database internals", "Systems design", "ML interpretability"],
  links: [
    ["GitHub", "https://github.com/Hogwarts-coder10"],
    ["LinkedIn", "https://www.linkedin.com/in/vsskarthik/"],
    ["LeetCode", "https://leetcode.com/TheAncientCoder7079"],
    ["Email", "mailto:vsskartheek@gmail.com"],
  ],
};
const P = [
  {
    id: "kedis-python",
    name: "kedis-python",
    tags: ["python", "systems"],
    short: "A Redis-inspired in-memory store built from scratch.",
    repo: "https://github.com/Hogwarts-coder10/kedis-python",
    desc: "An in-memory data store built to explore system design, concurrency and real-world backend architecture.",
    imgs: [
      {
        src: "img/kedis-python-1.webp",
        w: 640,
        h: 800,
        alt: "Terminal screenshot of the Kedis database client splash screen, with a connection failed message and options to retry, continue in standalone mode or exit",
        cap: "The client falls back to standalone mode when the network database is unreachable.",
      },
      {
        src: "img/kedis-python-2.webp",
        w: 1211,
        h: 590,
        alt: "Terminal screenshot of the I/O drivetrain menu offering appendfsync always or everysec, followed by startup checks and the echo prompt",
        cap: "Choosing the persistence mode: appendfsync always for safety or everysec for speed.",
      },
    ],
    pts: [
      "KESP, a custom binary wire protocol",
      "asyncio networking",
      "Master-replica replication",
      "Optimistic-locking transactions with WATCH and UNWATCH",
      "Storage layer moving onto CDSA through a CPython extension",
    ],
  },
  {
    id: "cdsa",
    name: "CDSA",
    tags: ["c", "systems"],
    short: "A zero-dependency, memory-safe data structures library in C.",
    repo: "https://github.com/Hogwarts-coder10/CDSA",
    desc: "The foundation the rest of my systems work sits on.",
    imgs: [
      {
        src: "img/cdsa-1.webp",
        w: 989,
        h: 955,
        alt: "Terminal output of ctest in the build-san directory showing all 20 CDSA tests passing",
        cap: "ctest from the build-san directory: 20 of 20 tests passing.",
      },
    ],
    pts: [
      "Vector, HashMap, SkipList, ART, RingBuffer and more",
      "Zero dependencies, memory-safe design",
      "Powers a CPython extension for kedis-python",
    ],
  },
  {
    id: "phala",
    name: "Phala",
    tags: ["c++", "python", "ml"],
    status: "in progress",
    short: "A from-scratch reinforcement learning library with a C++ core.",
    repo: "https://github.com/Hogwarts-coder10/Phala",
    desc: "A reinforcement learning library written from scratch, with a C++20 core and a Python API. Classical RL comes first, with deep RL planned after the first release.",
    imgs: [
      {
        src: "img/phala-1.webp",
        w: 1190,
        h: 672,
        alt: "Line chart titled QLearning on 4x4 GridWorld: episode return rises from about minus 0.6 to about 0.7 over 300 episodes",
        cap: "Q-learning on a 4x4 GridWorld: episode return climbs from about -0.6 to about 0.7 over 300 episodes.",
      },
      {
        src: "img/phala-2.webp",
        w: 1400,
        h: 810,
        alt: "Heatmap of a 4x4 gridworld showing the learned policy as arrows over state values from 0 to 1, with the goal in the bottom-right corner",
        cap: "The learned policy as arrows over the state-value heatmap, goal in the bottom-right corner.",
      },
    ],
    pts: [
      "C++20 core exposed to Python through nanobind",
      "Classical methods first: MDPs, dynamic programming, Monte Carlo, temporal difference and planning",
      "A dedicated explain API for understanding what the agent learned",
      "Python reference implementations first, C++ acceleration after profiling",
    ],
  },
  {
    id: "anchor-med",
    name: "Anchor-Med",
    tags: ["python", "systems", "electron"],
    short: "Offline-first medical inventory on a custom B-Tree engine.",
    repo: "https://github.com/Hogwarts-coder10/Anchor-Med",
    desc: "An offline-first, P2P medical inventory system with its own storage engine.",
    imgs: [
      {
        src: "img/anchor-med-1.webp",
        w: 1600,
        h: 851,
        alt: "Screenshot of the Anchor-Med desktop app: a dashboard with batch, low stock and expiring counters, a table of medicine batches with quantity controls, and a sync node panel in the sidebar",
        cap: "The dashboard: live batch records with quantity controls, and a sync node panel for peer-to-peer sync.",
      },
    ],
    pts: [
      "Custom Python B-Tree engine",
      "WAL-based crash recovery",
      "Electron and React frontend",
    ],
  },
  {
    id: "glassbox-ml",
    name: "GlassBox-ML",
    tags: ["python", "ml"],
    short: "A NumPy-only ML library that shows why a model behaves as it does.",
    repo: "https://github.com/Hogwarts-coder10/GlassBox-ML",
    desc: "Core algorithms implemented from scratch, with emphasis on intuition, failure modes and learning theory. Published on PyPI as glassboxml.",
    pts: [
      "Loss history, gradients and assumption checks",
      "Failure modes and generalization estimates",
      "Basis of a paper in progress for Scientific Reports",
    ],
  },
  {
    id: "glassbox-dl",
    name: "GlassBoxDL",
    tags: ["python", "ml"],
    short: "Model-agnostic interpretability for deep learning.",
    repo: "https://github.com/Hogwarts-coder10/GlassBox-DL",
    desc: "Extends GlassBox-ML's philosophy to neural networks, built from scratch on NumPy for transparency and experimentation.",
    pts: ["Saliency maps", "Grad-CAM", "Activation probing"],
  },
  {
    id: "blitz",
    name: "Blitz",
    tags: ["python", "fastapi", "javascript", "vite"],
    short: "A local-first, deterministic cold outreach engine for Indian startups.",
    repo: "https://github.com/Hogwarts-coder10/Blitz-ColdEmail",
    live: "https://blitz-outreach.vercel.app",
    desc: "A local-first, deterministic cold outreach engine built for engineering networking across Indian startups. A FastAPI backend and a Vite frontend, deployed on Vercel.",
    imgs: [
      {
        src: "img/blitz-1.webp",
        w: 1400,
        h: 834,
        alt: "The Blitz landing page: a headline about cold outreach to Indian founders grounded in proof of work, two buttons, and four stat cards, over a blue halftone image of a tower",
        cap: "The Blitz landing page.",
      },
    ],
    pts: [
      "Ingests a CV and extracts verified engineering proof of work",
      "Ranks 20 curated startups and founders with transparent overlap explanations",
      "Resolves founder corporate emails through live DNS MX verification",
      "Fully deterministic: the local LLM hooks were removed on purpose",
      "Inline sandbox preview of the emails before anything is sent",
    ],
  },
];
const $ = (s) => document.querySelector(s);
const esc = (s) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const tags = (t, s) =>
  `<ul class="tags">${s ? `<li class="tag out">${esc(s)}</li>` : ""}${t.map((x) => `<li class="tag">${esc(x)}</li>`).join("")}</ul>`;
const figs = (a) =>
  a
    ? `<div class="figs">${a
        .map(
          (i) =>
            `<figure><a href="${esc(i.src)}" target="_blank" rel="noopener"><img src="${esc(i.src)}" alt="${esc(i.alt)}" width="${i.w}" height="${i.h}"></a><figcaption>${esc(i.cap)}</figcaption></figure>`,
        )
        .join("")}</div>`
    : "";
$("#name").textContent = ME.name;
$("#bio").textContent = ME.bio;
$("#about-text").textContent = ME.about;
$("#focus").innerHTML = ME.focus.map((x) => `<li class="reveal">${esc(x)}</li>`).join("");
$("#links").innerHTML = ME.links
  .map(
    ([n, u]) =>
      `<li class="reveal"><a href="${esc(u)}"${u.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(n)} ↗</a></li>`,
  )
  .join("");
$("#projects").innerHTML = P.map((p, i) => {
  const links = `<a href="${esc(p.repo)}" target="_blank" rel="noopener">Repository ↗</a>${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live site ↗</a>` : ""}`;
  return `<article class="proj reveal${p.imgs ? "" : " noimg"}" id="${p.id}"><div class="txt"><p class="n">${String(i + 1).padStart(2, "0")}</p><h3>${esc(p.name)}</h3>${tags(p.tags, p.status)}<p class="desc">${esc(p.desc)}</p><ul class="pts">${p.pts.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p class="plinks">${links}</p></div>${figs(p.imgs)}</article>`;
}).join("");
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

const goToHash = () => {
  if (location.hash.length < 2) return;
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) target.scrollIntoView({ behavior: "instant" });
};
if (document.readyState === "complete") goToHash();
else addEventListener("load", goToHash);
