/**
 * Mohit Solanki Portfolio — Interactive Features, Theme Switcher & Academic Results Config
 * Edit SEMESTER_RESULTS or PROJECTS below to update Sem V results or attach repository links.
 */

const SEMESTER_RESULTS = [
  {
    id: 1,
    label: "Sem I",
    roman: "I",
    exam: "June-2026",
    status: "Ex",
    ongoing: false,
    sgpa: 5.33,
    totalCredits: 21,
    earnedCredits: 21,
    result: "PASS WITH GRACE",
    resultTone: "grace"
  },
  {
    id: 2,
    label: "Sem II",
    roman: "II",
    exam: "June-2026",
    status: "Ex",
    ongoing: false,
    sgpa: 5.67,
    totalCredits: 21,
    earnedCredits: 21,
    result: "PASS",
    resultTone: "pass"
  },
  {
    id: 3,
    label: "Sem III",
    roman: "III",
    exam: "June-2026",
    status: "Ex",
    ongoing: false,
    sgpa: 4.92,
    totalCredits: 24,
    earnedCredits: 21,
    result: "FAIL",
    resultTone: "backlog"
  },
  {
    id: 4,
    label: "Sem IV",
    roman: "IV",
    exam: "June-2026",
    status: "Regular",
    ongoing: false,
    sgpa: 5.00,
    totalCredits: 24,
    earnedCredits: 24,
    result: "PASS WITH GRACE",
    resultTone: "grace"
  },
  {
    id: 5,
    label: "Sem V",
    roman: "V",
    exam: "Current Session",
    status: "Pursuing",
    ongoing: true,
    sgpa: null,
    totalCredits: null,
    earnedCredits: null,
    result: "IN PROGRESS",
    resultTone: "ongoing",
    note: "Currently pursuing 5th Semester (Regular). Official SGPA and credits will be updated once RGPV declares the result."
  }
];

