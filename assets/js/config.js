/* ==========================================================================
   PORTFOLIO — CONFIGURATION
   --------------------------------------------------------------------------
   Toutes les informations modifiables du site sont dans ce fichier :
     • SITE       → identité, école, entreprise, contact, CV
     • DOCUMENTS  → documents téléchargeables, page par page

   Ajouter un document téléchargeable :
     1. Dépose le fichier dans le dossier documents/<page>/
        (ex : documents/e5/tableau-de-synthese.xlsx)
     2. Indique son chemin dans le champ « fichier » de l'élément voulu.
   Un élément sans « fichier » ni « lien » s'affiche avec la mention « À venir ».
   ========================================================================== */

window.SITE = {
  nom: "Paul Lechevallier",
  initiales: "PL",
  formation: "BTS SIO option SISR",
  promo: "2025 – 2027",
  poste: "Support client",
  depuis: "Septembre 2025",
  localisation: "Caen, Normandie",
  statut: "En alternance",
  enRedaction: false, // mention « Site en cours de rédaction »

  ecole: {
    role: "École",
    nom: "Caen",
    url: "",
  },
  entreprise: {
    role: "Alternance",
    nom: "RMAN Sync",
    url: "",
  },

  contact: {
    email: "paullechevallier99@gmail.com",
    linkedin: "https://www.linkedin.com/in/paul-lechevallier-2b2532324/",
    github: "https://github.com/paullechevallier99-web",
  },

  cv: {
    fr: "documents/cv/CV_Paul_Lechevallier_public.pdf",
    en: "",
  },

  // Échelle de niveaux de la page Compétences (de 1 à 4)
  echelle: [
    "Notions : vu en cours",
    "Initié : utilisé en TP guidé",
    "Pratiqué : mis en œuvre dans un projet",
    "Maîtrisé : utilisé en autonomie au quotidien",
  ],

  // Niveaux affichés sur la page Compétences : [nom, niveau de 1 à 4, preuve]
  niveaux: [
    {
      groupe: "Réseaux et sécurité",
      items: [
        ["VLAN, routage et commutation", 3, "Réseau segmenté en VLAN"],
        ["TCP/IP et plan d'adressage", 3, "Réseau VLAN, infra-pme"],
        ["Pare-feu et ACL", 3, "ACL Cisco, UFW et DOCKER-USER"],
        ["HTTPS, TLS et certificats", 3, "TP Nextcloud, CA interne infra-pme"],
        ["Reverse proxy", 3, "NGINX (Nextcloud), Traefik (infra-pme)"],
        ["SSH et accès par clé", 3, "Serveur Debian, bastion infra-pme"],
        ["DHCP", 2, "Réseau segmenté en VLAN"],
        ["DNS, Active Directory et VPN", 1, "Cours de formation"],
      ],
    },
    {
      groupe: "Systèmes et conteneurs",
      items: [
        ["Linux Debian et Bash", 3, "Serveur Debian, 6 VM infra-pme"],
        ["Virtualisation Proxmox", 3, "infra-pme"],
        ["Docker et Docker Compose", 3, "TP Nextcloud, infra-pme"],
        ["Sauvegarde et restauration", 3, "restic (reprise en 6 min), dump SQL"],
        ["Supervision et alertes", 3, "Prometheus, Grafana, Alertmanager"],
        ["Haute disponibilité", 3, "keepalived (VRRP), bascule testée dans infra-pme"],
        ["Windows Server", 2, "TP de formation"],
        ["Kubernetes", 1, "Cours de formation"],
      ],
    },
    {
      groupe: "Automatisation",
      items: [
        ["Terraform", 3, "infra-pme"],
        ["Ansible", 3, "9 rôles testés avec Molecule"],
        ["Git et GitHub", 3, "Tous les projets"],
        ["Intégration continue", 3, "GitHub Actions, Trivy, Renovate"],
      ],
    },
    {
      groupe: "Développement et outils métier",
      items: [
        ["Zendesk", 4, "Support client RMAN Sync"],
        ["Wrike", 3, "Suivi des tâches RMAN Sync"],
        ["Python et Flask", 3, "API Zendesk et Wrike"],
        ["API REST et Postman", 3, "API Zendesk et Wrike"],
        ["HTML, CSS et JavaScript", 3, "Site La Ressourcerie du Coin"],
        ["Charte graphique", 2, "Site La Ressourcerie du Coin"],
      ],
    },
  ],

  // Parcours affiché sur l'accueil (du plus récent au plus ancien)
  parcours: [
    {
      periode: "Depuis sept. 2025",
      titre: "Alternant au support client",
      lieu: "RMAN Sync",
      texte: "Support des utilisateurs de l'application Renovatio sur Zendesk, suivi des tâches dans Wrike, développement d'une API Flask qui synchronise les deux outils.",
    },
    {
      periode: "2025 – 2027",
      titre: "BTS SIO, option SISR",
      lieu: "Caen",
      texte: "Solutions d'infrastructure, systèmes et réseaux : réseaux, administration Linux et Windows Server, virtualisation, cybersécurité.",
    },
  ],
};

