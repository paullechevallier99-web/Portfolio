/* ==========================================================================
   PAGE ROADMAP DEVOPS
   Liste des compétences de roadmap.sh/devops, progression pondérée
   (une compétence recommandée compte 5 fois plus), mode édition et export.
   Les données sont dans assets/js/roadmap-data.js.
   ========================================================================== */
(function () {
  "use strict";
  const R=[
  ['lang','Langage de programmation','Écrire des scripts et des outils pour automatiser.',[['python','Python',1],['go','Go',1],['ruby','Ruby'],['rust','Rust'],['js','JavaScript / Node.js']]],
  ['os','Système d\'exploitation','Installer, administrer et dépanner les serveurs.',[['ubuntu','Ubuntu / Debian',1],['suse','SUSE Linux'],['rhel','RHEL / dérivés'],['freebsd','FreeBSD'],['openbsd','OpenBSD'],['netbsd','NetBSD'],['windows','Windows']]],
  ['term','Terminal','Être à l\'aise en ligne de commande pour administrer et diagnostiquer.',[['bash','Bash',1],['pwsh','PowerShell'],['editors','Vim / Nano / Emacs'],['textm','Manipulation de texte'],['procmon','Surveillance des processus'],['perfmon','Surveillance des performances'],['nettools','Outils réseau']]],
  ['vcs','Gestion de versions','Versionner le code et la configuration.',[['git','Git',1]]],
  ['vcsh','Hébergement de dépôts','Héberger, partager et faire relire le code.',[['github','GitHub',1],['gitlab','GitLab'],['bitbucket','Bitbucket']]],
  ['net','Réseaux et protocoles','Comprendre ce qui circule entre les machines.',[['osi','Modèle OSI'],['dns','DNS'],['http','HTTP'],['https','HTTPS'],['tls','SSL / TLS'],['ssh','SSH'],['ftp','FTP / SFTP'],['smtp','SMTP'],['imap','IMAP'],['pop3s','POP3S'],['dmarc','DMARC'],['spf','SPF'],['dkim','DomainKeys (DKIM)'],['greylist','Listes blanches / grises']]],
  ['setup','Mettre en place','Savoir ce qu\'est chaque brique et la configurer.',[['fproxy','Proxy direct'],['rproxy','Proxy inverse'],['cache','Serveur de cache'],['lb','Répartiteur de charge'],['fw','Pare-feu']]],
  ['web','Serveurs web','Servir des applications et des sites.',[['nginx','Nginx',1],['apache','Apache'],['caddy','Caddy'],['tomcat','Tomcat'],['iis','IIS']]],
  ['cont','Conteneurs','Empaqueter une application avec ses dépendances.',[['docker','Docker',1],['lxc','LXC']]],
  ['cloud','Fournisseurs cloud','Héberger l\'infrastructure chez un fournisseur.',[['aws','AWS',1],['azure','Azure'],['gcp','Google Cloud'],['do','DigitalOcean'],['alibaba','Alibaba Cloud'],['hetzner','Hetzner'],['contabo','Contabo']]],
  ['srvless','Serverless et PaaS','Déployer sans gérer de serveur.',[['lambda','AWS Lambda',1],['azfn','Azure Functions'],['gcpfn','GCP Functions'],['cloudflare','Cloudflare'],['vercel','Vercel'],['netlify','Netlify'],['heroku','Heroku'],['railway','Railway'],['render','Render']]],
  ['prov','Provisionnement (IaC)','Décrire l\'infrastructure dans du code.',[['terraform','Terraform',1],['pulumi','Pulumi'],['cdk','AWS CDK'],['cfn','CloudFormation']]],
  ['conf','Gestion de configuration','Configurer de nombreux serveurs de façon reproductible.',[['ansible','Ansible',1],['chef','Chef'],['puppet','Puppet'],['salt','Salt']]],
  ['cicd','CI / CD','Tester et déployer automatiquement à chaque modification.',[['gha','GitHub Actions',1],['glci','GitLab CI',1],['jenkins','Jenkins',1],['circle','CircleCI'],['teamcity','TeamCity'],['buildkite','Buildkite'],['octopus','Octopus Deploy']]],
  ['sec','Gestion des secrets','Stocker mots de passe et clés hors du code.',[['vault','HashiCorp Vault',1],['sealed','Sealed Secrets'],['sops','SOPS'],['eso','External Secrets (ESO)'],['consulsec','Consul'],['cloudsec','Outils des clouds']]],
  ['mon','Supervision de l\'infrastructure','Mesurer l\'état des machines et alerter.',[['prom','Prometheus',1],['grafana','Grafana',1],['zabbix','Zabbix'],['datadog','Datadog']]],
  ['logs','Gestion des journaux','Centraliser et analyser les logs.',[['elk','Elastic Stack',1],['loki','Loki'],['graylog','Graylog'],['splunk','Splunk'],['papertrail','Papertrail']]],
  ['orch','Orchestration de conteneurs','Faire tourner des conteneurs à grande échelle.',[['k8s','Kubernetes',1],['managedk8s','GKE / EKS / AKS'],['ecs','AWS ECS / Fargate'],['swarm','Docker Swarm'],['openshift','OpenShift']]],
  ['art','Gestion des artefacts','Stocker les paquets et images produits par les builds.',[['artifactory','Artifactory'],['nexus','Nexus'],['cloudsmith','Cloudsmith']]],
  ['gitops','GitOps','Le dépôt Git comme source de vérité du déploiement.',[['argocd','Argo CD',1],['flux','FluxCD']]],
  ['mesh','Service mesh','Gérer le trafic entre microservices.',[['istio','Istio',1],['linkerd','Linkerd'],['consul','Consul'],['envoy','Envoy']]],
  ['pat','Patrons de conception cloud','Concevoir des systèmes fiables et maintenables.',[['avail','Disponibilité'],['datam','Gestion des données'],['design','Conception et mise en œuvre'],['mgmt','Gestion et supervision']]],
  ['apm','Observabilité applicative','Suivre le comportement des applications en production.',[['jaeger','Jaeger'],['newrelic','New Relic'],['apmdd','Datadog APM'],['apmprom','Prometheus (métriques applicatives)'],['otel','OpenTelemetry',1],['dynatrace','Dynatrace']]]
  ];

  /* ---------- État ---------- */
  const T = {};
  R.forEach(([sid, st, , ks]) => ks.forEach(([id, n, r]) => (T[id] = { id, n, r: !!r, sid, st })));
  const ALL = Object.keys(T), REC = ALL.filter((i) => T[i].r);
  const LBL = ["À voir", "En cours", "Validée"], W = 5, LK = "roadmap-devops-paul";
  const $ = (i) => document.getElementById(i);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clean = (o) => ({
    s: [0, 1, 2].includes(+o.s) ? +o.s : 0,
    d: /^\d{4}-\d{2}-\d{2}$/.test(o.d || "") ? o.d : "",
    p: String(o.p || "").slice(0, 2000),
    u: /^https:\/\//.test(o.u || "") ? String(o.u).slice(0, 500) : "",
  });
  const empty = (o) => !o || (!o.s && !o.d && !o.p && !o.u);
  const load = (src) => {
    const out = {};
    Object.entries((src && src.competences) || {}).forEach(([k, v]) => { if (T[k]) { const c = clean(v); if (!empty(c)) out[k] = c; } });
    return out;
  };
  const BASE = window.ROADMAP_DATA || { profil: { name: "", opt: "SISR" }, competences: {} };
  let P = load(BASE), local = false;
  try { const l = JSON.parse(localStorage.getItem(LK) || "null"); if (l && l.competences) { P = load(l); local = true; } } catch (e) {}
  let F = "all", Q = "", RC = false, EDIT = false, cur = null, undo = [];

  const st = (i) => (P[i] ? P[i].s : 0);
  const wt = (i) => (T[i].r ? W : 1);
  const wpct = (ids) => { let a = 0, t = 0; ids.forEach((i) => { t += wt(i); if (st(i) === 2) a += wt(i); }); return t ? Math.round((a / t) * 100) : 0; };
  const cnt = (ids) => { const c = [0, 0, 0]; ids.forEach((i) => c[st(i)]++); return c; };
  const fdate = (d) => (d ? new Date(d + "T12:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : "");

  const toast = (m) => { const t = $("rm-toast"); t.textContent = m; t.style.display = "block"; clearTimeout(toast.h); toast.h = setTimeout(() => (t.style.display = "none"), 3500); };
  const persist = () => {
    try { localStorage.setItem(LK, JSON.stringify({ profil: BASE.profil, competences: P })); local = true; } catch (e) { toast("Le navigateur refuse l'enregistrement local"); }
  };

  /* ---------- Rendu ---------- */
  function renderStats() {
    const c = cnt(ALL);
    $("st-pct").innerHTML = wpct(ALL) + "<span>%</span>";
    $("st-rec").innerHTML = REC.filter((i) => st(i) === 2).length + "<span>/" + REC.length + "</span>";
    $("st-val").textContent = c[2];
    $("st-cur").textContent = c[1];
    $("rm-local").hidden = !local;
  }
  function renderPath() {
    const q = Q.trim().toLowerCase();
    let any = false;
    $("rm-path").innerHTML = R.map(([sid, t, d, ks]) => {
      const ids = ks.map((k) => k[0]), c = cnt(ids), p = wpct(ids);
      const vis = ks.filter(([id, n, r]) => (!RC || r) && (F === "all" || st(id) == F) && (!q || n.toLowerCase().includes(q) || t.toLowerCase().includes(q)));
      if (!vis.length) return "";
      any = true;
      return `<div class="rm-sec" style="--p:${p}"><span class="rm-dot"></span>
        <div class="rm-sh"><h3>${t}</h3><span><b>${c[2]}</b> / ${ids.length} validée${c[2] > 1 ? "s" : ""}${c[1] ? " · " + c[1] + " en cours" : ""}</span></div>
        <p>${d}</p><div class="rm-prog"><i style="width:${p}%"></i></div>
        <div class="rm-chips">${vis.map(([id, n, r]) => `<button type="button" class="rm-chip" data-id="${id}" data-s="${st(id)}" aria-label="${esc(n)} : ${LBL[st(id)]}"><span class="st"></span>${n}${r ? '<span class="rec">reco</span>' : ""}</button>`).join("")}</div></div>`;
    }).join("");
    $("rm-empty").hidden = any;
  }
  function render() { renderStats(); renderPath(); }

  /* ---------- Fenêtre de détail ---------- */
  const dlg = $("rm-dlg");
  function openT(id) {
    cur = id;
    const o = P[id] || clean({});
    $("rm-dsec").textContent = T[id].st;
    $("rm-dtit").textContent = T[id].n;
    $("rm-fields").hidden = !EDIT;
    $("rm-save").hidden = !EDIT;
    $("rm-view").hidden = EDIT;
    if (EDIT) {
      $("rm-s" + o.s).checked = true; $("rm-fd").value = o.d; $("rm-fp").value = o.p; $("rm-fu").value = o.u;
    } else {
      const rows = [["Statut", esc(LBL[o.s])]];
      if (o.d) rows.push(["Date", esc(fdate(o.d))]);
      rows.push(["Preuve", o.p ? esc(o.p) : "Pas encore de preuve."]);
      if (o.u) rows.push(["Lien", `<a href="${esc(o.u)}" target="_blank" rel="noopener">${esc(o.u.replace(/^https:\/\//, ""))}</a>`]);
      if (T[id].r) rows.push(["Roadmap", "Choix recommandé du domaine"]);
      $("rm-view").innerHTML = "<dl>" + rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("") + "</dl>";
    }
    dlg.showModal();
  }
  const formVal = () => ({
    s: +((document.querySelector("#rm-frm [name=s]:checked") || {}).value || 0),
    d: $("rm-fd").value, p: $("rm-fp").value.trim(), u: $("rm-fu").value.trim(),
  });
  function set(id, val, rec = true) {
    if (rec) { undo.push([id, P[id] ? { ...P[id] } : null]); $("rm-undo").disabled = false; }
    if (!val || empty(val)) delete P[id]; else P[id] = val;
    persist(); render();
  }
  document.querySelectorAll("#rm-frm [name=s]").forEach((r) => r.addEventListener("change", () => {
    if (r.value === "2" && !$("rm-fd").value) { const n = new Date(); $("rm-fd").value = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`; }
  }));
  $("rm-frm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!EDIT) return dlg.close();
    const v = formVal();
    if (v.u && !/^https:\/\//.test(v.u)) return toast("Le lien doit commencer par https://");
    set(cur, clean(v)); dlg.close(); toast(T[cur].n + " : " + LBL[v.s]);
  });
  $("rm-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  $("rm-path").addEventListener("click", (e) => { const b = e.target.closest(".rm-chip"); if (b) openT(b.dataset.id); });

  /* ---------- Filtres ---------- */
  $("rm-q").addEventListener("input", (e) => { Q = e.target.value; renderPath(); });
  $("rm-fs").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    F = b.dataset.f; document.querySelectorAll("#rm-fs button").forEach((x) => x.setAttribute("aria-pressed", x === b)); renderPath();
  });
  $("rm-rec").addEventListener("click", (e) => { RC = !RC; e.currentTarget.setAttribute("aria-pressed", RC); renderPath(); });

  /* ---------- Édition, export, import ---------- */
  $("rm-edit").addEventListener("click", (e) => { EDIT = !EDIT; e.currentTarget.setAttribute("aria-pressed", EDIT); $("rm-edit-tools").hidden = !EDIT; toast(EDIT ? "Mode édition : clique sur une compétence pour la modifier" : "Mode lecture"); });
  $("rm-undo").addEventListener("click", () => { const u = undo.pop(); $("rm-undo").disabled = !undo.length; if (u) { set(u[0], u[1], false); toast("Modification annulée"); } });
  $("rm-reset").addEventListener("click", () => {
    try { localStorage.removeItem(LK); } catch (e) {}
    P = load(BASE); local = false; undo = []; $("rm-undo").disabled = true; render(); toast("Version en ligne rétablie");
  });
  $("rm-exp").addEventListener("click", () => {
    const n = new Date(), maj = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
    const data = { profil: BASE.profil, maj, competences: P };
    const txt = "/* Compétences validées sur la roadmap DevOps.\n   Ce fichier est remplacé par le bouton « Exporter » de la page roadmap.html. */\nwindow.ROADMAP_DATA = " + JSON.stringify(data, null, 1).replace(/</g, "\\u003c") + ";\n";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([txt], { type: "text/javascript" }));
    a.download = "roadmap-data.js"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast("Remplace assets/js/roadmap-data.js par ce fichier");
  });
  $("rm-impb").addEventListener("click", () => $("rm-imp").click());
  $("rm-imp").addEventListener("change", async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try {
      let t = await f.text();
      const i = t.indexOf("{"), j = t.lastIndexOf("}");
      const j2 = JSON.parse(t.slice(i, j + 1));
      const src = j2.competences ? j2 : { competences: j2 };
      P = load(src); persist(); undo = []; $("rm-undo").disabled = true; render();
      toast(Object.keys(P).length + " compétences importées");
    } catch (err) { toast("Fichier illisible"); }
    e.target.value = "";
  });

  render();
})();