const PROJECTS = {
  phishing: {
    badge: "01 / FEATURED PROJECT",
    title: "AI-Based Phishing URL & Cyber Threat Detection",
    summary: "A cybersecurity project focused on evaluating URL features and patterns to detect potential phishing attempts and display scan results in a structured web dashboard.",
    highlights: [
      "Extracts URL and lexical risk indicators before running classification.",
      "Built with a Python and Flask backend serving predictions to a clean web UI.",
      "Designed to make threat-checking accessible for everyday users."
    ],
    tags: ["Python", "Flask", "Machine Learning", "Cyber Security"],
    status: "Academic / Personal Project",
    repoUrl: "",
    demoUrl: ""
  },
  password: {
    badge: "02 / SECURITY UTILITY",
    title: "Password Strength Checker",
    summary: "A client-side browser tool that evaluates password robustness instantaneously across length, uppercase/lowercase mix, numbers, and special characters.",
    highlights: [
      "Runs 100% locally in the browser with zero network transmission of credentials.",
      "Provides immediate feedback on missing complexity criteria.",
      "Lightweight responsive UI built with vanilla HTML, CSS, and JavaScript."
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    status: "Personal Project",
    repoUrl: "",
    demoUrl: ""
  },
  portfolio: {
    badge: "03 / WEB ENGINEERING",
    title: "Personal Portfolio & Academic Record",
    summary: "A zero-dependency responsive portfolio engineered with dark & light modes, an interactive RGPV semester dashboard, project modals, and a built-in CLI explorer.",
    highlights: [
      "Dynamic SGPA progression chart, completed semester cards, and ongoing Sem V status.",
      "Dark / Light theme toggle persisted automatically in browser storage.",
      "Interactive command-line modal (Ctrl+K) for keyboard-driven navigation."
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    status: "Personal Project",
    repoUrl: "https://github.com/mohit4995",
    demoUrl: ""
  }
};

/**
 * Escapes HTML special characters to prevent markup injection.
 */
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

/* ---------- Dark / Light Theme Switcher ---------- */
const THEME_KEY = "mohit-portfolio-theme";
const themeToggleBtn = document.getElementById("theme-toggle");

function getCurrentTheme() {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function applyTheme(theme, persist = true) {
  const normalized = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", normalized);
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, normalized);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute("content", normalized === "light" ? "#f4f7fb" : "#080d18");
  }

  if (themeToggleBtn) {
    const isLight = normalized === "light";
    themeToggleBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    themeToggleBtn.innerHTML = isLight
      ? '<i class="fa-solid fa-moon"></i>'
      : '<i class="fa-solid fa-sun"></i>';
  }
}

applyTheme(getCurrentTheme(), false);

themeToggleBtn?.addEventListener("click", () => {
  const next = getCurrentTheme() === "light" ? "dark" : "light";
  applyTheme(next, true);
  showToast(next === "light" ? "Light theme enabled" : "Dark theme enabled");
});

/* ---------- Navigation, Scroll Progress & Active Section ---------- */
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
const sections = Array.from(document.querySelectorAll("main section[id]"));

function setMobileNav(open) {
  if (!nav || !menuButton) return;
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.innerHTML = open
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
}

menuButton?.addEventListener("click", () => {
  setMobileNav(!nav.classList.contains("open"));
});

navLinks.forEach(link => {
  link.addEventListener("click", () => setMobileNav(false));
});

const scrollProgressEl = document.getElementById("scroll-progress");

function updateScrollIndicators() {
  if (scrollProgressEl) {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    scrollProgressEl.style.width = `${pct.toFixed(2)}%`;
  }

  if (sections.length && navLinks.length) {
    const marker = window.scrollY + 150;
    let activeId = sections[0].id;
    sections.forEach(section => {
      if (section.offsetTop <= marker) activeId = section.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }
}

window.addEventListener("scroll", updateScrollIndicators, { passive: true });
updateScrollIndicators();

/* ---------- Typing Role Animation ---------- */
const roles = [
  "Cyber Security Student",
  "5th Sem CSE (Cyber Security)",
  "Python & Web Developer",
  "Aspiring Security Analyst"
];
const roleElement = document.getElementById("typed-role");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
  if (!roleElement) return;
  const current = roles[roleIndex];
  roleElement.textContent = current.slice(0, charIndex);
  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeRole, 70);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeRole, 1450);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeRole, 35);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 320);
  }
}
typeRole();

/* ---------- Reveal Animations ---------- */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.04 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* ---------- Toast Feedback ---------- */
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

/* ---------- Projects Filter & Detail Modal ---------- */
const projectCards = document.querySelectorAll("#projects-grid .project-card");
document.querySelectorAll("#project-filters .filter-chip").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#project-filters .filter-chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter || "all";

    projectCards.forEach(card => {
      const categories = (card.dataset.category || "").split(" ");
      const visible = filter === "all" || categories.includes(filter);
      card.classList.toggle("hidden", !visible);
    });
  });
});

const projectModal = document.getElementById("project-modal");
const projectModalClose = document.getElementById("project-modal-close");

function openProjectModal(projectKey) {
  const data = PROJECTS[projectKey];
  if (!data || !projectModal) return;

  document.getElementById("modal-badge").textContent = data.badge;
  document.getElementById("modal-title").textContent = data.title;
  document.getElementById("modal-summary").textContent = data.summary;
  document.getElementById("modal-status").textContent = data.status;

  const highlightsEl = document.getElementById("modal-highlights");
  highlightsEl.innerHTML = data.highlights.map(item => `<li>${escapeHtml(item)}</li>`).join("");

  const tagsEl = document.getElementById("modal-tags");
  tagsEl.innerHTML = data.tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join("");

  const linksEl = document.getElementById("modal-links");
  const links = [];
  if (data.repoUrl) {
    links.push(`<a class="btn btn-ghost" href="${escapeHtml(data.repoUrl)}" target="_blank" rel="noopener">GitHub <i class="fa-brands fa-github"></i></a>`);
  }
  if (data.demoUrl) {
    links.push(`<a class="btn btn-primary" href="${escapeHtml(data.demoUrl)}" target="_blank" rel="noopener">Live Demo <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`);
  }
  linksEl.innerHTML = links.join("");

  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden", "false");
  projectModalClose?.focus();
}

