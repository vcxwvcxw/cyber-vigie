window.CYBER_DATA = {
  guides: [
    {
      cat: 'OWASP Top 10',
      level: 'Critique',
      title: 'A01 · Contrôle d’accès défaillant (Broken Access Control)',
      summary: 'Vérifier côté serveur que l’utilisateur connecté possède bien le droit de lire ou modifier la ressource demandée.',
      fix: 'Ne jamais se fier à un ID caché dans le front-end : contrôler la session et les rôles sur chaque route API.'
    },
    {
      cat: 'OWASP Top 10',
      level: 'Critique',
      title: 'A02 · Défaillances cryptographiques',
      summary: 'Éviter MD5/SHA-1 pour les mots de passe et le HTTP en clair pour les formulaires.',
      fix: 'Utiliser HTTPS partout (TLS 1.3), HSTS et Argon2id / bcrypt pour hacher les mots de passe.'
    },
    {
      cat: 'OWASP Top 10',
      level: 'Critique',
      title: 'A03 · Injections (SQL, XSS, Commandes)',
      summary: 'Une entrée utilisateur non échappée est interprétée comme du code ou une requête.',
      fix: 'Requêtes préparées (paramétrées) côté base de données et échappement HTML strict + CSP côté navigateur.'
    },
    {
      cat: 'OWASP Top 10',
      level: 'Élevé',
      title: 'A05 · Mauvaise configuration de sécurité',
      summary: 'Ports ouverts inutiles, comptes par défaut, messages d’erreur détaillés en production ou en-têtes manquants.',
      fix: 'Désactiver le debug en production et activer CSP, X-Frame-Options et X-Content-Type-Options.'
    },
    {
      cat: 'OWASP Top 10',
      level: 'Élevé',
      title: 'A07 · Identification & authentification fragiles',
      summary: 'Mots de passe faibles, absence de limitation de tentatives (brute-force) ou absence de 2FA.',
      fix: 'Activer la double authentification (TOTP ou Passkey), limiter les tentatives et invalider les sessions à la déconnexion.'
    },
    {
      cat: 'Mobile & Perso',
      level: 'Essentiel',
      title: 'Sécuriser son iPhone & Android contre le vol et le SIM-swapping',
      summary: 'La perte du téléphone ou du numéro de SMS permet de réinitialiser presque tous vos comptes.',
      fix: 'Code PIN SIM personnalisé, verrouillage biométrique + code long, et 2FA par application (Aegis / Apple Mots de passe) plutôt que par SMS.'
    },
    {
      cat: 'Mobile & Perso',
      level: 'Essentiel',
      title: 'Repérer un lien de phishing (SMS Colissimo, Ameli, Banque)',
      summary: 'Les arnaques jouent sur l’urgence (« colis bloqué », « compte suspendu ») et imitent les domaines.',
      fix: 'Lire le domaine exact juste avant le premier « / » (ex. mon-colis-fr[.]xyz ≠ laposte.fr) et passer par l’appli officielle.'
    },
    {
      cat: 'Réseau & Wi-Fi',
      level: 'Pratique',
      title: 'Wi-Fi public (hôtel, train, café) : les bons réflexes',
      summary: 'Sur un réseau ouvert, le trafic non chiffré et les requêtes DNS peuvent être observés.',
      fix: 'Vérifier le cadenas HTTPS, désactiver le partage de fichiers et utiliser un VPN de confiance ou la 4G/5G.'
    },
    {
      cat: 'Sauvegardes',
      level: 'Essentiel',
      title: 'La règle 3-2-1 contre les ransomwares',
      summary: 'Si vos photos ou documents ne sont qu’à un seul endroit, une panne ou un chiffrement malveillant suffit à tout perdre.',
      fix: '3 copies des données, sur 2 supports différents (PC + disque dur externe débranché), dont 1 copie hors site (cloud chiffré).'
    }
  ],

  auditItems: [
    { id: 'a1', pts: 15, label: 'Gestionnaire de mots de passe avec un mot de passe unique par site', cat: 'Identité' },
    { id: 'a2', pts: 15, label: 'Double authentification (2FA / Passkey) activée sur l’e-mail principal', cat: 'Identité' },
    { id: 'a3', pts: 10, label: 'Double authentification activée sur la banque et les réseaux sociaux', cat: 'Identité' },
    { id: 'a4', pts: 10, label: 'Mises à jour automatiques activées (iOS / Android / Windows / navigateur)', cat: 'Appareils' },
    { id: 'a5', pts: 10, label: 'Code PIN de la carte SIM modifié (différent de 0000 ou 1234)', cat: 'Mobile' },
    { id: 'a6', pts: 10, label: 'Chiffrement du disque activé (BitLocker / FileVault / Android)', cat: 'Appareils' },
    { id: 'a7', pts: 15, label: 'Sauvegarde régulière hors ligne ou chiffrée (règle 3-2-1)', cat: 'Données' },
    { id: 'a8', pts: 5, label: 'Wi-Fi de la box protégé en WPA2/WPA3 avec mot de passe changé', cat: 'Réseau' },
    { id: 'a9', pts: 5, label: 'DNS chiffré (DoH/DoT) ou bloqueur de domaines malveillants actif', cat: 'Réseau' },
    { id: 'a10', pts: 5, label: 'Vérification des sessions actives et révocation des vieilles applis connectées', cat: 'Identité' }
  ],

  emergencySteps: [
    {
      step: '1. Isoler sans éteindre brutalement',
      desc: 'Coupez le Wi-Fi et les données mobiles (mode Avion) sur l’appareil suspect pour stopper toute exfiltration ou propagation réseau.'
    },
    {
      step: '2. Sécuriser l’e-mail principal depuis un appareil sain',
      desc: 'Depuis un autre téléphone/PC propre, changez d’abord le mot de passe de votre boîte mail (car elle permet de réinitialiser tous les autres comptes) et activez la 2FA.'
    },
    {
      step: '3. Déconnecter toutes les sessions actives & révoquer les jetons',
      desc: 'Dans Google / Apple / Microsoft / réseaux sociaux, cliquez sur « Se déconnecter de tous les appareils » et supprimez les transferts automatiques d’e-mails suspects.'
    },
    {
      step: '4. Prévenir la banque en cas de fuite de carte ou RIB',
      desc: 'Faites opposition immédiatement via l’application bancaire ou le numéro officiel au dos de votre carte.'
    },
    {
      step: '5. Conserver les preuves et signaler',
      desc: 'Faites des captures d’écran (SMS frauduleux → 33700, phishing → Signal Spam / cybermalveillance.gouv.fr) avant de nettoyer l’appareil.'
    }
  ]
};
