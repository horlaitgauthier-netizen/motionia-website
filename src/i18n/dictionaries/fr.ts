import type { Dictionary } from './en';

/** Dictionnaire français. Typé par `Dictionary` : une clé manquante ou en trop est une erreur de build. */
export const fr: Dictionary = {
  meta: {
    siteName: 'MotionIA',
    tagline: 'Quality Engineering, powered by AI.',
    pages: {
      home: {
        title: 'MotionIA | Quality Engineering, powered by AI',
        description:
          'MotionIA transforme l’assurance qualité logicielle grâce à l’analyse intelligente des applications, la génération de tests par IA et une automatisation de bout en bout fiable avec Playwright.',
      },
      solutions: {
        title: 'Solutions | Ingénierie de la qualité assistée par IA',
        description:
          'Évaluation du périmètre et de la complexité, analyse des spécifications et du code source, conception de tests par IA, automatisation Playwright et reporting qualité CI/CD.',
      },
      howItWorks: {
        title: 'Notre méthode | De la découverte à la qualité continue',
        description:
          'Découvrir, analyser, comparer, concevoir, automatiser, exécuter, améliorer : la méthode d’ingénierie de la qualité MotionIA en sept étapes.',
      },
      technology: {
        title: 'Technologies | Playwright, TypeScript, Gherkin et analyse IA',
        description:
          'L’écosystème ouvert et standard de MotionIA : Playwright, TypeScript, Gherkin, Allure, API REST et les plateformes CI/CD que vous utilisez déjà.',
      },
      about: {
        title: 'À propos | La qualité intégrée à chaque livraison',
        description:
          'MotionIA associe expertise en ingénierie logicielle, analyse intelligente et automatisation avancée pour aider les organisations à livrer en confiance.',
      },
      contact: {
        title: 'Contact | Parlez à un ingénieur qualité',
        description: 'Contactez MotionIA pour un projet d’ingénierie de la qualité, d’automatisation des tests ou d’évaluation de périmètre.',
      },
      assessment: {
        title: 'Demander une évaluation | Le périmètre avant l’estimation',
        description:
          'Présentez-nous votre application. Nous évaluons sa complexité fonctionnelle, technique et opérationnelle avant toute estimation d’un projet d’automatisation.',
      },
      privacy: {
        title: 'Politique de confidentialité',
        description: 'Comment MotionIA traite les informations personnelles transmises via ce site.',
      },
      notFound: {
        title: 'Page introuvable',
        description: 'La page que vous cherchez n’existe pas.',
      },
    },
  },

  nav: {
    skipToContent: 'Aller au contenu',
    mainLabel: 'Navigation principale',
    home: 'Accueil',
    solutions: 'Solutions',
    howItWorks: 'Notre méthode',
    technology: 'Technologies',
    about: 'À propos',
    contact: 'Contact',
    assessment: 'Demander une évaluation',
    privacy: 'Confidentialité',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    language: 'Langue',
    switchTo: 'Passer en',
  },

  footer: {
    navLabel: 'Navigation de pied de page',
    summary:
      'Ingénierie de la qualité assistée par IA pour les équipes logicielles en Belgique, au Luxembourg, en France et partout en Europe.',
    explore: 'Explorer',
    company: 'Entreprise',
    getStarted: 'Démarrer',
    rights: 'Tous droits réservés.',
  },

  common: {
    learnMore: 'En savoir plus',
    requestAssessment: 'Demander une évaluation',
    requestYourAssessment: 'Demander votre évaluation',
    exploreSolutions: 'Découvrir nos solutions',
    seeHowItWorks: 'Voir notre méthode',
    contactUs: 'Nous contacter',
    step: 'Étape',
  },

  home: {
    hero: {
      eyebrow: 'Ingénierie de la qualité assistée par IA',
      title: 'Quality Engineering, powered by AI.',
      text: 'MotionIA transforme l’assurance qualité logicielle grâce à l’analyse intelligente des applications, la génération de tests par IA et une automatisation de bout en bout fiable.',
      support: 'De la compréhension de l’application à l’assurance qualité automatisée.',
    },
    workflow: {
      label: 'Le processus d’ingénierie de la qualité MotionIA',
      title: 'Chaîne qualité',
      status: 'En continu',
      steps: [
        { title: 'Analyse de l’application', detail: 'Écrans, parcours, rôles' },
        { title: 'Analyse des spécifications', detail: 'Exigences, règles, identifiants' },
        { title: 'Analyse du code source', detail: 'API, modèles, validations' },
        { title: 'Génération de tests par IA', detail: 'Scénarios Gherkin traçables' },
        { title: 'Automatisation Playwright', detail: 'TypeScript, Page Objects' },
        { title: 'Suivi continu de la qualité', detail: 'CI/CD, rapports, tendances' },
      ],
    },
    trust: {
      eyebrow: 'Notre approche',
      title: 'Au-delà de l’automatisation de tests traditionnelle.',
      text: 'Les applications modernes sont complexes. Leur qualité dépend de la compréhension des exigences métier, de l’architecture technique, des dépendances, des environnements et de l’exécution en conditions réelles.',
      items: [
        {
          title: 'Compréhension métier',
          text: 'Nous partons de vos exigences et de vos règles métier : chaque test prouve quelque chose qui compte.',
        },
        {
          title: 'Intelligence technique',
          text: 'Architecture, API, modèles de données et dépendances sont analysés pour cibler les vrais risques.',
        },
        {
          title: 'Validation automatisée',
          text: 'Des scénarios lisibles deviennent des tests Playwright fiables, exécutés à chaque changement.',
        },
        {
          title: 'Amélioration continue',
          text: 'Résultats, échecs et tendances alimentent la suite de tests pour une qualité en progrès constant.',
        },
      ],
    },
    solutions: {
      eyebrow: 'Solutions',
      title: 'Une approche complète de l’ingénierie de la qualité',
      text: 'Six services complémentaires, de la première évaluation de votre application jusqu’au reporting qualité dans vos pipelines.',
    },
    process: {
      eyebrow: 'Notre méthode',
      title: 'Sept étapes, de la découverte à la qualité continue',
      text: 'Une méthode structurée : chaque scénario reste relié à une exigence, et chaque modification est validée avant d’être appliquée.',
    },
    technology: {
      eyebrow: 'Technologies',
      title: 'Des standards ouverts et éprouvés',
      text: 'Vos tests sont livrés sous forme de code standard, dans vos propres dépôts. Aucun moteur propriétaire, aucune dépendance captive.',
    },
    finalCta: {
      title: 'Commencez par une évaluation, pas par une estimation au jugé.',
      text: 'Présentez-nous votre application. Nous revenons vers vous avec une première vision de son périmètre, de ses risques et de la faisabilité de son automatisation.',
    },
  },

  solutions: {
    hero: {
      eyebrow: 'Solutions',
      title: 'Des services d’ingénierie de la qualité, du périmètre au pipeline',
      text: 'MotionIA ne vend pas simplement des scripts de test automatisés. Nous comprenons votre application, analysons ses spécifications et son code source, identifions les risques et les écarts, puis automatisons et intégrons la qualité à votre chaîne de livraison.',
    },
    capabilitiesLabel: 'Capacités clés',
    items: [
      {
        id: 'assessment',
        title: 'Évaluation IA du périmètre et de la complexité',
        summary:
          'Évaluer la complexité fonctionnelle, technique et opérationnelle avant d’estimer un projet d’automatisation.',
        points: [
          'Périmètre fonctionnel',
          'Architecture',
          'Dépendances et API',
          'Matériel et objets connectés',
          'Environnements de test',
          'Faisabilité de l’automatisation',
          'Sécurité et données de test',
          'Maturité CI/CD',
        ],
      },
      {
        id: 'specification-intelligence',
        title: 'Analyse intelligente des spécifications',
        summary: 'Transformer la documentation métier en exigences de test structurées et traçables.',
        points: [
          'PDF et DOCX',
          'XLSX et CSV',
          'Gherkin',
          'User stories',
          'Critères d’acceptation',
          'Spécifications d’API',
        ],
      },
      {
        id: 'source-code-intelligence',
        title: 'Analyse intelligente du code source',
        summary: 'Comprendre le fonctionnement réel de l’application, au-delà de ce que dit la documentation.',
        points: [
          'Architecture applicative',
          'Logique métier',
          'Points d’accès API',
          'Contrôleurs et services',
          'Modèles de données',
          'Règles de validation',
          'Permissions',
          'Dépendances et gestion des erreurs',
        ],
      },
      {
        id: 'ai-test-design',
        title: 'Conception de tests par IA',
        summary: 'Générer des scénarios Gherkin structurés et traçables, qui couvrent ce que disent réellement vos exigences.',
        points: [
          'Tests fonctionnels',
          'Cas positifs et négatifs',
          'Valeurs limites',
          'Non-régression',
          'Tests d’API',
          'Tests par rôle',
          'Plans de scénario et exemples',
        ],
      },
      {
        id: 'test-automation',
        title: 'Automatisation intelligente des tests',
        summary: 'Générer et exécuter des tests Playwright fiables, conçus pour être maintenus.',
        points: [
          'Exploration du navigateur',
          'Steps réutilisables',
          'Automatisation en TypeScript',
          'Modèle Page Object',
          'Captures d’écran et traces',
          'Analyse des échecs',
          'Détection des tests instables',
        ],
      },
      {
        id: 'ci-cd-reporting',
        title: 'CI/CD et reporting qualité',
        summary: 'Intégrer la qualité automatisée à vos pipelines de développement et la rendre visible.',
        points: [
          'Azure DevOps',
          'GitHub Actions',
          'GitLab CI',
          'Jenkins',
          'Rapports Allure',
          'Historique d’exécution',
          'Tendances qualité',
        ],
      },
    ],
  },

  process: {
    hero: {
      eyebrow: 'Notre méthode',
      title: 'Une méthode, pas un générateur de scripts',
      text: 'Chaque application est différente. Notre démarche en sept étapes ancre les tests dans vos exigences et dans votre implémentation réelle, et vous garde maître de chaque modification.',
    },
    steps: [
      {
        title: 'Découvrir',
        text: 'Comprendre l’application et son périmètre.',
        detail: 'Domaine métier, utilisateurs et rôles, parcours clés, environnements et contraintes.',
      },
      {
        title: 'Analyser',
        text: 'Examiner les spécifications, l’architecture et le code source.',
        detail: 'Les exigences sont structurées et identifiées ; API, modèles et règles sont cartographiés.',
      },
      {
        title: 'Comparer',
        text: 'Identifier les écarts entre les exigences et l’implémentation.',
        detail: 'Écarts, ambiguïtés et anomalies probables sont signalés avant même d’écrire un test.',
      },
      {
        title: 'Concevoir',
        text: 'Générer des scénarios de test Gherkin traçables.',
        detail: 'Chaque scénario porte l’identifiant de l’exigence qu’il vérifie et est relu avec votre équipe.',
      },
      {
        title: 'Automatiser',
        text: 'Créer l’automatisation Playwright.',
        detail: 'TypeScript, Page Objects, steps réutilisables et sélecteurs accessibles qui résistent aux évolutions de l’interface.',
      },
      {
        title: 'Exécuter',
        text: 'Lancer les tests dans des environnements maîtrisés.',
        detail: 'En local, dans des environnements dédiés ou dans votre pipeline CI/CD, avec traces et captures.',
      },
      {
        title: 'Améliorer',
        text: 'Analyser les résultats et améliorer la qualité en continu.',
        detail: 'Les échecs sont qualifiés (test obsolète, instabilité ou anomalie probable) et la suite évolue avec votre produit.',
      },
    ],
    principles: {
      title: 'Des principes non négociables',
      items: [
        {
          title: 'Le test reflète la spécification',
          text: 'Si l’application contredit une exigence, le test n’est pas modifié pour passer : l’écart est signalé comme anomalie probable.',
        },
        {
          title: 'La validation humaine d’abord',
          text: 'Toute modification de votre suite de tests vous est présentée sous forme de plan et n’est appliquée qu’après votre accord.',
        },
        {
          title: 'Une traçabilité de bout en bout',
          text: 'De l’exigence au scénario, à l’exécution et au journal des modifications, vous savez toujours ce qui est couvert et pourquoi.',
        },
      ],
    },
  },

  assessment: {
    eyebrow: 'Évaluation du périmètre et de la complexité',
    title: 'Chaque application est différente. Évaluez avant d’estimer.',
    text: 'Le coût et la durée d’un projet d’automatisation dépendent de facteurs invisibles de l’extérieur. Notre évaluation examine huit dimensions avant toute estimation.',
    dimensionsTitle: 'Huit dimensions évaluées',
    dimensions: [
      { title: 'Complexité fonctionnelle', text: 'Règles métier, parcours, rôles et variantes.' },
      { title: 'Architecture technique', text: 'Front-end, back-end, services et points d’intégration.' },
      { title: 'Dépendances externes', text: 'Services tiers, API et systèmes partenaires.' },
      { title: 'Matériel et objets connectés', text: 'Terminaux, capteurs, périphériques et systèmes embarqués.' },
      { title: 'Complexité d’automatisation UI/API', text: 'Interfaces dynamiques, flux asynchrones et couverture des API.' },
      { title: 'Environnements de test', text: 'Disponibilité, stabilité, isolation et remise à zéro.' },
      { title: 'Sécurité et données de test', text: 'Authentification, données sensibles et alimentation des jeux de données.' },
      { title: 'Infrastructure CI/CD', text: 'Pipelines, agents d’exécution, déploiement et reporting.' },
    ],
    outputsTitle: 'Ce que produit l’évaluation',
    outputs: [
      'Classification de la complexité',
      'Analyse des risques',
      'Faisabilité de l’automatisation',
      'Inconnues identifiées',
      'Prérequis du projet',
      'Fourchette d’effort estimée',
      'Mode de réalisation recommandé',
    ],
    disclaimer:
      'Nous ne nous engageons jamais sur une estimation précise sans informations techniques suffisantes. L’évaluation fournit une fourchette d’effort et rend les inconnues explicites.',
    hardwareNote:
      'Les tests impliquant du matériel peuvent nécessiter des appareils physiques, des environnements dédiés ou des simulations autorisées.',
  },

  delivery: {
    eyebrow: 'Modes de livraison',
    title: 'Vos tests, livrés à votre façon',
    text: 'Quel que soit le mode choisi, le code vous appartient : TypeScript et Gherkin standards, documentés et prêts à l’emploi.',
    options: [
      {
        label: 'Option A',
        title: 'Export et livraison',
        text: 'Vous recevez un livrable complet et structuré, que votre équipe intègre à son rythme.',
        items: [
          'Spécifications Gherkin',
          'Tests Playwright',
          'Code TypeScript et Page Objects',
          'Configuration des tests',
          'Configuration CI/CD',
          'Rapports',
          'Export sous forme d’archive ZIP structurée',
        ],
      },
      {
        label: 'Option B',
        title: 'Intégration directe',
        text: 'Nous travaillons dans vos dépôts et votre infrastructure existants, en suivant votre processus.',
        items: [
          'Analyse de la structure du projet existant',
          'Création d’une branche dédiée',
          'Génération ou mise à jour de l’automatisation',
          'Intégration de la configuration CI/CD',
          'Ouverture d’une pull request ou merge request',
          'Votre accord avant toute fusion',
        ],
      },
    ],
    guarantee: 'Nous ne poussons jamais directement sur votre branche principale sans autorisation explicite.',
  },

  technology: {
    hero: {
      eyebrow: 'Technologies',
      title: 'Un écosystème ouvert, choisi pour sa fiabilité',
      text: 'MotionIA s’appuie sur des technologies ouvertes et largement adoptées. Vos tests restent portables, lisibles et maintenables par n’importe quelle équipe.',
    },
    groups: [
      {
        title: 'Automatisation et langages',
        items: [
          { name: 'Playwright', text: 'Automatisation de bout en bout fiable et multi-navigateurs, avec traces et attentes automatiques.' },
          { name: 'TypeScript', text: 'Un code de test typé et maintenable, avec Page Objects et steps réutilisables.' },
          { name: 'Gherkin', text: 'Des scénarios lisibles, partagés par le métier, la QA et les développeurs.' },
          { name: 'REST APIs', text: 'Des tests au niveau des API pour valider la logique métier sous l’interface.' },
        ],
      },
      {
        title: 'Pipelines et reporting',
        items: [
          { name: 'Azure DevOps', text: 'Pipelines et rapports de tests dans Azure DevOps.' },
          { name: 'GitHub', text: 'Workflows GitHub Actions et intégration aux pull requests.' },
          { name: 'GitLab', text: 'Pipelines GitLab CI et intégration aux merge requests.' },
          { name: 'Jenkins', text: 'Intégration à vos jobs et agents Jenkins existants.' },
          { name: 'Allure', text: 'Rapports d’exécution détaillés, historique et tendances qualité.' },
        ],
      },
      {
        title: 'Intelligence',
        items: [
          {
            name: 'Analyse par IA',
            text: 'Analyse des spécifications, du code source et des applications en fonctionnement pour concevoir des tests pertinents et traçables.',
          },
        ],
      },
    ],
    principlesTitle: 'Des choix d’ingénierie qui rendent les tests maintenables',
    principles: [
      {
        title: 'Sélecteurs accessibles',
        text: 'Les tests ciblent ce que voit l’utilisateur (libellés, rôles, textes visibles) plutôt que des chemins CSS fragiles.',
      },
      {
        title: 'Architecture en couches',
        text: 'Scénarios, steps, Page Objects et constantes sont séparés : une évolution de l’interface se corrige à un seul endroit.',
      },
      {
        title: 'Fonctionnement hors ligne',
        text: 'Dépendances et navigateurs peuvent être embarqués pour les environnements sans accès à Internet.',
      },
    ],
    note: 'Les noms de technologies sont des marques de leurs détenteurs respectifs et sont cités à titre descriptif. Leur mention n’implique aucun partenariat ni aucune certification.',
  },

  about: {
    hero: {
      eyebrow: 'À propos de MotionIA',
      title: 'La qualité intégrée à chaque livraison.',
    },
    body: [
      'MotionIA associe expertise en ingénierie logicielle, analyse intelligente et automatisation avancée pour aider les organisations à améliorer la qualité de leurs logiciels, réduire l’effort de non-régression et livrer en confiance.',
      'Notre approche va au-delà de la génération de scripts de test. Nous cherchons à comprendre l’application, ses règles métier, son architecture technique et ses contraintes opérationnelles.',
    ],
    valuesTitle: 'Ce qui guide notre travail',
    values: [
      { title: 'Comprendre d’abord', text: 'Nous apprenons comment fonctionnent votre application et votre métier avant d’automatiser quoi que ce soit.' },
      { title: 'Transparence', text: 'Hypothèses, inconnues et risques sont rendus explicites, dans les évaluations comme dans les résultats de tests.' },
      { title: 'Votre code, votre contrôle', text: 'Les livrables sont standards, documentés et vous appartiennent. Les modifications sont validées par vous.' },
      { title: 'Ancrage européen', text: 'Nous travaillons avec des équipes en Belgique, au Luxembourg, en France et partout en Europe, en français et en anglais.' },
    ],
    marketsTitle: 'Avec qui nous travaillons',
    markets: ['CTO et DSI', 'Responsables QA et engineering managers', 'Product Owners', 'Éditeurs de logiciels', 'Fintech', 'Assurance', 'SaaS', 'iGaming'],
  },

  forms: {
    required: 'obligatoire',
    optional: 'facultatif',
    select: 'Sélectionner…',
    sending: 'Envoi…',
    errors: {
      required: 'Ce champ est obligatoire.',
      email: 'Saisissez une adresse e-mail professionnelle valide.',
      phone: 'Saisissez un numéro de téléphone valide.',
      tooLong: 'Ce texte est trop long.',
      consent: 'Votre accord est nécessaire pour traiter cette demande.',
      summary: 'Veuillez corriger les champs signalés.',
    },
    consent: 'J’accepte que MotionIA traite les informations transmises afin de répondre à ma demande, comme décrit dans la',
    privacyLink: 'politique de confidentialité',
    notConnected: {
      title: 'Vos informations sont valides, mais elles n’ont pas pu être envoyées.',
      text: 'L’envoi en ligne est temporairement indisponible. Réessayez plus tard ou contactez-nous par e-mail.',
    },
    sent: {
      title: 'Merci, votre demande a bien été envoyée.',
      text: 'Un ingénieur qualité MotionIA vous répondra rapidement à l’adresse e-mail indiquée.',
    },
    failed: {
      title: 'Votre demande n’a pas pu être envoyée.',
      text: 'Un problème est survenu de notre côté. Réessayez dans quelques minutes.',
    },
  },

  contact: {
    hero: {
      eyebrow: 'Contact',
      title: 'Parlez à un ingénieur qualité',
      text: 'Une question sur nos services, un projet d’automatisation ou un partenariat ? Écrivez-nous, nous revenons vers vous.',
    },
    fields: {
      name: 'Nom',
      company: 'Entreprise',
      email: 'E-mail professionnel',
      phone: 'Téléphone',
      subject: 'Objet',
      message: 'Message',
    },
    subjects: ['Demande générale', 'Évaluation du périmètre et de la complexité', 'Projet d’automatisation de tests', 'Intégration CI/CD', 'Partenariat', 'Autre'],
    submit: 'Envoyer le message',
    aside: {
      title: 'Vous préparez un projet d’automatisation ?',
      text: 'Le formulaire d’évaluation recueille les informations nécessaires pour évaluer le périmètre et la complexité de votre application.',
      cta: 'Demander une évaluation',
      areaTitle: 'Où nous intervenons',
      area: 'Belgique, Luxembourg, France et partout en Europe. En français et en anglais.',
      whatsappTitle: 'Plutôt WhatsApp ?',
      whatsappText: 'Envoyez-nous un message directement, nous répondons généralement dans la journée.',
      whatsappCta: 'Discuter sur WhatsApp',
      whatsappLabel: 'Discuter avec MotionIA sur WhatsApp (s’ouvre dans un nouvel onglet)',
    },
  },

  assessmentForm: {
    hero: {
      eyebrow: 'Demander une évaluation',
      title: 'Présentez-nous votre application',
      text: 'Cette première qualification nous aide à comprendre votre contexte. Elle ne produit ni score automatique ni devis engageant : chaque demande est étudiée par un ingénieur qualité.',
    },
    sectionsNav: 'Sections du formulaire',
    sections: {
      contact: { title: 'Vos coordonnées', text: 'À qui devons-nous répondre ?' },
      application: { title: 'L’application', text: 'Que souhaitez-vous faire évaluer ?' },
      architecture: { title: 'Architecture et dépendances', text: 'Ce sur quoi repose l’application.' },
      quality: { title: 'Qualité et livraison', text: 'Votre dispositif actuel de tests et de livraison.' },
      challenges: { title: 'Vos enjeux', text: 'Ce qui compte le plus pour vous.' },
    },
    fields: {
      companyName: 'Nom de l’entreprise',
      contactName: 'Nom du contact',
      email: 'E-mail professionnel',
      applicationName: 'Nom de l’application',
      applicationType: 'Type d’application',
      technologyStack: 'Stack technique',
      technologyStackHint: 'Par exemple : React, .NET, Java Spring, PostgreSQL',
      applicationSize: 'Taille de l’application',
      numberOfUsers: 'Nombre d’utilisateurs',
      numberOfModules: 'Nombre de modules',
      apiAvailability: 'Disponibilité d’API',
      externalDependencies: 'Dépendances externes',
      externalDependenciesHint: 'Prestataires de paiement, fournisseurs d’identité, systèmes partenaires…',
      hardware: 'Matériel ou objets connectés',
      hardwareDetails: 'Quels appareils ?',
      existingTests: 'Tests automatisés existants',
      ciCdPlatform: 'Plateforme CI/CD actuelle',
      sourceCodeAccess: 'Accès au code source',
      testEnvironment: 'Disponibilité d’un environnement de test',
      mainChallenges: 'Principaux enjeux qualité',
      mainChallengesHint: 'Régressions, retards de livraison, tests instables, couverture insuffisante…',
      additionalInformation: 'Informations complémentaires',
    },
    options: {
      applicationType: ['Application web', 'Application mobile', 'Application de bureau', 'API / services back-end', 'Système embarqué ou connecté', 'Autre'],
      applicationSize: ['Petite', 'Moyenne', 'Grande', 'Très grande'],
      numberOfUsers: ['Moins de 100', '100 à 1 000', '1 000 à 10 000', 'Plus de 10 000', 'Je ne sais pas'],
      numberOfModules: ['1 à 5', '6 à 15', '16 à 40', 'Plus de 40', 'Je ne sais pas'],
      apiAvailability: ['Oui, documentées', 'Oui, non documentées', 'Non', 'Je ne sais pas'],
      hardware: ['Non', 'Oui'],
      existingTests: ['Aucun', 'Tests manuels uniquement', 'Quelques tests automatisés', 'Suite automatisée étendue'],
      ciCdPlatform: ['Aucune', 'Azure DevOps', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Autre'],
      sourceCodeAccess: ['Oui', 'Possible sous NDA', 'Non', 'À discuter'],
      testEnvironment: ['Environnement dédié', 'Environnement partagé', 'Aucun environnement de test', 'Je ne sais pas'],
    },
    privacyNote: 'Merci de ne joindre ni code source, ni identifiants, ni documents confidentiels à ce formulaire.',
    submit: 'Envoyer la demande',
  },

  privacy: {
    title: 'Politique de confidentialité',
    sections: [
      {
        title: 'Responsable du traitement',
        text: 'Ce site est édité par Aut&motion (numéro d’entreprise BE 0736.486.752), représentée par Gauthier Horlait, rue de Sty 10, 4219 Meeffe, Belgique. E-mail : contact@motionia.be. Téléphone : +32 479 91 65 04.',
      },
      {
        title: 'Données collectées',
        text: 'Les formulaires de contact et d’évaluation recueillent des coordonnées professionnelles et des informations sur votre application. Nous ne demandons que ce qui est nécessaire pour répondre à votre demande.',
      },
      {
        title: 'Traitement de votre demande',
        text: 'Lorsque vous envoyez un formulaire, son contenu est transmis par e-mail à l’équipe MotionIA via Resend, notre prestataire d’envoi d’e-mails, dans sa région européenne. Le site lui-même ne conserve pas vos données dans une base de données.',
      },
      {
        title: 'Finalité et conservation',
        text: 'Vos données servent uniquement à répondre à votre demande et à qualifier un éventuel projet. Elles ne sont ni vendues ni utilisées pour du marketing sans rapport. Les données des demandes sans suite sont conservées au maximum 3 ans après le dernier échange. Si la demande aboutit à une collaboration, elles sont conservées pendant la relation commerciale puis le temps requis par nos obligations légales.',
      },
      {
        title: 'Vos droits',
        text: 'Conformément au RGPD, vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité. Pour les exercer, écrivez à contact@motionia.be. Vous pouvez également introduire une réclamation auprès de l’Autorité de protection des données (www.autoriteprotectiondonnees.be).',
      },
    ],
  },

  acknowledgement: {
    subject: 'Nous avons bien reçu votre demande – MotionIA',
    greeting: 'Bonjour,',
    received: {
      contact: 'Merci d’avoir contacté MotionIA. Nous avons bien reçu votre message et un ingénieur qualité vous répondra rapidement.',
      assessment: 'Merci pour votre demande d’évaluation. Nous avons bien reçu les informations sur votre application et un ingénieur qualité reviendra rapidement vers vous pour en discuter la portée et la complexité.',
    },
    followUp: 'Pour toute précision, répondez simplement à cet e-mail ou écrivez-nous sur WhatsApp au +32 479 91 65 04.',
    signOff: 'Cordialement,',
    signature: 'L’équipe MotionIA',
    notice: 'Cet e-mail a été envoyé automatiquement suite à une demande effectuée sur motionia.be. Si vous n’êtes pas à l’origine de cette demande, vous pouvez ignorer ce message.',
  },

  notFound: {
    title: 'Cette page n’existe pas.',
    text: 'Le lien est peut-être erroné, ou la page a été déplacée.',
    back: 'Retour à l’accueil',
  },
};