function closeProjectModal() {
  if (!projectModal) return;
  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".project-card").forEach(card => {
  card.querySelector(".card-detail-btn")?.addEventListener("click", () => {
    openProjectModal(card.dataset.project);
  });
});

projectModalClose?.addEventListener("click", closeProjectModal);
projectModal?.addEventListener("click", event => {
  if (event.target === projectModal) closeProjectModal();
});

/* ---------- Contact Copy Buttons & Form ---------- */
document.querySelectorAll(".copy-btn").forEach(btn => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied: ${value}`);
    } catch {
      showToast(`Copy manually: ${value}`);
    }
  });
});

document.getElementById("contact-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const statusEl = document.getElementById("form-status");

  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Hi Mohit,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`);
  if (statusEl) statusEl.textContent = "Opening your email app...";
  showToast("Draft ready in your email app.");
  window.location.href = `mailto:mohitsolanki240940@acropolis.in?subject=${subject}&body=${body}`;
});

/* ---------- Interactive Cyber Terminal ---------- */
const terminalModal = document.getElementById("terminal-modal");
const terminalTrigger = document.getElementById("terminal-trigger");
const terminalClose = document.getElementById("terminal-close");
const terminalOutput = document.getElementById("terminal-output");
const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");

function appendTerminalLine(text, className = "") {
  if (!terminalOutput) return;
  const div = document.createElement("div");
  div.className = `terminal-line ${className}`.trim();
  div.textContent = text;
  terminalOutput.appendChild(div);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function initTerminalWelcome() {
  if (!terminalOutput || terminalOutput.childElementCount > 0) return;
  appendTerminalLine("Mohit Solanki Portfolio CLI — RGPV Academic & Cyber Security Explorer", "cmd");
  appendTerminalLine('Type "help" or tap a quick command above to explore.', "muted");
}

function openTerminal() {
  if (!terminalModal) return;
  initTerminalWelcome();
  terminalModal.classList.add("open");
  terminalModal.setAttribute("aria-hidden", "false");
  terminalInput?.focus();
}

function closeTerminal() {
  if (!terminalModal) return;
  terminalModal.classList.remove("open");
  terminalModal.setAttribute("aria-hidden", "true");
}

function runTerminalCommand(rawCmd) {
  const cleaned = rawCmd.trim();
  if (!cleaned) return;
  appendTerminalLine(`guest@mohit:~$ ${cleaned}`, "cmd");

  const cmd = cleaned.toLowerCase();
  if (cmd === "help") {
    appendTerminalLine(
      "Commands: help, whoami, about, labs, focus, skills, projects, education, contact, theme <dark|light>, goto <section>, clear, exit"
    );
    return;
  }

  if (cmd === "whoami") {
    appendTerminalLine("Mohit Solanki | B.Tech CSE (Cyber Security) — 5th Sem Pursuing @ Acropolis Institute, Indore (RGPV Bhopal)");
    return;
  }

  if (cmd === "about") {
    appendTerminalLine("Cyber Security undergrad currently pursuing 5th Semester, focused on Cryptography, Networks, OS, DBMS, Python & Web Development.");
    return;
  }

  if (cmd === "labs" || cmd === "focus") {
    appendTerminalLine("Security Focus: Phishing & URL Analysis (Python/Flask) | Cryptography & Auth Hygiene | Computer Networks & OS | Client-Side Password Strength Analyzer (live in #labs).");
    return;
  }

  if (cmd === "results") {
    const { earnedCredits, totalCredits, weightedAvg, bestSem } = computeAcademicMetrics();
    const lines = SEMESTER_RESULTS.map(s => (
      s.ongoing
        ? `  ${s.label} (${s.status}): Currently Pursuing — Result Pending`
        : `  ${s.label} (${s.status}): SGPA ${s.sgpa.toFixed(2)} | Credits ${s.earnedCredits}/${s.totalCredits} | ${s.result}`
    ));
    appendTerminalLine(`RGPV B.Tech Academic Summary — Credits: ${earnedCredits}/${totalCredits} | Weighted Avg: ${weightedAvg.toFixed(2)} | Peak: ${bestSem.sgpa.toFixed(2)}\n${lines.join("\n")}`);
    return;
  }

  const semMatch = cmd.match(/^sem\s*(\d+)$/);
  if (semMatch) {
    const id = Number(semMatch[1]);
    const sem = SEMESTER_RESULTS.find(s => s.id === id);
    if (sem) {
      resultsState.activeSemId = id;
      renderResultsSection();
      if (sem.ongoing) {
        appendTerminalLine(`${sem.label} (${sem.exam}, ${sem.status}) — ${sem.result}. ${sem.note || ""}`);
      } else {
        appendTerminalLine(
          `${sem.label} (${sem.exam}, ${sem.status}) — SGPA ${sem.sgpa.toFixed(2)} | Credits: ${sem.earnedCredits}/${sem.totalCredits} | Result: ${sem.result}`
        );
      }
    } else {
      appendTerminalLine(`Semester ${id} is not recorded yet.`, "muted");
    }
    return;
  }

  if (cmd === "theme light" || cmd === "theme dark") {
    const next = cmd.endsWith("light") ? "light" : "dark";
    applyTheme(next, true);
    appendTerminalLine(`Theme switched to ${next} mode.`);
    return;
  }

  if (cmd === "skills") {
    appendTerminalLine("Programming: Python (Adv.), C, C++, Java, DSA, OOP | Web: HTML5, CSS3, JS, Flask, DBMS | Security & Systems: Cyber Security, Cryptography, Networks, OS");
    return;
  }

  if (cmd === "projects") {
    appendTerminalLine("1. AI-Based Phishing URL & Cyber Threat Detection (Python, Flask, ML)\n2. Password Strength Checker (HTML, CSS, JS)\n3. Personal Portfolio & Academic Dashboard");
    return;
  }

  if (cmd === "education") {
    appendTerminalLine("B.Tech CSE (Cyber Security) — 5th Sem Ongoing @ Acropolis Institute, Indore (RGPV Bhopal)\nEvaluation of Internship-I & Technical Workshops");
    return;
  }

  if (cmd === "contact") {
    appendTerminalLine("Email: mohitsolanki240940@acropolis.in | Phone: +91 6266034995 | GitHub: github.com/mohit4995");
    return;
  }

  if (cmd.startsWith("goto ")) {
    const target = cmd.slice(5).trim();
    const section = document.getElementById(target);
    if (section) {
      closeTerminal();
      section.scrollIntoView({ behavior: "smooth" });
    } else {
      appendTerminalLine(`Section "#${target}" not found. Try: home, about, skills, results, projects, education, contact`, "muted");
    }
    return;
  }

  if (cmd === "clear") {
    if (terminalOutput) terminalOutput.innerHTML = "";
    return;
  }

  if (cmd === "exit") {
    closeTerminal();
    return;
  }

  appendTerminalLine(`Command not found: "${cleaned}". Type "help" for available commands.`, "muted");
}

terminalTrigger?.addEventListener("click", openTerminal);
terminalClose?.addEventListener("click", closeTerminal);
terminalModal?.addEventListener("click", event => {
  if (event.target === terminalModal) closeTerminal();
});

terminalForm?.addEventListener("submit", event => {
  event.preventDefault();
  if (!terminalInput) return;
  runTerminalCommand(terminalInput.value);
  terminalInput.value = "";
});

document.querySelectorAll(".terminal-quick-cmds button").forEach(btn => {
  btn.addEventListener("click", () => runTerminalCommand(btn.dataset.cmd || ""));
});

document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (terminalModal?.classList.contains("open")) closeTerminal();
    else openTerminal();
  } else if (event.key === "Escape") {
    closeProjectModal();
    closeTerminal();
  }
});

