/* Compétences validées sur la roadmap DevOps.
   Ce fichier est remplacé par le bouton « Exporter » de la page roadmap.html. */
window.ROADMAP_DATA = {
 "profil": {
  "name": "Paul Lechevallier",
  "opt": "SISR"
 },
 "maj": "2026-12-17",
 "competences": {
  "ansible": {
   "d": "2026-11-30",
   "p": "infra-pme : 9 rôles Ansible testés avec Molecule (dont keepalived pour l'adresse virtuelle), second passage à changed=0, secrets dans Ansible Vault.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "apache": {
   "d": "",
   "p": "Apache déployé et configuré sur le serveur Debian de formation.",
   "s": 2,
   "u": ""
  },
  "apmprom": {
   "d": "2026-11-30",
   "p": "Métriques des applications d'infra-pme collectées par Prometheus toutes les 30 s.",
   "s": 1,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "avail": {
   "d": "2026-11-30",
   "p": "infra-pme : VM détruite puis remise en service avec ses données en 6 min 06 s (objectif 1 h), restauration restic testée chaque semaine ; point d'entrée HTTPS doublé (edge et edge2, keepalived/VRRP) avec bascule automatique testée.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "bash": {
   "d": "",
   "p": "Serveur Debian : scripts de sauvegarde automatique lancés par Cron, administration en ligne de commande.",
   "s": 2,
   "u": ""
  },
  "dns": {
   "d": "",
   "p": "DNS vu en cours de formation ; noms *.lab.internal utilisés dans infra-pme.",
   "s": 1,
   "u": ""
  },
  "docker": {
   "d": "2026-11-30",
   "p": "Nextcloud + MariaDB avec Docker Compose (volumes, réseau dédié, mise à jour sans perte) ; conteneurs non root en lecture seule dans infra-pme.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "ftp": {
   "d": "",
   "p": "Transfert de fichiers en SFTP dans l'infrastructure web conteneurisée, accès limités par UFW.",
   "s": 2,
   "u": ""
  },
  "fw": {
   "d": "2026-11-30",
   "p": "ACL Cisco sur le réseau en VLAN ; UFW entrant refusé par défaut sur chaque VM et filtrage de la chaîne DOCKER-USER (infra-pme).",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "gha": {
   "d": "2026-11-30",
   "p": "CI d'infra-pme : lint, tests, scan Trivy bloquant, image publiée sur GHCR ; mises à jour Renovate vérifiées par la CI.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "git": {
   "d": "2026-11-30",
   "p": "Git sur tous les projets : API Zendesk et Wrike, site vitrine, infra-pme (tout versionné, aucun secret dans le dépôt).",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web"
  },
  "github": {
   "d": "2026-11-30",
   "p": "Dépôt public infra-pme avec CI, images publiées sur GHCR ; site vitrine hébergé sur GitHub Pages.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "grafana": {
   "d": "2026-11-30",
   "p": "Tableaux de bord Grafana de la VM de supervision d'infra-pme.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "http": {
   "d": "2025-12-17",
   "p": "API REST Flask qui échange en HTTP avec les API Zendesk et Wrike ; redirection 80 vers 443 dans Traefik (infra-pme).",
   "s": 2,
   "u": ""
  },
  "https": {
   "d": "2026-11-30",
   "p": "NGINX en reverse proxy HTTPS pour Nextcloud ; tous les services d'infra-pme servis en HTTPS par Traefik.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "js": {
   "d": "2026-07-27",
   "p": "JavaScript côté navigateur pour le site vitrine de La Ressourcerie du Coin. Node.js pas encore pratiqué.",
   "s": 1,
   "u": "https://paullechevallier99-web.github.io/Ressourcerie/"
  },
  "k8s": {
   "d": "",
   "p": "Kubernetes vu en cours de formation.",
   "s": 1,
   "u": ""
  },
  "loki": {
   "d": "2026-11-30",
   "p": "Centralisation des journaux avec Loki et Alloy dans infra-pme.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "mgmt": {
   "d": "2026-11-30",
   "p": "infra-pme : supervision des VM et des services, alertes avec message de résolution, documentation d'exploitation dans Git.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "nettools": {
   "d": "",
   "p": "Test-NetConnection, openssl s_client et commandes show de Cisco IOS, rangés dans mon mémo Obsidian.",
   "s": 1,
   "u": ""
  },
  "nginx": {
   "d": "",
   "p": "NGINX en reverse proxy HTTPS pour Nextcloud et serveur web HTTPS de l'infrastructure conteneurisée.",
   "s": 2,
   "u": ""
  },
  "osi": {
   "d": "",
   "p": "Réseau segmenté : VLAN (couche 2), routage inter-VLAN (couche 3), ACL et DHCP sous Cisco IOS / Packet Tracer.",
   "s": 2,
   "u": ""
  },
  "prom": {
   "d": "2026-11-30",
   "p": "infra-pme : Prometheus, Blackbox et 10 règles d'alerte envoyées sur Discord par Alertmanager ; détection d'une panne en moins de 3 min 30 s.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "pwsh": {
   "d": "2026-09-30",
   "p": "Recensement du parc RMAN Sync : collecte automatique avec des scripts PowerShell (Get-ComputerInfo, Get-CimInstance Win32_BIOS).",
   "s": 2,
   "u": ""
  },
  "python": {
   "d": "2025-12-17",
   "p": "API Python (Wrike Zendesk) : API REST Flask qui crée, met à jour et clôture les tickets entre Zendesk et Wrike chez RMAN Sync (alternance, oct.–déc. 2025), testée avec Postman et documentée.",
   "s": 2,
   "u": ""
  },
  "rproxy": {
   "d": "2026-11-30",
   "p": "NGINX en reverse proxy HTTPS devant Nextcloud ; Traefik v3 en point d'entrée HTTPS d'infra-pme.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "ssh": {
   "d": "2026-11-30",
   "p": "SSH sur le serveur Debian ; bastion unique dans infra-pme, connexion par clé, root et mots de passe refusés.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "terraform": {
   "d": "2026-11-30",
   "p": "infra-pme : 5 VM Debian 13 (dont edge2) créées sur Proxmox par Terraform à partir d'un modèle cloud-init.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "tls": {
   "d": "2026-11-30",
   "p": "Certificat auto-signé généré avec OpenSSL (TP Nextcloud) ; autorité de certification interne et alerte 21 jours avant expiration (infra-pme).",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "ubuntu": {
   "d": "2026-11-30",
   "p": "Serveur Debian administré en formation (utilisateurs, droits, Apache, SSH, sauvegardes Cron), puis 6 VM Debian 13 dans le projet infra-pme.",
   "s": 2,
   "u": "https://github.com/paullechevallier99-web/infra-pme"
  },
  "vault": {
   "d": "",
   "p": "Fiche de veille sur HashiCorp Vault ; secrets d'infra-pme chiffrés avec Ansible Vault (AES-256).",
   "s": 1,
   "u": ""
  },
  "windows": {
   "d": "2026-09-30",
   "p": "Windows Server vu en TP de formation ; postes Windows inventoriés avec PowerShell lors du recensement du parc RMAN Sync.",
   "s": 1,
   "u": ""
  }
 }
};
