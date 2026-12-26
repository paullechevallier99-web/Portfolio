/* ==========================================================================
   PORTFOLIO — SCRIPT COMMUN
   Génère la barre latérale, le pied de page, le profil, le parcours,
   les tableaux de documents et le CV à partir de assets/js/config.js.
   Rien à modifier ici en temps normal.
   ========================================================================== */
(function () {
  "use strict";

  const SITE = window.SITE || {};
  const DOCUMENTS = window.DOCUMENTS || {};
  const PAGE = document.body.dataset.page || "";

  const NAV = [
    { id: "accueil", label: "Accueil", href: "index.html" },
    { id: "projets", label: "Projets", href: "projets.html" },
    { id: "competences", label: "Compétences", href: "competences.html" },
    { id: "veille", label: "Veille techno", href: "veille.html" },
    { id: "e5", label: "Épreuve E5", href: "e5.html" },
    { id: "e6", label: "Épreuve E6", href: "e6.html" },
  ];

  const ICON_PATHS = {
    menu: '<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    prev: '<polyline points="15 18 9 12 15 6"/>',
    next: '<polyline points="9 18 15 12 9 6"/>',
    expand: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
  };
  const icon = (name) =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ""}</svg>`;

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function extOf(path) {
    const m = /\.([a-z0-9]+)$/i.exec(String(path || "").split(/[?#]/)[0]);
    return m ? m[1].toLowerCase() : "";
  }
  function fileName(path) {
    const name = String(path).split(/[?#]/)[0].split("/").pop();
    try { return decodeURIComponent(name); } catch (e) { return name; }
  }
  function formatSize(bytes) {
    if (bytes < 1024) return `${bytes} o`;
    const units = ["Ko", "Mo", "Go"];
    let value = bytes / 1024;
    let i = 0;
    while (value >= 1024 && i < units.length - 1) { value /= 1024; i++; }
    return `${value.toLocaleString("fr-FR", { maximumFractionDigits: value < 10 ? 1 : 0 })} ${units[i]}`;
  }

  const FILE_TYPES = {
    pdf: "PDF", doc: "Word", docx: "Word", odt: "Texte", ppt: "PowerPoint", pptx: "PowerPoint",
    xls: "Excel", xlsx: "Excel", ods: "Tableur", csv: "CSV", zip: "Archive", rar: "Archive", "7z": "Archive",
    png: "Image", jpg: "Image", jpeg: "Image", svg: "Image", txt: "Texte", md: "Texte", mp4: "Vidéo",
    pkt: "Packet Tracer", py: "Python", ps1: "PowerShell",
  };
  const VIEWABLE = ["pdf", "png", "jpg", "jpeg", "gif", "webp", "svg", "txt", "mp4"];

  function orgLink(org) {
    if (!org || !org.nom) return "";
    return org.url ? `<a href="${esc(org.url)}" target="_blank" rel="noopener">${esc(org.nom)}</a>` : esc(org.nom);
  }

  function contactLinks() {
    const c = SITE.contact || {};
    return [
      c.email && { ico: "mail", key: "E-mail", label: c.email, href: `mailto:${c.email}`, ext: false },
      c.linkedin && { ico: "linkedin", key: "LinkedIn", label: c.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href: c.linkedin, ext: true },
      c.github && { ico: "github", key: "GitHub", label: c.github.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href: c.github, ext: true },
    ].filter(Boolean);
  }

  /* ---------- Barre latérale ---------- */
  function renderSidebar() {
    const side = document.getElementById("sidebar");
    if (!side) return;
    const parts = String(SITE.nom || "").split(" ");
    const first = parts.shift();
    const ecole = SITE.ecole || {};

    side.innerHTML = `
      <a class="skip-link" href="#contenu">Aller au contenu</a>
      <div class="sidebar-logo">Portfolio — BTS SIO</div>
      <a class="sidebar-name" href="index.html">${esc(first)} <span>${esc(parts.join(" "))}</span></a>
      <div class="sidebar-title">BTS SIO SISR · ${esc(ecole.nom || "")}</div>
      ${SITE.statut ? `<div class="sidebar-badge">${esc(SITE.statut)}</div>` : ""}
      <div class="sidebar-divider"></div>
      <nav aria-label="Navigation principale">
        <ul>
          ${NAV.map((n, i) => `<li><a href="${n.href}"${n.id === PAGE ? ' class="active" aria-current="page"' : ""}><span class="nav-num" aria-hidden="true">${String(i).padStart(2, "0")}</span>${esc(n.label)}</a></li>`).join("")}
        </ul>
      </nav>
      <div class="sidebar-contact">
        ${contactLinks().map((l) => `<a href="${esc(l.href)}"${l.ext ? ' target="_blank" rel="noopener"' : ""}>${icon(l.ico)}<span>${esc(l.label)}</span></a>`).join("")}
      </div>`;
  }

  /* ---------- Pied de page ---------- */
  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    footer.innerHTML = `<p>© ${new Date().getFullYear()} · ${esc(SITE.nom)} · BTS SIO SISR · ${esc((SITE.ecole || {}).nom || "")}</p>`;
  }

  /* ---------- Accueil : profil, parcours, contact ---------- */
  function renderProfile() {
    document.querySelectorAll("[data-draft]").forEach((el) => { el.hidden = !SITE.enRedaction; });

    const el = document.querySelector("[data-profile]");
    if (el) {
      const rows = [
        ["Formation", `BTS SIO ${esc(SITE.promo)}`],
        ["Option", "SISR", true],
        ["Entreprise", orgLink(SITE.entreprise), true],
        ["Poste", esc(SITE.poste)],
        ["Alternance depuis", esc(SITE.depuis)],
        ["Localisation", esc(SITE.localisation)],
      ].filter(([, v]) => v);
      el.innerHTML = rows.map(([k, v, blue]) => `<div class="info-row"><span class="info-key">${esc(k)}</span><span class="info-val${blue ? " blue" : ""}">${v}</span></div>`).join("");
    }

    const path = document.querySelector("[data-parcours]");
    if (path) {
      path.innerHTML = (SITE.parcours || []).map((p) => `
        <li>
          <span class="path-when">${esc(p.periode)}</span>
          <div>
            <h3>${esc(p.titre)}</h3>
            <p class="path-where">${esc(p.lieu)}</p>
            ${p.texte ? `<p>${esc(p.texte)}</p>` : ""}
          </div>
        </li>`).join("");
    }

    const contact = document.querySelector("[data-contact]");
    if (contact) {
      const cv = (SITE.cv || {}).fr;
      contact.innerHTML = contactLinks().map((l) => `
        <a class="contact-cell" href="${esc(l.href)}"${l.ext ? ' target="_blank" rel="noopener"' : ""}>
          <div class="contact-cell-label">${esc(l.key)}</div>
          <div class="contact-cell-val">${esc(l.label)}</div>
        </a>`).join("") + `
        <a class="contact-cell" href="${cv ? esc(encodeURI(cv)) : "#cv"}"${cv ? ` download="${esc(fileName(cv))}"` : ""}>
          <div class="contact-cell-label">Curriculum vitae</div>
          <div class="contact-cell-val">${cv ? "Télécharger mon CV ↓" : "Bientôt disponible"}</div>
        </a>`;
    }
  }

  /* ---------- Niveaux de compétences ---------- */
  function renderLevels() {
    const el = document.querySelector("[data-levels]");
    if (!el) return;
    const echelle = SITE.echelle || [];
    const court = (n) => (echelle[n - 1] || "").split(" : ")[0];
    const legende = echelle.length ? `
      <ol class="comp-scale">
        ${echelle.map((txt, i) => `<li><span class="comp-steps" aria-hidden="true">${[1, 2, 3, 4].map((s) => `<i class="${s <= i + 1 ? "on" : ""}"></i>`).join("")}</span>${esc(txt)}</li>`).join("")}
      </ol>` : "";
    el.innerHTML = legende + (SITE.niveaux || []).map((g) => `
      <div class="comp-category">
        <h3 class="sub-title">${esc(g.groupe)}</h3>
        <div class="comp-grid">
          ${g.items.map(([name, lvl, preuve]) => `
            <div class="comp-item">
              <div class="comp-text">
                <span class="comp-name">${esc(name)}</span>
                ${preuve ? `<span class="comp-proof">${esc(preuve)}</span>` : ""}
              </div>
              <span class="comp-steps" role="img" aria-label="${esc(name)} : niveau ${Number(lvl)} sur 4, ${esc(court(lvl))}">${[1, 2, 3, 4].map((s) => `<i class="${s <= lvl ? "on" : ""}"></i>`).join("")}</span>
              <span class="comp-pct" aria-hidden="true">${esc(court(lvl))}</span>
            </div>`).join("")}
        </div>
      </div>`).join("");

    const bars = el.querySelectorAll(".comp-bar");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      bars.forEach((b) => b.classList.add("loaded"));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll(".comp-bar").forEach((b) => b.classList.add("loaded"));
        obs.unobserve(e.target);
      });
    }, { threshold: 0.2 });
    el.querySelectorAll(".comp-category").forEach((c) => obs.observe(c));
  }

  /* ---------- Documents ---------- */
  function docCard(d) {
    const file = d.fichier || "";
    const ext = extOf(file);
    const pending = !file && !d.lien;
    const href = file ? esc(encodeURI(file)) : "";
    const type = pending ? "À venir" : file ? (FILE_TYPES[ext] || ext.toUpperCase() || "Fichier") : "Lien externe";
    const meta = [type, d.pages ? `${d.pages} ${d.pages > 1 ? "pages" : "page"}` : ""].filter(Boolean).join(" · ");

    const links = [];
    const view = d.apercu || (file && VIEWABLE.includes(ext) ? file : "");
    if (d.diaporama) links.push(`<button class="project-doc-link" type="button" data-slides-dir="${esc(d.diaporama.dossier)}" data-slides-count="${Number(d.diaporama.nombre)}">${icon("play")}Diaporama</button>`);
    else if (view) links.push(`<a class="project-doc-link" href="${esc(encodeURI(view))}" target="_blank" rel="noopener">${icon("eye")}Ouvrir</a>`);
    if (file) links.push(`<a class="project-doc-link is-main" href="${href}" download="${esc(fileName(file))}">${icon("download")}Télécharger</a>`);
    if (d.lien) links.push(`<a class="project-doc-link" href="${esc(d.lien)}" target="_blank" rel="noopener">${icon("external")}Voir</a>`);
    if (pending) links.push(`<span class="project-doc-link is-off">Bientôt disponible</span>`);

    return `
      <article class="project-card${pending ? " is-pending" : ""}"${file ? ` data-file="${href}"` : ""}>
        <div class="project-card-header">
          <div>
            <div class="project-card-num"><span>${esc(meta)}</span> <span data-size></span></div>
            <h3 class="project-card-title">${esc(d.titre)}</h3>
          </div>
          ${d.date ? `<div class="project-card-date">${esc(d.date)}</div>` : ""}
        </div>
        ${d.description ? `<div class="project-card-body"><p class="project-card-desc">${esc(d.description)}</p></div>` : ""}
        <div class="project-card-footer">
          ${(d.tags || []).length ? `<ul class="project-tags">${d.tags.map((t) => `<li class="project-tag">${esc(t)}</li>`).join("")}</ul>` : "<span></span>"}
          <div class="doc-links">${links.join("")}</div>
        </div>
      </article>`;
  }

  function renderDocs() {
    document.querySelectorAll("[data-docs]").forEach((el) => {
      const groups = DOCUMENTS[el.dataset.docs] || [];
      el.innerHTML = groups.length
        ? groups.map((g) => `
            <div class="doc-group">
              ${g.groupe ? `<h3 class="sub-title">${esc(g.groupe)}</h3>` : ""}
              ${(g.items || []).length ? `<div class="card-list">${g.items.map(docCard).join("")}</div>` : `<p class="empty">Aucun document pour le moment.</p>`}
            </div>`).join("")
        : `<p class="empty">Aucun document pour le moment.</p>`;
      checkFiles(el);
    });
  }

  function renderFeatured() {
    const el = document.querySelector("[data-featured]");
    if (!el) return;
    const featured = new Set();
    Object.values(DOCUMENTS).forEach((groups) => groups.forEach((g) => (g.items || []).forEach((d) => { if (d.une) featured.add(d); })));
    const section = el.closest("section");
    if (!featured.size) { if (section) section.hidden = true; return; }
    el.innerHTML = [...featured].map(docCard).join("");
    checkFiles(el);
  }

  // En ligne : affiche la taille des fichiers et signale ceux qui sont introuvables.
  function checkFiles(root) {
    if (!/^https?:$/.test(location.protocol) || !window.fetch) return;
    root.querySelectorAll("[data-file]").forEach((card) => {
      const sizeEl = card.querySelector("[data-size]");
      fetch(card.dataset.file, { method: "HEAD", cache: "no-store" })
        .then((res) => {
          if (!res.ok) { card.classList.add("is-missing"); sizeEl.textContent = "· fichier introuvable"; return; }
          const len = Number(res.headers.get("content-length"));
          if (len) sizeEl.textContent = `· ${formatSize(len)}`;
        })
        .catch(() => {});
    });
  }

  /* ---------- CV FR / EN ---------- */
  function renderCV() {
    const el = document.querySelector("[data-cv]");
    if (!el) return;
    const cv = SITE.cv || {};
    const langs = [
      { key: "fr", label: "Français", empty: "en français" },
      { key: "en", label: "Anglais", empty: "en anglais" },
    ];
    el.innerHTML = `
      <div class="cv-head">
        <span></span>
        <div class="cv-switch" role="tablist" aria-label="Langue du CV">
          ${langs.map((l, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-lang="${l.key}">${l.label}</button>`).join("")}
        </div>
      </div>
      <div class="cv-panel" role="tabpanel" data-cv-panel></div>`;
    const panel = el.querySelector("[data-cv-panel]");
    const buttons = el.querySelectorAll("[data-lang]");
    function show(key) {
      buttons.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.lang === key)));
      const lang = langs.find((l) => l.key === key);
      const file = cv[key];
      if (!file) {
        panel.innerHTML = `<p class="cv-empty">${icon("file")}Le CV ${lang.empty} sera bientôt consultable et téléchargeable ici.</p>`;
        return;
      }
      const href = esc(encodeURI(file));
      panel.innerHTML = `
        <div class="cv-bar">
          <span>${esc(fileName(file))}</span>
          <span class="doc-links">
            <a class="project-doc-link" href="${href}" target="_blank" rel="noopener">${icon("eye")}Ouvrir</a>
            <a class="project-doc-link is-main" href="${href}" download="${esc(fileName(file))}">${icon("download")}Télécharger</a>
          </span>
        </div>
        <iframe class="cv-frame" src="${href}#view=FitH" title="CV ${esc(lang.empty)}" loading="lazy"></iframe>`;
    }
    buttons.forEach((b) => b.addEventListener("click", () => show(b.dataset.lang)));
    show("fr");
  }

  /* Visionneuse : ouvre les PDF dans la page, sans nouvel onglet.
     Sur mobile, ou si le navigateur n'affiche pas les PDF, le lien s'ouvre normalement. */
  function setupViewer() {
    const canEmbed = () => navigator.pdfViewerEnabled !== false && window.matchMedia("(min-width: 768px)").matches;
    let box = null;
    let lastFocus = null;

    function build() {
      box = document.createElement("div");
      box.className = "viewer";
      box.hidden = true;
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.setAttribute("aria-labelledby", "viewer-title");
      box.innerHTML = `
        <div class="viewer-box">
          <div class="viewer-bar">
            <span class="viewer-title" id="viewer-title"></span>
            <span class="doc-links">
              <a class="project-doc-link" data-v="tab" target="_blank" rel="noopener">${icon("external")}Nouvel onglet</a>
              <a class="project-doc-link is-main" data-v="dl">${icon("download")}Télécharger</a>
              <button class="viewer-close" type="button" aria-label="Fermer">${icon("close")}</button>
            </span>
          </div>
          <iframe class="viewer-frame" title="Aperçu du document"></iframe>
        </div>`;
      document.body.appendChild(box);
      box.querySelector(".viewer-close").addEventListener("click", close);
      box.addEventListener("click", (e) => { if (e.target === box) close(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) close(); });
    }

    function open(url, title) {
      if (!box) build();
      lastFocus = document.activeElement;
      box.querySelector(".viewer-title").textContent = title;
      box.querySelector('[data-v="tab"]').href = url;
      const dl = box.querySelector('[data-v="dl"]');
      dl.href = url;
      dl.setAttribute("download", fileName(url));
      box.querySelector(".viewer-frame").src = `${url}#view=FitH`;
      box.hidden = false;
      document.body.classList.add("viewer-open");
      box.querySelector(".viewer-close").focus();
    }

    function close() {
      box.hidden = true;
      box.querySelector(".viewer-frame").src = "about:blank";
      document.body.classList.remove("viewer-open");
      if (lastFocus) lastFocus.focus();
    }

    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || a.hasAttribute("download") || a.closest(".viewer")) return;
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      if (extOf(a.getAttribute("href")) !== "pdf" || !canEmbed()) return;
      e.preventDefault();
      const card = a.closest(".project-card, .fiche-card");
      const heading = card && card.querySelector(".project-card-title, h3");
      const label = a.textContent.trim();
      const generic = !label || /^(ouvrir|lire la fiche)/i.test(label) || a.classList.contains("fiche-card");
      open(a.href, (!generic && label) || (heading && heading.textContent.trim()) || fileName(a.href));
    });
  }

  /* Diaporama plein écran : une image par diapositive (dossier/slide-01.jpg, slide-02.jpg, ...). */
  function setupSlideshow() {
    let box, img, counter, idle;
    let index = 0;
    let slides = [];

    function build() {
      box = document.createElement("div");
      box.className = "slideshow";
      box.hidden = true;
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.setAttribute("aria-label", "Diaporama");
      box.innerHTML = `
        <img class="slideshow-img" alt="">
        <button class="slideshow-nav is-prev" type="button" aria-label="Diapositive précédente">${icon("prev")}</button>
        <button class="slideshow-nav is-next" type="button" aria-label="Diapositive suivante">${icon("next")}</button>
        <div class="slideshow-bar">
          <span class="slideshow-count" aria-live="polite"></span>
          <span class="slideshow-actions">
            <button class="slideshow-btn" type="button" data-s="full" aria-label="Plein écran">${icon("expand")}</button>
            <button class="slideshow-btn" type="button" data-s="close" aria-label="Fermer">${icon("close")}</button>
          </span>
        </div>`;
      document.body.appendChild(box);
      img = box.querySelector(".slideshow-img");
      counter = box.querySelector(".slideshow-count");
      box.querySelector(".is-prev").addEventListener("click", () => go(index - 1));
      box.querySelector(".is-next").addEventListener("click", () => go(index + 1));
      img.addEventListener("click", (e) => go(e.offsetX < img.clientWidth / 3 ? index - 1 : index + 1));
      box.querySelector('[data-s="close"]').addEventListener("click", close);
      box.querySelector('[data-s="full"]').addEventListener("click", toggleFull);
      box.addEventListener("mousemove", wake);
      document.addEventListener("keydown", (e) => {
        if (box.hidden) return;
        const k = e.key;
        if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(k)) { e.preventDefault(); go(index + 1); }
        else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(k)) { e.preventDefault(); go(index - 1); }
        else if (k === "Home") go(0);
        else if (k === "End") go(slides.length - 1);
        else if (k === "Escape" && !document.fullscreenElement) close();
        else if (k === "f" || k === "F") toggleFull();
      });
      let startX = null;
      box.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
      box.addEventListener("touchend", (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) go(dx < 0 ? index + 1 : index - 1);
        startX = null;
      });
    }

    function wake() {
      box.classList.remove("is-idle");
      clearTimeout(idle);
      idle = setTimeout(() => box.classList.add("is-idle"), 2500);
    }

    function go(i) {
      index = Math.max(0, Math.min(slides.length - 1, i));
      img.src = slides[index];
      img.alt = `Diapositive ${index + 1} sur ${slides.length}`;
      counter.textContent = `${index + 1} / ${slides.length}`;
      box.querySelector(".is-prev").disabled = index === 0;
      box.querySelector(".is-next").disabled = index === slides.length - 1;
      if (slides[index + 1]) new Image().src = slides[index + 1];
      wake();
    }

    function toggleFull() {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (box.requestFullscreen) box.requestFullscreen().catch(() => {});
    }

    function open(dir, count) {
      if (!box) build();
      slides = Array.from({ length: count }, (_, i) => `${dir}slide-${String(i + 1).padStart(2, "0")}.jpg`);
      box.hidden = false;
      document.body.classList.add("viewer-open");
      if (box.requestFullscreen) box.requestFullscreen().catch(() => {});
      go(0);
    }

    function close() {
      if (document.fullscreenElement) document.exitFullscreen();
      box.hidden = true;
      document.body.classList.remove("viewer-open");
    }

    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-slides-dir]");
      if (!b) return;
      e.preventDefault();
      open(b.dataset.slidesDir, Number(b.dataset.slidesCount) || 1);
    });
  }

  renderSidebar();
  renderFooter();
  renderProfile();
  renderLevels();
  renderFeatured();
  renderDocs();
  renderCV();
  setupViewer();
  setupSlideshow();
})();