/* ---------- Footer Year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Subtle Card Pointer Spotlight ---------- */
document.querySelectorAll(".panel, .skill-card, .project-card").forEach(card => {
  card.addEventListener("pointermove", event => {
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--mx", `${x.toFixed(1)}%`);
    card.style.setProperty("--my", `${y.toFixed(1)}%`);
  });
});


/* ---------- Live Password Strength Analyzer (#labs) ---------- */
const labPassInput = document.getElementById("lab-pass-input");
const labStrengthBar = document.getElementById("lab-strength-bar");
const labStrengthLabel = document.getElementById("lab-strength-label");
const labStrengthEntropy = document.getElementById("lab-strength-entropy");
const labChecksList = document.getElementById("lab-strength-checks");
const genPassBtn = document.getElementById("gen-pass-btn");
const labPassCopy = document.getElementById("lab-pass-copy");

function evaluatePassword(pw) {
  const checks = {
    len: pw.length >= 12,
    upper: /[A-Z]/.test(pw),
    lower: /[a-z]/.test(pw),
    num: /[0-9]/.test(pw),
    sym: /[^A-Za-z0-9]/.test(pw)
  };
  let pool = 0;
  if (checks.lower) pool += 26;
  if (checks.upper) pool += 26;
  if (checks.num) pool += 10;
  if (checks.sym) pool += 32;
  const entropy = pw.length && pool ? Math.round(pw.length * Math.log2(pool)) : 0;
  const score = Object.values(checks).filter(Boolean).length;

  if (labChecksList) {
    Object.entries(checks).forEach(([key, ok]) => {
      const li = labChecksList.querySelector(`[data-check="${key}"]`);
      if (!li) return;
      li.classList.toggle("met", ok);
      const icon = li.querySelector("i");
      if (icon) icon.className = ok ? "fa-solid fa-circle-check" : "fa-regular fa-circle";
    });
  }

  if (labStrengthEntropy) labStrengthEntropy.textContent = `${entropy} bits entropy`;

  if (!pw) {
    if (labStrengthBar) { labStrengthBar.style.width = "0%"; labStrengthBar.style.background = "var(--rose)"; }
    if (labStrengthLabel) { labStrengthLabel.textContent = "Enter a password"; labStrengthLabel.style.color = "var(--text)"; }
    return;
  }

  const levels = [
    { min: 0, pct: 20, label: "Very Weak", color: "var(--rose)" },
    { min: 2, pct: 40, label: "Weak", color: "var(--rose)" },
    { min: 3, pct: 62, label: "Fair", color: "var(--amber)" },
    { min: 4, pct: 82, label: "Strong", color: "var(--accent)" },
    { min: 5, pct: 100, label: "Very Strong", color: "var(--emerald)" }
  ];
  const lvl = [...levels].reverse().find(l => score >= l.min) || levels[0];
  if (labStrengthBar) {
    labStrengthBar.style.width = `${lvl.pct}%`;
    labStrengthBar.style.background = lvl.color;
  }
  if (labStrengthLabel) {
    labStrengthLabel.textContent = lvl.label;
    labStrengthLabel.style.color = lvl.color;
  }
}

labPassInput?.addEventListener("input", () => evaluatePassword(labPassInput.value));

genPassBtn?.addEventListener("click", () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*";
  let out = "";
  for (let i = 0; i < 16; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  if (labPassInput) {
    labPassInput.value = out;
    evaluatePassword(out);
  }
});

labPassCopy?.addEventListener("click", async () => {
  const val = labPassInput?.value || "";
  if (!val) { showToast("Enter or generate a password first"); return; }
  try {
    await navigator.clipboard.writeText(val);
    showToast("Sample password copied");
  } catch {
    showToast("Copy manually from the input");
  }
});

/* ---------- Copy Formatted Contact Inquiry ---------- */
document.getElementById("copy-inquiry-btn")?.addEventListener("click", async () => {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const name = form.elements.name.value.trim() || "[Your Name]";
  const email = form.elements.email.value.trim() || "[Your Email]";
  const message = form.elements.message.value.trim() || "[Your Message]";
  const formatted = `To: mohitsolanki240940@acropolis.in\nFrom: ${name} (${email})\n\n${message}`;
  try {
    await navigator.clipboard.writeText(formatted);
    showToast("Formatted message copied to clipboard");
  } catch {
    showToast("Could not access clipboard");
  }
});
