(function () {
  const data = window.NEXO_DATA;
  if (!data) return;

  const ICONS = {
    github:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    discord:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.3 18.3 0 0 0-5.48 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04A19.74 19.74 0 0 0 3.67 4.37a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.8 8.18 1.8 12.06 0a.07.07 0 0 1 .08.01c.12.1.24.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.83 19.83 0 0 0 6-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z"/></svg>',
    roblox:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5.5 3.5L20.5 7.5L16.5 20.5L3.5 16.5L5.5 3.5Z"/><rect x="10.2" y="10.2" width="3.6" height="3.6" transform="rotate(15 12 12)" fill="currentColor" stroke="none"/></svg>',
    mail:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="1"/><path d="m22 7-10 6L2 7"/></svg>'
  };

  function getActivePage() {
    const page = document.body.dataset.page || "home";
    return page;
  }

  function renderArtwork(project) {
    if (project.coverImage) {
      return `<img src="${project.coverImage}" alt="${project.title} cover" loading="lazy" />`;
    }

    const motifs = {
      racing: `
        <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${project.title}">
          <rect width="600" height="340" fill="#0d1c13"/>
          <g stroke="#31503b" stroke-width="1">
            <line x1="0" y1="68" x2="600" y2="68"/><line x1="0" y1="136" x2="600" y2="136"/>
            <line x1="0" y1="204" x2="600" y2="204"/><line x1="0" y1="272" x2="600" y2="272"/>
            <line x1="120" y1="0" x2="120" y2="340"/><line x1="240" y1="0" x2="240" y2="340"/>
            <line x1="360" y1="0" x2="360" y2="340"/><line x1="480" y1="0" x2="480" y2="340"/>
          </g>
          <path d="M60 270 Q190 95 340 185 T545 80" fill="none" stroke="#83ff9f" stroke-width="3"/>
          <path d="M40 290 Q190 120 340 210 T565 105" fill="none" stroke="#83ff9f" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="8 8"/>
          <polygon points="340,168 368,184 340,200" fill="#83ff9f"/>
          <text x="28" y="44" fill="#83ff9f" font-family="Fira Code, monospace" font-size="14">// TRACK_01 :: NITRO_DRIFT</text>
          <text x="28" y="312" fill="#e5f5e9" font-family="Fira Code, monospace" font-size="22" font-weight="700">RUSH RACERS</text>
        </svg>`,
      horror: `
        <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${project.title}">
          <rect width="600" height="340" fill="#0b1610"/>
          <circle cx="470" cy="82" r="38" fill="none" stroke="#83ff9f" stroke-opacity="0.55" stroke-width="2"/>
          <g stroke="#31503b" stroke-width="2">
            <path d="M120 275 V165 L145 145 L170 165 V275 Z" fill="#112319"/>
            <path d="M235 275 V140 L265 120 L295 140 V275 Z" fill="#112319"/>
            <path d="M365 275 V175 L390 155 L415 175 V275 Z" fill="#112319"/>
            <line x1="60" y1="275" x2="540" y2="275" stroke="#83ff9f"/>
          </g>
          <circle cx="255" cy="175" r="4" fill="#83ff9f"/>
          <circle cx="275" cy="175" r="4" fill="#83ff9f"/>
          <text x="28" y="44" fill="#83ff9f" font-family="Fira Code, monospace" font-size="14">// SECTOR_02 :: ATMOSPHERIC_HORROR</text>
          <text x="28" y="312" fill="#e5f5e9" font-family="Fira Code, monospace" font-size="22" font-weight="700">SPOOKY GRAVEYARD</text>
        </svg>`,
      coop: `
        <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${project.title}">
          <rect width="600" height="340" fill="#0d1c13"/>
          <rect x="70" y="210" width="140" height="18" fill="#112319" stroke="#83ff9f" stroke-width="2"/>
          <rect x="250" y="160" width="120" height="18" fill="#112319" stroke="#84978a" stroke-width="2"/>
          <rect x="410" y="115" width="120" height="18" fill="#112319" stroke="#83ff9f" stroke-width="2"/>
          <rect x="115" y="176" width="26" height="26" fill="#83ff9f"/>
          <rect x="445" y="81" width="26" height="26" fill="none" stroke="#83ff9f" stroke-width="2.5"/>
          <path d="M141 188 C230 120 340 120 445 94" fill="none" stroke="#83ff9f" stroke-dasharray="6 6" stroke-width="1.5"/>
          <text x="28" y="44" fill="#83ff9f" font-family="Fira Code, monospace" font-size="14">// DUO_SYNC :: 2P_OBBY</text>
          <text x="28" y="312" fill="#e5f5e9" font-family="Fira Code, monospace" font-size="22" font-weight="700">TOGETHER OR FALL</text>
        </svg>`,
      ai: `
        <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${project.title}">
          <rect width="600" height="340" fill="#0d1c13"/>
          <rect x="70" y="72" width="460" height="190" fill="#09140d" stroke="#31503b" stroke-width="2"/>
          <circle cx="150" cy="166" r="36" fill="none" stroke="#83ff9f" stroke-width="2"/>
          <path d="M136 166 L148 178 L168 154" fill="none" stroke="#83ff9f" stroke-width="3"/>
          <rect x="220" y="128" width="240" height="14" fill="#112319" stroke="#31503b"/>
          <rect x="220" y="128" width="175" height="14" fill="#83ff9f" fill-opacity="0.75"/>
          <rect x="220" y="160" width="240" height="14" fill="#112319" stroke="#31503b"/>
          <rect x="220" y="160" width="125" height="14" fill="#83ff9f" fill-opacity="0.45"/>
          <rect x="220" y="192" width="180" height="14" fill="#112319" stroke="#31503b"/>
          <text x="28" y="44" fill="#83ff9f" font-family="Fira Code, monospace" font-size="14">// AI_COACH :: SELF_IMPROVEMENT</text>
          <text x="28" y="312" fill="#e5f5e9" font-family="Fira Code, monospace" font-size="22" font-weight="700">ASCEND</text>
        </svg>`
    };

    return motifs[project.theme] || motifs.ai;
  }

  function renderShell() {
    const active = getActivePage();

    const rail = document.getElementById("social-rail");
    if (rail) {
      rail.innerHTML = `
        <div class="social-rail-line"></div>
        <a href="${data.contacts.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${ICONS.github}</a>
        <a href="${data.contacts.robloxUrl}" target="_blank" rel="noopener noreferrer" aria-label="Roblox (${data.contacts.roblox})">${ICONS.roblox}</a>
        <a href="mailto:${data.contacts.email}" aria-label="Email">${ICONS.mail}</a>
      `;
    }

    const navLinks = [
      { href: "index.html", label: "home", key: "home" },
      { href: "projects.html", label: "projects", key: "projects" },
      { href: "about.html", label: "about", key: "about" },
      { href: "contacts.html", label: "contacts", key: "contacts" }
    ];

    const header = document.getElementById("site-header");
    if (header) {
      header.innerHTML = `
        <div class="container header-inner">
          <a class="brand" href="index.html">
            <span class="brand-mark">&gt;_</span>
            <span>${data.brand.name}</span>
            <span class="brand-sub">${data.brand.displayName}</span>
          </a>
          <div class="header-tools">
            <nav class="nav" aria-label="Primary navigation">
              ${navLinks
                .map(
                  (item) =>
                    `<a href="${item.href}" class="${active === item.key ? "active" : ""}"><span class="hash">#</span>${item.label}</a>`
                )
                .join("")}
            </nav>
            <button class="burger" id="burger-btn" aria-label="Open navigation menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      `;
    }

    const drawer = document.getElementById("mobile-drawer");
    if (drawer) {
      drawer.innerHTML = `
        <div class="drawer-top">
          <a class="brand" href="index.html">
            <span class="brand-mark">&gt;_</span>
            <span>${data.brand.name}</span>
          </a>
          <button class="drawer-close" id="drawer-close" aria-label="Close navigation menu">&times;</button>
        </div>
        <nav class="drawer-nav" aria-label="Mobile navigation">
          ${navLinks
            .map(
              (item) =>
                `<a href="${item.href}" class="${active === item.key ? "active" : ""}"><span class="hash">#</span>${item.label}</a>`
            )
            .join("")}
        </nav>
        <div class="drawer-socials">
          <a href="${data.contacts.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${ICONS.github}</a>
          <a href="${data.contacts.robloxUrl}" target="_blank" rel="noopener noreferrer" aria-label="Roblox">${ICONS.roblox}</a>
          <a href="mailto:${data.contacts.email}" aria-label="Email">${ICONS.mail}</a>
        </div>
      `;
    }

    const footer = document.getElementById("site-footer");
    if (footer) {
      footer.innerHTML = `
        <div class="container">
          <div class="footer-inner">
            <div class="footer-id">
              <div class="footer-top">
                <a class="brand" href="index.html">
                  <span class="brand-mark">&gt;_</span>
                  <span>${data.brand.name}</span>
                </a>
                <a class="footer-email" href="mailto:${data.contacts.email}">${data.contacts.email}</a>
              </div>
              <p class="footer-tagline">${data.brand.name} — ${data.brand.motto} · ${data.brand.displayName} (${data.brand.username})</p>
            </div>
            <div class="footer-media">
              <h3>Media</h3>
              <div class="footer-icons">
                <a href="${data.contacts.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${ICONS.github}</a>
                <a href="${data.contacts.robloxUrl}" target="_blank" rel="noopener noreferrer" aria-label="Roblox (${data.contacts.roblox})">${ICONS.roblox}</a>
                <button type="button" data-copy="${data.contacts.discord}" data-label="Discord username" aria-label="Copy Discord username" title="Copy Discord: ${data.contacts.discord}">${ICONS.discord}</button>
                <a href="mailto:${data.contacts.email}" aria-label="Email">${ICONS.mail}</a>
              </div>
            </div>
          </div>
          <div class="footer-copy">
            <span>&copy; ${new Date().getFullYear()} ${data.brand.name} · Built by ${data.brand.displayName}</span>
            <span>Roblox: ${data.contacts.roblox} · Discord: ${data.contacts.discord}</span>
          </div>
        </div>
      `;
    }
  }

  function renderProjectCard(project) {
    return `
      <article class="project-card fx">
        <div class="project-thumb">
          <span class="project-status-badge">${project.status}</span>
          ${renderArtwork(project)}
        </div>
        <div class="project-tags">
          ${project.tags.slice(0, 4).map((t) => `<span>${t}</span>`).join(" · ")}
        </div>
        <div class="project-body">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
          <div class="project-actions">
            <a class="btn btn-sm" href="project.html?id=${encodeURIComponent(project.id)}">View project &lt;-&gt;</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderSkillCard(skill) {
    return `
      <div class="skill-card fx">
        <div class="skill-card-head">${skill.title}</div>
        <div class="skill-card-body">
          ${skill.items.map((item) => `<span>${item}</span>`).join("")}
        </div>
      </div>
    `;
  }

  function renderHome() {
    const projectsContainer = document.getElementById("home-projects");
    if (projectsContainer) {
      projectsContainer.innerHTML = data.projects.map(renderProjectCard).join("");
    }

    const skillsContainer = document.getElementById("home-skills");
    if (skillsContainer) {
      const [languages, databases, tools, frameworks, other] = data.skills;
      skillsContainer.innerHTML = `
        <div class="skills-col">
          ${renderSkillCard(languages)}
        </div>
        <div class="skills-col">
          ${renderSkillCard(databases)}
          ${renderSkillCard(other)}
        </div>
        <div class="skills-col">
          ${renderSkillCard(tools)}
          ${renderSkillCard(frameworks)}
        </div>
      `;
    }
  }

  function renderProjectsPage() {
    const grid = document.getElementById("all-projects-grid");
    const filterBar = document.getElementById("projects-filter");
    if (!grid || !filterBar) return;

    const allTags = ["All", ...new Set(data.projects.flatMap((p) => p.tags))];
    let currentFilter = "All";

    function draw() {
      const filtered =
        currentFilter === "All"
          ? data.projects
          : data.projects.filter((p) => p.tags.includes(currentFilter));

      grid.innerHTML = filtered.map(renderProjectCard).join("");
      initReveals();
      initCardSpotlights();
    }

    filterBar.innerHTML = allTags
      .map(
        (tag) =>
          `<button class="filter-chip ${tag === "All" ? "active" : ""}" data-tag="${tag}" aria-pressed="${tag === "All"}">${tag}</button>`
      )
      .join("");

    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-chip");
      if (!btn) return;
      currentFilter = btn.dataset.tag;
      filterBar.querySelectorAll(".filter-chip").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      draw();
    });

    draw();
  }

  function renderProjectDetail() {
    const root = document.getElementById("project-detail-root");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const project = data.projects.find((p) => p.id === id) || data.projects[0];

    document.title = `${project.title} — ${data.brand.name}`;

    root.innerHTML = `
      <a class="detail-back" href="projects.html">&larr; Back to projects</a>
      <div class="term-prompt">
        <span class="user">guest@nexo:~$</span>
        <span class="cmd whoami-type">cat ./projects/${project.id}.md</span>
        <span class="caret" aria-hidden="true"></span>
      </div>
      <h1 class="page-title"><span class="slash">/</span>${project.title}</h1>
      <p class="page-subtitle">${project.status}</p>

      <div class="detail-hero fx">
        ${renderArtwork(project)}
      </div>

      <div class="detail-meta fx">
        <div class="detail-meta-box">
          <div class="detail-meta-label">Status</div>
          <div class="detail-meta-val">${project.status}</div>
        </div>
        <div class="detail-meta-box">
          <div class="detail-meta-label">Live Demo</div>
          <div class="detail-meta-val">${project.liveDemo}</div>
        </div>
        <div class="detail-meta-box">
          <div class="detail-meta-label">GitHub Repository</div>
          <div class="detail-meta-val">${project.githubRepo}</div>
        </div>
      </div>

      <section class="fx">
        <h2 class="section-title" style="font-size:24px;margin-bottom:14px;"><span class="hash">#</span>overview</h2>
        <p class="contacts-copy" style="max-width:none;">${project.description}</p>
      </section>

      <section class="fx" style="margin-top:32px;">
        <h2 class="section-title" style="font-size:24px;margin-bottom:10px;"><span class="hash">#</span>tags</h2>
        <div class="chips-row">
          ${project.tags.map((t) => `<span class="chip">${t}</span>`).join("")}
        </div>
      </section>
    `;
  }

  function renderAboutPage() {
    const skillsGrid = document.getElementById("about-skills-grid");
    if (skillsGrid) {
      skillsGrid.innerHTML = data.skills.map(renderSkillCard).join("");
    }
  }

  function populateDots() {
    document.querySelectorAll(".dots").forEach((grid) => {
      const count = Number(grid.dataset.count || 25);
      let html = "";
      for (let i = 0; i < count; i++) {
        const delay = (Math.random() * 4).toFixed(2);
        const dur = (3.4 + Math.random() * 4).toFixed(2);
        html += `<i style="--delay:${delay}s;--dur:${dur}s"></i>`;
      }
      grid.innerHTML = html;
    });
  }

  function initScrollProgress() {
    const bar = document.querySelector(".fx-progress");
    if (!bar) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${pct})`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initPointerSpotlight() {
    const cursor = document.querySelector(".fx-cursor");
    if (!cursor || window.matchMedia("(hover: none)").matches) return;

    window.addEventListener(
      "pointermove",
      (e) => {
        document.body.classList.add("has-pointer");
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      },
      { passive: true }
    );
  }

  function initCardSpotlights() {
    document.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  function initReveals() {
    const items = document.querySelectorAll(".fx:not(.in)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    items.forEach((el) => observer.observe(el));
  }

  function showToast(message) {
    let toast = document.getElementById("nexo-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "nexo-toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.__nexoToastTimer);
    window.__nexoToastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  }

  function initCopyHandlers() {
    document.addEventListener("click", async (e) => {
      const target = e.target.closest("[data-copy]");
      if (!target) return;
      const value = target.dataset.copy;
      const label = target.dataset.label || "Value";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${label}: ${value}`);
      } catch {
        showToast(`${label}: ${value}`);
      }
    });
  }

  function initDrawer() {
    const burger = document.getElementById("burger-btn");
    const closeBtn = document.getElementById("drawer-close");
    const drawer = document.getElementById("mobile-drawer");
    if (!burger || !drawer) return;

    const toggle = (open) => {
      drawer.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    };

    burger.addEventListener("click", () => toggle(true));
    if (closeBtn) closeBtn.addEventListener("click", () => toggle(false));
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
  }

  renderShell();

  const page = getActivePage();
  if (page === "home") renderHome();
  if (page === "projects") renderProjectsPage();
  if (page === "project") renderProjectDetail();
  if (page === "about") renderAboutPage();

  populateDots();
  initScrollProgress();
  initPointerSpotlight();
  initCardSpotlights();
  initReveals();
  initCopyHandlers();
  initDrawer();
})();