/* --------------------------------------------------------------------------
   DOCUMENTS
   Chaque page contient des groupes, chaque groupe une liste d'éléments :
     {
       titre:       "Titre affiché",
       description: "Courte description",
       tags:        ["Python", "Flask"],
       date:        "Décembre 2025",
       pages:       12,
       fichier:     "documents/e5/mon-document.pdf",  // fichier téléchargeable
       lien:        "https://…",                      // lien externe (facultatif)
       une:         true,                             // mis en avant sur l'accueil
     }
   Un même élément peut apparaître sur plusieurs pages (ex : PROJET_API).
   -------------------------------------------------------------------------- */
const PROJET_API = {
  titre: "API Flask : synchronisation Zendesk ↔ Wrike",
  description: "API REST en Python (Flask) qui relie Zendesk (tickets support) et Wrike (suivi des tâches) : création, mise à jour et clôture des tickets entre les deux plateformes, sans ressaisie. Testée avec Postman et documentée.",
  tags: ["Python", "Flask", "REST API", "Zendesk API", "Wrike API", "Postman", "Git"],
  date: "Oct. – déc. 2025",
  fichier: "documents/e5/Documentation-API-Zendesk-Wrike.pdf",
  une: true,
};

const PROJET_IMPORT = {
  titre: "API Flask : importation des tickets dans Zendesk",
  description: "Automatisation de l'importation des tickets clients de Wrike vers Zendesk, à partir d'exports CSV.",
  tags: ["Python", "Flask", "Zendesk API", "CSV", "Postman"],
  date: "2025 – 2026",
  fichier: "",
};

const PROJET_POWERSHELL = {
  titre: "Script PowerShell : extraction des tickets Wrike",
  description: "Script qui interroge l'API Wrike, filtre les tickets utiles et les exporte dans un fichier CSV exploitable.",
  tags: ["PowerShell", "API Wrike", "CSV"],
  date: "2025 – 2026",
  fichier: "",
};

const PROJET_INFRA = {
  titre: "infra-pme : socle d'hébergement reproductible",
  description: "L'infrastructure d'un cabinet comptable fictif sur la baie Proxmox du BTS : 6 VM créées et configurées par Terraform et Ansible, services en HTTPS derrière un point d'entrée doublé (keepalived, VRRP), supervision Prometheus avec alertes Discord, sauvegardes restic chiffrées. VM détruite puis remise en service avec ses données en 6 min 06 s.",
  tags: ["Proxmox VE", "Terraform", "Ansible", "Docker", "Traefik", "keepalived", "Prometheus", "Grafana", "Loki", "Redis", "restic", "Garage", "GitHub Actions", "Renovate"],
  date: "Nov. 2026",
  pages: 33,
  fichier: "documents/e6/E6-infra-pme-Dossier-Paul-Lechevallier-public.pdf",
  une: true,
};

const PROJET_DOCKER = {
  titre: "Infrastructure web sécurisée conteneurisée",
  description: "Services web sous Linux avec Docker : serveur NGINX en HTTPS, transfert de fichiers en SFTP et règles de pare-feu UFW pour limiter les accès.",
  tags: ["Ubuntu", "Docker", "NGINX", "HTTPS", "SFTP", "UFW"],
  date: "2025 – 2026",
  fichier: "",
};

const PROJET_VLAN = {
  titre: "Réseau d'entreprise segmenté en VLAN",
  description: "Routage inter-VLAN, serveur DHCP, ACL et pare-feu sur Cisco, avec le schéma réseau et la documentation technique.",
  tags: ["Cisco IOS", "VLAN", "DHCP", "ACL", "Packet Tracer"],
  date: "2025 – 2026",
  fichier: "",
};

const PROJET_DEBIAN = {
  titre: "Administration d'un serveur Debian",
  description: "Utilisateurs et droits, services Apache et SSH, sauvegardes automatiques par Cron et surveillance de base.",
  tags: ["Debian", "Bash", "Apache", "SSH", "Cron"],
  date: "2025 – 2026",
  fichier: "",
};

