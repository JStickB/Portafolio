(() => {
  "use strict";

  const STORAGE_KEY = "color-scheme";
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredScheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  }

  function applySchemeToMeta(scheme) {
    if (!colorSchemeMeta) return;
    colorSchemeMeta.content = scheme === "light" || scheme === "dark" ? scheme : "light dark";
  }

  function getSystemScheme() {
    return darkMediaQuery.matches ? "dark" : "light";
  }

  // Interruptor de dos estados siguiendo las buenas prácticas modernas
  function toggleTheme() {
    const stored = getStoredScheme();
    const system = getSystemScheme();
    const rendered = stored ?? system;
    const target = rendered === "dark" ? "light" : "dark";

    if (target === system) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Si el almacenamiento está bloqueado, se aplica igual en la página actual
      }
      applySchemeToMeta(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Si el almacenamiento está bloqueado, se aplica igual en la página actual
      }
      applySchemeToMeta(target);
    }
  }

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      applySchemeToMeta(getStoredScheme());
    }
  });

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", toggleTheme);
  });

  // ---------------------------------------------------------------------------
  // Separación del encabezado al hacer scroll
  // ---------------------------------------------------------------------------
  const siteHeader = document.getElementById("site-header");

  function syncHeaderState() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  syncHeaderState();
  window.addEventListener("scroll", syncHeaderState, { passive: true });

  // ---------------------------------------------------------------------------
  // Navegación móvil
  // ---------------------------------------------------------------------------
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMobileMenuOpen(open) {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("hidden", !open);
    if (open && siteHeader) {
      siteHeader.classList.add("is-scrolled");
    } else {
      syncHeaderState();
    }
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenuOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    });
  }

  // ---------------------------------------------------------------------------
  // Ilustraciones de vista previa para proyectos (SVG ligeros sin etiquetas encima)
  // ---------------------------------------------------------------------------
  function renderProjectPreview(type) {
    if (type === "sales") {
      return `
        <svg viewBox="0 0 480 240" class="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="salesBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#1e3a8a"/>
              <stop offset="100%" stop-color="#0b1220"/>
            </linearGradient>
          </defs>
          <rect width="480" height="240" fill="url(#salesBg)"/>
          <circle cx="420" cy="40" r="95" fill="#38bdf8" fill-opacity="0.14"/>
          <rect x="28" y="28" width="424" height="184" rx="12" fill="#0f172a" fill-opacity="0.78" stroke="#38bdf8" stroke-opacity="0.28"/>
          <circle cx="48" cy="46" r="3.5" fill="#94a3b8" fill-opacity="0.6"/>
          <circle cx="60" cy="46" r="3.5" fill="#94a3b8" fill-opacity="0.45"/>
          <circle cx="72" cy="46" r="3.5" fill="#94a3b8" fill-opacity="0.3"/>
          <rect x="96" y="42" width="112" height="8" rx="4" fill="#334155"/>

          <rect x="46" y="68" width="118" height="46" rx="8" fill="#1e293b"/>
          <rect x="58" y="79" width="44" height="6" rx="3" fill="#94a3b8"/>
          <rect x="58" y="93" width="76" height="10" rx="4" fill="#38bdf8"/>

          <rect x="178" y="68" width="118" height="46" rx="8" fill="#1e293b"/>
          <rect x="190" y="79" width="52" height="6" rx="3" fill="#94a3b8"/>
          <rect x="190" y="93" width="68" height="10" rx="4" fill="#2dd4bf"/>

          <rect x="310" y="68" width="124" height="46" rx="8" fill="#1e293b"/>
          <rect x="322" y="79" width="58" height="6" rx="3" fill="#94a3b8"/>
          <rect x="322" y="93" width="84" height="10" rx="4" fill="#f8fafc"/>

          <rect x="46" y="128" width="250" height="66" rx="8" fill="#1e293b" fill-opacity="0.75"/>
          <rect x="64" y="160" width="20" height="22" rx="4" fill="#38bdf8" fill-opacity="0.45"/>
          <rect x="94" y="150" width="20" height="32" rx="4" fill="#38bdf8" fill-opacity="0.65"/>
          <rect x="124" y="156" width="20" height="26" rx="4" fill="#38bdf8" fill-opacity="0.55"/>
          <rect x="154" y="140" width="20" height="42" rx="4" fill="#38bdf8"/>
          <rect x="184" y="146" width="20" height="36" rx="4" fill="#2dd4bf" fill-opacity="0.85"/>
          <rect x="214" y="136" width="20" height="46" rx="4" fill="#2dd4bf"/>
          <rect x="244" y="144" width="20" height="38" rx="4" fill="#38bdf8" fill-opacity="0.9"/>

          <rect x="310" y="128" width="124" height="66" rx="8" fill="#1e293b" fill-opacity="0.75"/>
          <rect x="322" y="140" width="68" height="7" rx="3.5" fill="#cbd5e1"/>
          <rect x="322" y="154" width="96" height="6" rx="3" fill="#475569"/>
          <rect x="322" y="166" width="82" height="6" rx="3" fill="#475569"/>
          <rect x="384" y="178" width="38" height="8" rx="4" fill="#2dd4bf"/>
        </svg>
      `;
    }

    if (type === "vet") {
      return `
        <svg viewBox="0 0 480 240" class="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="vetBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#115e59"/>
              <stop offset="100%" stop-color="#0b1220"/>
            </linearGradient>
          </defs>
          <rect width="480" height="240" fill="url(#vetBg)"/>
          <circle cx="80" cy="210" r="90" fill="#2dd4bf" fill-opacity="0.14"/>
          <rect x="28" y="28" width="424" height="184" rx="12" fill="#0f172a" fill-opacity="0.78" stroke="#2dd4bf" stroke-opacity="0.28"/>
          <circle cx="48" cy="46" r="3.5" fill="#94a3b8" fill-opacity="0.6"/>
          <circle cx="60" cy="46" r="3.5" fill="#94a3b8" fill-opacity="0.45"/>
          <circle cx="72" cy="46" r="3.5" fill="#94a3b8" fill-opacity="0.3"/>
          <rect x="96" y="42" width="132" height="8" rx="4" fill="#334155"/>

          <rect x="48" y="70" width="110" height="122" rx="10" fill="#1e293b"/>
          <circle cx="103" cy="112" r="22" fill="#2dd4bf" fill-opacity="0.16" stroke="#2dd4bf" stroke-opacity="0.5"/>
          <rect x="99" y="100" width="8" height="24" rx="2" fill="#2dd4bf"/>
          <rect x="91" y="108" width="24" height="8" rx="2" fill="#2dd4bf"/>
          <rect x="66" y="148" width="74" height="8" rx="4" fill="#cbd5e1"/>
          <rect x="76" y="162" width="54" height="6" rx="3" fill="#64748b"/>

          <rect x="174" y="70" width="258" height="34" rx="8" fill="#1e293b"/>
          <circle cx="192" cy="87" r="7" fill="#2dd4bf"/>
          <rect x="208" y="80" width="120" height="7" rx="3.5" fill="#e2e8f0"/>
          <rect x="208" y="91" width="76" height="5" rx="2.5" fill="#64748b"/>
          <rect x="366" y="80" width="52" height="14" rx="7" fill="#0f766e"/>

          <rect x="174" y="114" width="258" height="34" rx="8" fill="#1e293b"/>
          <circle cx="192" cy="131" r="7" fill="#38bdf8"/>
          <rect x="208" y="124" width="136" height="7" rx="3.5" fill="#e2e8f0"/>
          <rect x="208" y="135" width="88" height="5" rx="2.5" fill="#64748b"/>
          <rect x="366" y="124" width="52" height="14" rx="7" fill="#1d4ed8"/>

          <rect x="174" y="158" width="258" height="34" rx="8" fill="#1e293b"/>
          <circle cx="192" cy="175" r="7" fill="#94a3b8"/>
          <rect x="208" y="168" width="110" height="7" rx="3.5" fill="#e2e8f0"/>
          <rect x="208" y="179" width="64" height="5" rx="2.5" fill="#64748b"/>
          <rect x="366" y="168" width="52" height="14" rx="7" fill="#334155"/>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 480 240" class="w-full h-full object-cover" aria-hidden="true">
        <defs>
          <linearGradient id="hotelBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#0b1220"/>
          </linearGradient>
        </defs>
        <rect width="480" height="240" fill="url(#hotelBg)"/>
        <circle cx="420" cy="195" r="95" fill="#60a5fa" fill-opacity="0.14"/>
        <rect x="28" y="28" width="424" height="184" rx="12" fill="#0f172a" fill-opacity="0.78" stroke="#60a5fa" stroke-opacity="0.28"/>
        <circle cx="48" cy="46" r="3.5" fill="#94a3b8" fill-opacity="0.6"/>
        <circle cx="60" cy="46" r="3.5" fill="#94a3b8" fill-opacity="0.45"/>
        <circle cx="72" cy="46" r="3.5" fill="#94a3b8" fill-opacity="0.3"/>
        <rect x="96" y="42" width="132" height="8" rx="4" fill="#334155"/>

        <rect x="46" y="70" width="388" height="122" rx="10" fill="#1e293b" fill-opacity="0.82"/>
        <rect x="60" y="84" width="64" height="16" rx="4" fill="#334155"/>
        <rect x="136" y="84" width="138" height="16" rx="8" fill="#38bdf8"/>
        <rect x="286" y="84" width="132" height="16" rx="8" fill="#334155"/>

        <rect x="60" y="112" width="64" height="16" rx="4" fill="#334155"/>
        <rect x="136" y="112" width="76" height="16" rx="8" fill="#334155"/>
        <rect x="224" y="112" width="166" height="16" rx="8" fill="#2dd4bf"/>

        <rect x="60" y="140" width="64" height="16" rx="4" fill="#334155"/>
        <rect x="136" y="140" width="194" height="16" rx="8" fill="#60a5fa"/>
        <rect x="342" y="140" width="76" height="16" rx="8" fill="#334155"/>

        <rect x="60" y="168" width="64" height="10" rx="4" fill="#475569"/>
        <rect x="136" y="168" width="110" height="10" rx="5" fill="#94a3b8"/>
        <rect x="258" y="168" width="160" height="10" rx="5" fill="#334155"/>
      </svg>
    `;
  }

  // ---------------------------------------------------------------------------
  // Renderizado de la grilla de proyectos y filtro por pestañas
  // ---------------------------------------------------------------------------
  const projectsGrid = document.getElementById("projects-grid");
  const filterTabs = document.querySelectorAll("[data-project-filter]");
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  function renderProjects(filter = "all") {
    if (!projectsGrid) return;

    const filtered = projects.filter((project) => {
      if (filter === "available") return project.status !== "upcoming";
      if (filter === "upcoming") return project.status === "upcoming";
      return true;
    });

    projectsGrid.innerHTML = filtered
      .map((project) => {
        const isUpcoming = project.status === "upcoming";
        const statusColorClass = isUpcoming ? "text-muted" : "text-status-active font-semibold";
        const techList = project.technologies.join(" · ");

        const actionsHtml = isUpcoming
          ? `
            <div class="pt-5 mt-auto border-t hairline-divider">
              <p class="meta-copy">En planificación y arquitectura</p>
            </div>
          `
          : `
            <div class="pt-5 mt-auto border-t hairline-divider flex flex-wrap items-center justify-between gap-4">
              ${
                project.demoUrl
                  ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer"
                        class="btn-primary inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold">
                       <span>Ver proyecto</span>
                       <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                         <path d="M7 17L17 7M7 7h10v10"/>
                       </svg>
                     </a>`
                  : ""
              }
              ${
                project.repoUrl
                  ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer"
                        class="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors"
                        aria-label="Ver código de ${project.title} en GitHub">
                       <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                         <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                       </svg>
                       <span>GitHub</span>
                     </a>`
                  : ""
              }
            </div>
          `;

        return `
          <article class="project-card rounded-2xl overflow-hidden flex flex-col">
            <div class="aspect-[2/1] overflow-hidden border-b hairline-divider">
              ${renderProjectPreview(project.previewType)}
            </div>

            <div class="p-6 flex flex-col flex-1 gap-4">
              <div class="space-y-2">
                <p class="meta-copy">
                  <span>${project.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span class="${statusColorClass}">${project.statusLabel}</span>
                </p>
                <h3 class="text-base font-bold text-ink tracking-tight">${project.title}</h3>
                <p class="body-copy">${project.description}</p>
              </div>

              <p class="meta-copy" aria-label="Tecnologías usadas">${techList}</p>

              ${actionsHtml}
            </div>
          </article>
        `;
      })
      .join("");
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => t.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      renderProjects(tab.dataset.projectFilter);
    });
  });

  renderProjects("all");

  // ---------------------------------------------------------------------------
  // Copiado rápido de correo electrónico
  // ---------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailLabel = document.getElementById("copy-email-label");

  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "jonathanb.programmer@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        const original = copyEmailLabel.textContent;
        copyEmailLabel.textContent = "Correo copiado al portapapeles";
        setTimeout(() => {
          copyEmailLabel.textContent = original;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Animación de aparición al hacer scroll
  // ---------------------------------------------------------------------------
  const revealNodes = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealNodes.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    revealNodes.forEach((node) => observer.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
