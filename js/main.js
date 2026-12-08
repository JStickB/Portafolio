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

  // Two-state toggle following modern-web-guidance:
  // Target is always the opposite of the currently rendered scheme.
  // If target matches system preference, remove stored value so site follows OS again.
  function toggleTheme() {
    const stored = getStoredScheme();
    const system = getSystemScheme();
    const rendered = stored ?? system;
    const target = rendered === "dark" ? "light" : "dark";

    if (target === system) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Storage blocked: still apply to current page
      }
      applySchemeToMeta(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Storage blocked: still apply to current page
      }
      applySchemeToMeta(target);
    }
  }

  // Sync theme across tabs
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      applySchemeToMeta(getStoredScheme());
    }
  });

  // Bind all theme toggle buttons (desktop + mobile)
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", toggleTheme);
  });

  // ---------------------------------------------------------------------------
  // Mobile Navigation
  // ---------------------------------------------------------------------------
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMobileMenuOpen(open) {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("hidden", !open);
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
  // Project Preview Illustrations (lightweight inline SVGs)
  // ---------------------------------------------------------------------------
  function renderProjectPreview(type) {
    if (type === "sales") {
      return `
        <svg viewBox="0 0 480 220" class="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="salesBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#1d4ed8"/>
              <stop offset="100%" stop-color="#0f172a"/>
            </linearGradient>
          </defs>
          <rect width="480" height="220" fill="url(#salesBg)"/>
          <circle cx="410" cy="40" r="95" fill="#38bdf8" fill-opacity="0.14"/>
          <!-- Window frame -->
          <rect x="28" y="24" width="424" height="172" rx="14" fill="#0f172a" fill-opacity="0.72" stroke="#38bdf8" stroke-opacity="0.32"/>
          <circle cx="48" cy="42" r="4" fill="#f87171"/>
          <circle cx="62" cy="42" r="4" fill="#fbbf24"/>
          <circle cx="76" cy="42" r="4" fill="#34d399"/>
          <rect x="100" y="37" width="120" height="10" rx="5" fill="#334155"/>
          <!-- KPI cards -->
          <rect x="46" y="64" width="118" height="44" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-opacity="0.22"/>
          <rect x="56" y="74" width="46" height="7" rx="3.5" fill="#94a3b8"/>
          <rect x="56" y="88" width="76" height="11" rx="4" fill="#38bdf8"/>

          <rect x="178" y="64" width="118" height="44" rx="8" fill="#1e293b" stroke="#2dd4bf" stroke-opacity="0.22"/>
          <rect x="188" y="74" width="52" height="7" rx="3.5" fill="#94a3b8"/>
          <rect x="188" y="88" width="68" height="11" rx="4" fill="#2dd4bf"/>

          <rect x="310" y="64" width="124" height="44" rx="8" fill="#1e293b" stroke="#60a5fa" stroke-opacity="0.22"/>
          <rect x="320" y="74" width="58" height="7" rx="3.5" fill="#94a3b8"/>
          <rect x="320" y="88" width="84" height="11" rx="4" fill="#f8fafc"/>

          <!-- Sales Bar Chart -->
          <rect x="46" y="120" width="250" height="62" rx="8" fill="#1e293b" fill-opacity="0.75"/>
          <rect x="64" y="152" width="20" height="20" rx="4" fill="#38bdf8" fill-opacity="0.5"/>
          <rect x="94" y="142" width="20" height="30" rx="4" fill="#38bdf8" fill-opacity="0.7"/>
          <rect x="124" y="148" width="20" height="24" rx="4" fill="#38bdf8" fill-opacity="0.6"/>
          <rect x="154" y="132" width="20" height="40" rx="4" fill="#38bdf8"/>
          <rect x="184" y="138" width="20" height="34" rx="4" fill="#2dd4bf" fill-opacity="0.85"/>
          <rect x="214" y="128" width="20" height="44" rx="4" fill="#2dd4bf"/>
          <rect x="244" y="136" width="20" height="36" rx="4" fill="#38bdf8" fill-opacity="0.9"/>

          <!-- POS Ticket preview -->
          <rect x="310" y="120" width="124" height="62" rx="8" fill="#1e293b" fill-opacity="0.75"/>
          <rect x="322" y="132" width="68" height="7" rx="3.5" fill="#cbd5e1"/>
          <rect x="322" y="146" width="96" height="6" rx="3" fill="#475569"/>
          <rect x="322" y="158" width="82" height="6" rx="3" fill="#475569"/>
          <rect x="384" y="168" width="38" height="8" rx="4" fill="#34d399"/>
        </svg>
      `;
    }

    if (type === "vet") {
      return `
        <svg viewBox="0 0 480 220" class="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="vetBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0f766e"/>
              <stop offset="100%" stop-color="#0f172a"/>
            </linearGradient>
          </defs>
          <rect width="480" height="220" fill="url(#vetBg)"/>
          <circle cx="80" cy="195" r="90" fill="#2dd4bf" fill-opacity="0.14"/>
          <rect x="28" y="24" width="424" height="172" rx="14" fill="#0f172a" fill-opacity="0.72" stroke="#2dd4bf" stroke-opacity="0.32"/>
          <circle cx="48" cy="42" r="4" fill="#f87171"/>
          <circle cx="62" cy="42" r="4" fill="#fbbf24"/>
          <circle cx="76" cy="42" r="4" fill="#34d399"/>
          <rect x="100" y="37" width="140" height="10" rx="5" fill="#334155"/>

          <!-- Medical cross badge -->
          <rect x="48" y="64" width="110" height="114" rx="10" fill="#1e293b"/>
          <circle cx="103" cy="104" r="22" fill="#2dd4bf" fill-opacity="0.16" stroke="#2dd4bf" stroke-opacity="0.5"/>
          <rect x="99" y="92" width="8" height="24" rx="2" fill="#2dd4bf"/>
          <rect x="91" y="100" width="24" height="8" rx="2" fill="#2dd4bf"/>
          <rect x="66" y="138" width="74" height="8" rx="4" fill="#cbd5e1"/>
          <rect x="76" y="152" width="54" height="6" rx="3" fill="#64748b"/>

          <!-- Patient appointments list -->
          <rect x="174" y="64" width="258" height="32" rx="8" fill="#1e293b"/>
          <circle cx="192" cy="80" r="7" fill="#2dd4bf"/>
          <rect x="208" y="74" width="120" height="7" rx="3.5" fill="#e2e8f0"/>
          <rect x="208" y="84" width="76" height="5" rx="2.5" fill="#64748b"/>
          <rect x="366" y="73" width="52" height="14" rx="7" fill="#0f766e"/>

          <rect x="174" y="105" width="258" height="32" rx="8" fill="#1e293b"/>
          <circle cx="192" cy="121" r="7" fill="#38bdf8"/>
          <rect x="208" y="115" width="136" height="7" rx="3.5" fill="#e2e8f0"/>
          <rect x="208" y="125" width="88" height="5" rx="2.5" fill="#64748b"/>
          <rect x="366" y="114" width="52" height="14" rx="7" fill="#1d4ed8"/>

          <rect x="174" y="146" width="258" height="32" rx="8" fill="#1e293b"/>
          <circle cx="192" cy="162" r="7" fill="#fbbf24"/>
          <rect x="208" y="156" width="110" height="7" rx="3.5" fill="#e2e8f0"/>
          <rect x="208" y="166" width="64" height="5" rx="2.5" fill="#64748b"/>
          <rect x="366" y="155" width="52" height="14" rx="7" fill="#334155"/>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 480 220" class="w-full h-full object-cover" aria-hidden="true">
        <defs>
          <linearGradient id="hotelBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#312e81"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
        </defs>
        <rect width="480" height="220" fill="url(#hotelBg)"/>
        <circle cx="420" cy="180" r="95" fill="#818cf8" fill-opacity="0.16"/>
        <rect x="28" y="24" width="424" height="172" rx="14" fill="#0f172a" fill-opacity="0.74" stroke="#818cf8" stroke-opacity="0.34"/>
        <circle cx="48" cy="42" r="4" fill="#f87171"/>
        <circle cx="62" cy="42" r="4" fill="#fbbf24"/>
        <circle cx="76" cy="42" r="4" fill="#34d399"/>
        <rect x="100" y="37" width="132" height="10" rx="5" fill="#334155"/>

        <!-- Room availability calendar grid -->
        <rect x="46" y="64" width="388" height="114" rx="10" fill="#1e293b" fill-opacity="0.8"/>
        <!-- Row 1 -->
        <rect x="60" y="78" width="64" height="16" rx="4" fill="#334155"/>
        <rect x="136" y="78" width="138" height="16" rx="8" fill="#38bdf8"/>
        <rect x="286" y="78" width="132" height="16" rx="8" fill="#334155"/>
        <!-- Row 2 -->
        <rect x="60" y="104" width="64" height="16" rx="4" fill="#334155"/>
        <rect x="136" y="104" width="76" height="16" rx="8" fill="#334155"/>
        <rect x="224" y="104" width="166" height="16" rx="8" fill="#2dd4bf"/>
        <!-- Row 3 -->
        <rect x="60" y="130" width="64" height="16" rx="4" fill="#334155"/>
        <rect x="136" y="130" width="194" height="16" rx="8" fill="#818cf8"/>
        <rect x="342" y="130" width="76" height="16" rx="8" fill="#334155"/>
        <!-- Row 4 -->
        <rect x="60" y="156" width="64" height="10" rx="4" fill="#475569"/>
        <rect x="136" y="156" width="110" height="10" rx="5" fill="#fbbf24" fill-opacity="0.85"/>
        <rect x="258" y="156" width="160" height="10" rx="5" fill="#334155"/>
      </svg>
    `;
  }

  // ---------------------------------------------------------------------------
  // Render Projects Grid + Filter
  // ---------------------------------------------------------------------------
  const projectsGrid = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll("[data-project-filter]");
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
        const badgeClass = isUpcoming
          ? "bg-slate-950/80 text-amber-300 border border-amber-400/35"
          : "bg-slate-950/80 text-teal-300 border border-teal-400/35";
        const dotClass = isUpcoming ? "bg-amber-400" : "bg-teal-400 animate-pulse";

        const techHtml = project.technologies
          .map(
            (tech) =>
              `<span class="tech-pill font-mono-code text-xs px-2.5 py-1 rounded-md">${tech}</span>`
          )
          .join("");

        const actionsHtml = isUpcoming
          ? `
            <div class="pt-4 mt-auto border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <span class="inline-flex items-center gap-2 text-xs font-medium text-muted">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                </svg>
                En planificación y arquitectura
              </span>
              <span class="text-xs font-mono-code text-muted px-2.5 py-1 rounded-md surface-subtle">Próximamente</span>
            </div>
          `
          : `
            <div class="pt-4 mt-auto border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
              ${
                project.demoUrl
                  ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer"
                        class="btn-primary flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold">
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
                        class="btn-secondary inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
                        aria-label="Ver repositorio de ${project.title} en GitHub">
                       <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                         <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                       </svg>
                       <span>Código</span>
                     </a>`
                  : ""
              }
            </div>
          `;

        return `
          <article class="surface-card surface-card-hover rounded-2xl overflow-hidden flex flex-col">
            <div class="relative h-48 overflow-hidden border-b border-[var(--border-subtle)]">
              ${renderProjectPreview(project.previewType)}
              <div class="absolute top-3.5 left-3.5 flex items-center gap-2">
                <span class="${badgeClass} inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-md">
                  <span class="w-1.5 h-1.5 rounded-full ${dotClass}"></span>
                  ${project.statusLabel}
                </span>
              </div>
              <div class="absolute bottom-3 left-3.5">
                <span class="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-950/70 text-slate-200 backdrop-blur-sm">
                  ${project.category}
                </span>
              </div>
            </div>

            <div class="p-6 flex flex-col flex-1 gap-4">
              <div>
                <h3 class="text-lg font-bold text-ink tracking-tight">${project.title}</h3>
                <p class="mt-2 text-sm leading-relaxed text-body">${project.description}</p>
              </div>

              <div class="flex flex-wrap gap-1.5" aria-label="Tecnologías usadas">
                ${techHtml}
              </div>

              ${actionsHtml}
            </div>
          </article>
        `;
      })
      .join("");
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((b) => b.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      renderProjects(button.dataset.projectFilter);
    });
  });

  renderProjects("all");

  // ---------------------------------------------------------------------------
  // Copy email helper
  // ---------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailLabel = document.getElementById("copy-email-label");

  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "jonathanb.programmer@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        const original = copyEmailLabel.textContent;
        copyEmailLabel.textContent = "¡Correo copiado!";
        setTimeout(() => {
          copyEmailLabel.textContent = original;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Reveal on scroll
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
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealNodes.forEach((node) => observer.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
  }

  // Dynamic footer year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