window.DOCUMENTS = {
  projets: [
    {
      groupe: "En entreprise chez RMAN Sync",
      items: [PROJET_API, PROJET_IMPORT, PROJET_POWERSHELL],
    },
    {
      groupe: "Systèmes et réseaux en formation",
      items: [PROJET_INFRA, PROJET_DOCKER, PROJET_VLAN, PROJET_DEBIAN],
    },
  ],

  competences: [
    {
      items: [
        { titre: "Certification", description: "Certificat ou attestation de formation à venir.", fichier: "" },
      ],
    },
  ],

  veille: [
    {
      items: [
        { titre: "Linux", description: "Noyau, namespaces et cgroups, distributions, durcissement du système et suivi des CVE.", fichier: "documents/veille/Veille-Linux.pdf" },
        { titre: "Docker", description: "Images, conteneurs, volumes et registres, cycle de déploiement, sécurité des images.", fichier: "documents/veille/Veille-Docker.pdf" },
        { titre: "Vault", description: "Gestion centralisée des secrets : moteurs, méthodes d'authentification, politiques, secrets dynamiques.", fichier: "documents/veille/Veille-Vault.pdf" },
        { titre: "Le Token", description: "JWT, jetons opaques et de session, flux OAuth 2.0, stockage et durée de vie des jetons.", fichier: "documents/veille/Veille-Token.pdf" },
        { titre: "Flask", description: "Micro-framework Python : routes, cycle d'une requête, extensions, sécurité d'une API.", fichier: "documents/veille/Veille-Flask.pdf" },
      ],
    },
  ],

  e5: [
    {
      groupe: "Documents officiels",
      items: [
        {
          titre: "Tableau de synthèse E5",
          description: "Récapitulatif des réalisations professionnelles et des compétences du bloc 1 mobilisées.",
          tags: ["Bloc 1"],
          fichier: "documents/e5/BTS SIO Paul - Tableau de synthèse.pdf",
        },
      ],
    },
    {
      groupe: "Projet API Zendesk ↔ Wrike",
      items: [
        {
          titre: "Documentation technique de l'API",
          description: "Routes, authentification, scénarios de test Postman et procédure de déploiement.",
          fichier: "documents/e5/Documentation-API-Zendesk-Wrike.pdf",
        },
      ],
    },
    {
      groupe: "Recensement du parc informatique",
      items: [
        {
          titre: "Méthodologie du recensement",
          description: "Contexte, périmètre, méthode en six étapes, fiche type, outils, mise à jour, livrables et points de vigilance.",
          date: "Nov. 2026",
          tags: ["B1.1"],
          fichier: "documents/e5/Methodologie-Recensement-Parc-Informatique.pdf",
        },
      ],
    },
    {
      groupe: "TP Nextcloud sous Docker",
      items: [
        {
          titre: "Schémas d'architecture",
          description: "Architecture existante en HTTP (Q3/2) et architecture proposée avec reverse proxy NGINX en HTTPS et deux réseaux séparés (Q3/3).",
          tags: ["Docker", "NGINX"],
          fichier: "documents/e5/TP-Docker-Nextcloud-schemas.pdf",
        },
      ],
    },
  ],

  e6_infra: [
    {
      items: [
        PROJET_INFRA,
        {
          titre: "Présentation orale",
          description: "Le support de la soutenance : besoin, architecture, sécurité, supervision, démonstration et reprise.",
          pages: 11,
          date: "Déc. 2026",
          fichier: "documents/e6/infra-pme-Presentation-E6-public.pdf",
          diaporama: { dossier: "documents/e6/presentation/", nombre: 11 },
        },
        {
          titre: "Plan d'architecture",
          description: "Les 6 VM et leurs services, l'adresse virtuelle du point d'entrée, le plan d'adressage, la matrice des flux et le contrôle de collision, en A4 paysage.",
          pages: 2,
          date: "Déc. 2026",
          fichier: "documents/e6/Plan_Architecture_infra-pme-public.pdf",
        },
        {
          titre: "Runbooks d'exploitation et de dépannage",
          description: "Les fiches de panne et d'exploitation versionnées dans le dépôt (symptômes, diagnostic, correction) : alertes, restauration, reconstruction d'une VM, exercice de reprise.",
          lien: "https://github.com/paullechevallier99-web/infra-pme/tree/main/docs/runbooks",
        },
        {
          titre: "Dépôt Git infra-pme",
          description: "Le code de l'infrastructure : Terraform, rôles Ansible, application factures et chaîne d'intégration continue. Aucun secret en clair.",
          lien: "https://github.com/paullechevallier99-web/infra-pme",
        },
      ],
    },
  ],

  e6_projet2: [
    {
      items: [
        { titre: "Dossier de réalisation", description: "Le dossier complet du projet 2.", fichier: "" },
        { titre: "Schéma d'architecture", description: "L'architecture du projet 2 sur une page.", fichier: "" },
      ],
    },
  ],

  // Documents affichés en bas de la page E6
};
