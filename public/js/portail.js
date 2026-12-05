// Portail MotionAI (maquette) : données fictives et actions simulées côté navigateur.
// Les données reprennent le projet de démonstration « Espace fiscal » de MotionAI.
(() => {
  // ==================== Données ====================
  const SPEC = 'doc/specs/declaration.md';

  const exigences = [
    { id: 'CONN-01', titre: 'Connexion réussie', domaine: 'Connexion' },
    { id: 'CONN-02', titre: 'Connexion refusée', domaine: 'Connexion' },
    { id: 'DECL-01', titre: "Envoi d'une déclaration valide", domaine: 'Déclaration' },
    { id: 'DECL-02', titre: 'Contrôle du SIRET', domaine: 'Déclaration' },
    { id: 'DECL-03', titre: 'Contrôle du revenu', domaine: 'Déclaration' },
  ];

  // Un scénario = un test, ou plusieurs s'il a des exemples (Plan du Scénario).
  const scenarios = [
    { spec: 'CONN-01', titre: 'Connexion avec des identifiants valides', fichier: 'feature/connexion/connexion.feature', exemples: 1, echecs: 0 },
    { spec: 'CONN-02', titre: 'Connexion refusée avec des identifiants incorrects', fichier: 'feature/connexion/connexion.feature', exemples: 2, echecs: 0 },
    { spec: 'DECL-01', titre: "Envoi d'une déclaration valide", fichier: 'feature/declaration/envoi-declaration.feature', exemples: 1, echecs: 0 },
    { spec: 'DECL-02', titre: "Refus d'un SIRET qui ne fait pas 14 chiffres", fichier: 'feature/declaration/envoi-declaration.feature', exemples: 3, echecs: 0 },
    { spec: 'DECL-03', titre: "Refus d'un revenu négatif", fichier: 'feature/declaration/envoi-declaration.feature', exemples: 1, echecs: 1 },
  ];

  const bugs = [
    {
      spec: 'DECL-03',
      titre: 'Un revenu négatif est accepté',
      attendu: 'Le message « Le revenu doit être positif » s\'affiche et la déclaration n\'est pas enregistrée.',
      obtenu: 'La déclaration est enregistrée avec un revenu de -100 € et aucun message d\'erreur ne s\'affiche.',
      etapes: [
        'Se connecter avec le compte « contribuable »',
        'Saisir « Dupont », « 12345678901234 » et « -100 » dans le formulaire',
        'Cliquer sur « Envoyer la déclaration »',
      ],
    },
  ];

  const journal = [
    {
      date: '05/12/2026', commande: '/reparer-tests', source: 'exécution du 05/12/2026',
      lignes: ['DECL-03 : échec classé « bug probable », l\'application accepte un revenu négatif.', 'Aucun test modifié.'],
    },
    {
      date: '05/12/2026', commande: 'réorganisation', source: 'demande utilisateur',
      lignes: ['Architecture en couches : feature/, component/commun, component/espace-fiscal.', 'Page Objects PageConnexion et PageDeclaration créés.'],
    },
    {
      date: '05/12/2026', commande: '/generer-tests', source: SPEC,
      lignes: ['connexion.feature créé (CONN-01, CONN-02).', 'envoi-declaration.feature créé (DECL-01, DECL-02, DECL-03).', 'Aucun nouveau step nécessaire.'],
    },
  ];

  const fichiersFeature = {
    'feature/connexion/connexion.feature': `# language: fr
@source:doc/specs/declaration.md
Fonctionnalité: Connexion à l'espace fiscal

  Contexte:
    Étant donné je suis sur la page "/"

  @spec:CONN-01
  Scénario: Connexion avec des identifiants valides
    Quand je saisis "demo" dans le champ "Identifiant"
    Et je saisis "demo123" dans le champ "Mot de passe"
    Et je clique sur le bouton "Se connecter"
    Alors je vois le titre "Ma déclaration"

  @spec:CONN-02
  Plan du Scénario: Connexion refusée avec des identifiants incorrects
    Quand je saisis "<identifiant>" dans le champ "Identifiant"
    Et je saisis "<mot de passe>" dans le champ "Mot de passe"
    Et je clique sur le bouton "Se connecter"
    Alors je vois le message d'erreur "Identifiant ou mot de passe incorrect"

    Exemples:
      | identifiant | mot de passe |
      | demo        | mauvais      |
      | inconnu     | demo123      |`,
    'feature/declaration/envoi-declaration.feature': `# language: fr
@source:doc/specs/declaration.md
Fonctionnalité: Envoi de la déclaration en ligne

  Contexte:
    Étant donné je suis connecté en tant que "contribuable"

  @spec:DECL-01
  Scénario: Envoi d'une déclaration valide
    Quand je remplis le formulaire :
      | champ             | valeur         |
      | Nom               | Dupont         |
      | SIRET             | 12345678901234 |
      | Revenu annuel (€) | 42000          |
    Et je clique sur le bouton "Envoyer la déclaration"
    Alors je vois le message de confirmation "Déclaration enregistrée sous la référence DEC-"

  @spec:DECL-02
  Plan du Scénario: Refus d'un SIRET qui ne fait pas 14 chiffres
    ...

  @spec:DECL-03
  Scénario: Refus d'un revenu négatif
    ...`,
  };

  // Mots-clés qui relient un changement décrit en texte libre aux exigences (simulation de l'analyse d'impact).
  const MOTS_CLES = {
    'CONN-01': ['connexion', 'connecter', 'identifiant', 'mot de passe', 'login'],
    'CONN-02': ['connexion', 'connecter', 'identifiant', 'mot de passe', 'incorrect', 'refus'],
    'DECL-01': ['déclaration', 'envoi', 'envoyer', 'référence', 'confirmation', 'nom'],
    'DECL-02': ['siret', 'chiffres'],
    'DECL-03': ['revenu', 'négatif', 'montant'],
  };

  // ==================== Outils ====================
  const $ = (id) => document.getElementById(id);
  const echapper = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const aujourdhui = () => new Date().toLocaleDateString('fr-FR');

  const totalTests = () => scenarios.reduce((n, s) => n + s.exemples, 0);
  const totalEchecs = () => scenarios.reduce((n, s) => n + s.echecs, 0);

  function statutExigence(id) {
    const liés = scenarios.filter((s) => s.spec === id);
    if (!liés.length) return '<span class="pill pill-mute">Non couverte</span>';
    if (liés.some((s) => s.echecs)) return '<span class="pill pill-bug">Bug probable</span>';
    if (liés.some((s) => s.aConfirmer)) return '<span class="pill pill-warn">À confirmer</span>';
    return '<span class="pill pill-ok">Réussie</span>';
  }

  function statutScenario(s) {
    if (s.aConfirmer) return '<span class="pill pill-warn">À confirmer</span>';
    return s.echecs ? '<span class="pill pill-bug">Bug probable</span>' : '<span class="pill pill-ok">Réussi</span>';
  }

  const tableau = (entetes, lignes) => `<table><thead><tr>${entetes.map((e) => `<th scope="col">${e}</th>`).join('')}</tr></thead><tbody>${lignes.join('')}</tbody></table>`;

  // ==================== Rendu ====================
  function rendreCompteurs() {
    const valeurs = { exigences: exigences.length, scenarios: scenarios.length, bugs: bugs.length, journal: journal.length };
    document.querySelectorAll('[data-compte]').forEach((el) => { el.textContent = valeurs[el.dataset.compte]; });
  }

  function rendreKpis() {
    const tests = totalTests();
    const echecs = totalEchecs();
    const couvertes = exigences.filter((e) => scenarios.some((s) => s.spec === e.id)).length;
    const pct = (n, d) => Math.round((n / d) * 100);
    $('kpis').innerHTML = `
      <div class="kpi"><small>Exigences couvertes</small><b>${couvertes}/${exigences.length}</b><div class="bar"><i style="width:${pct(couvertes, exigences.length)}%;background:var(--accent)"></i></div></div>
      <div class="kpi"><small>Tests</small><b>${tests}</b><div class="bar"><i style="width:100%;background:var(--ink)"></i></div></div>
      <div class="kpi"><small>Taux de réussite</small><b>${pct(tests - echecs, tests)} %</b><div class="bar"><i style="width:${pct(tests - echecs, tests)}%;background:var(--accent)"></i><i style="width:${pct(echecs, tests)}%;background:var(--danger)"></i></div></div>
      <div class="kpi"><small>Bugs probables</small><b>${bugs.length}</b><div class="bar"><i style="width:${bugs.length ? 100 : 0}%;background:var(--danger)"></i></div></div>`;
  }

  function rendreDerniereExecution() {
    $('derniere-execution').innerHTML = tableau(
      ['Exigence', 'Scénario', 'Tests', 'Résultat'],
      scenarios.map((s) => `<tr><td><code>${s.spec}</code></td><td>${echapper(s.titre)}</td><td>${s.exemples}</td><td>${statutScenario(s)}</td></tr>`)
    );
  }

  function rendreCouverture() {
    $('couverture').innerHTML = tableau(
      ['Exigence', 'Scénarios', 'Statut'],
      exigences.map((e) => `<tr><td><code>${e.id}</code></td><td>${scenarios.filter((s) => s.spec === e.id).length}</td><td>${statutExigence(e.id)}</td></tr>`)
    );
  }

  const entreeJournal = (j) => `<li><div class="meta">${echapper(j.date)} · ${echapper(j.commande)} · ${echapper(j.source)}</div><ul>${j.lignes.map((l) => `<li>${echapper(l)}</li>`).join('')}</ul></li>`;

  function rendreJournal() {
    $('journal-recent').innerHTML = journal.slice(0, 2).map(entreeJournal).join('');
    $('journal-complet').innerHTML = journal.map(entreeJournal).join('');
  }

  function rendreExigences() {
    $('liste-exigences').innerHTML = tableau(
      ['ID', 'Exigence', 'Domaine', 'Scénarios', 'Statut'],
      exigences.map((e) => `<tr><td><code>${e.id}</code></td><td>${echapper(e.titre)}</td><td>${e.domaine}</td><td>${scenarios.filter((s) => s.spec === e.id).length}</td><td>${statutExigence(e.id)}</td></tr>`)
    );
    $('exigence').innerHTML = ['<option value="">Je ne sais pas</option>']
      .concat(exigences.map((e) => `<option value="${e.id}">${e.id} : ${echapper(e.titre)}</option>`))
      .join('');
  }

  function rendreScenarios() {
    $('liste-scenarios').innerHTML = tableau(
      ['Tag', 'Scénario', 'Fichier', 'Tests', 'Statut'],
      scenarios.map((s) => `<tr><td><code>@spec:${s.spec}</code></td><td>${echapper(s.titre)}</td><td><code>${s.fichier}</code></td><td>${s.exemples}</td><td>${statutScenario(s)}</td></tr>`)
    );
    $('fichiers-feature').innerHTML = Object.entries(fichiersFeature)
      .map(([nom, contenu]) => `<details class="feature-file panel"><summary><h3 style="display:inline">${nom}</h3></summary><pre>${echapper(contenu)}</pre></details>`)
      .join('');
  }

  function rendreBugs() {
    $('liste-bugs').innerHTML = bugs.length
      ? bugs.map((b) => `
        <article class="panel">
          <h2><span class="pill pill-bug">${b.spec}</span> ${echapper(b.titre)}</h2>
          <p><strong>Attendu (spec) :</strong> ${echapper(b.attendu)}</p>
          <p><strong>Obtenu :</strong> ${echapper(b.obtenu)}</p>
          <p><strong>Pour reproduire :</strong></p>
          <ol>${b.etapes.map((e) => `<li>${echapper(e)}</li>`).join('')}</ol>
        </article>`).join('')
      : '<div class="panel"><p>Aucun bug probable. Toutes les exigences testées sont respectées.</p></div>';
  }

  function toutRendre() {
    rendreCompteurs();
    rendreKpis();
    rendreDerniereExecution();
    rendreCouverture();
    rendreJournal();
    rendreExigences();
    rendreScenarios();
    rendreBugs();
  }

  // ==================== Navigation par ancre ====================
  const VUES = ['tableau-de-bord', 'exigences', 'scenarios', 'bugs', 'maintenance', 'journal'];
  function afficherVue() {
    const vue = VUES.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'tableau-de-bord';
    document.querySelectorAll('[data-vue]').forEach((s) => { s.hidden = s.dataset.vue !== vue; });
    document.querySelectorAll('.portal-nav a').forEach((a) => {
      if (a.getAttribute('href') === `#${vue}`) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = `${document.querySelector(`[data-vue="${vue}"] h1`).textContent} · Portail MotionAI (démo)`;
  }
  window.addEventListener('hashchange', () => { afficherVue(); window.scrollTo(0, 0); });

  // ==================== Lancer les tests (simulation) ====================
  $('lancer-tests').addEventListener('click', async (e) => {
    const bouton = e.currentTarget;
    const log = $('execution-log');
    const statut = $('execution-statut');
    bouton.disabled = true;
    statut.textContent = 'Exécution en cours…';
    log.textContent = '$ npm test\n> bddgen && playwright test\n';
    const pause = (ms) => new Promise((r) => setTimeout(r, ms));
    for (const s of scenarios) {
      await pause(180);
      for (let i = 0; i < s.exemples; i += 1) {
        const ko = i < s.echecs;
        log.textContent += `  ${ko ? '✗' : '✓'} [chromium] @spec:${s.spec} ${s.titre}${s.exemples > 1 ? ` (exemple ${i + 1})` : ''}\n`;
      }
    }
    const tests = totalTests();
    const echecs = totalEchecs();
    log.textContent += `\n  ${tests - echecs} passed, ${echecs} failed`;
    statut.textContent = `${tests} tests exécutés : ${tests - echecs} réussis, ${echecs} bug${echecs > 1 ? 's' : ''} probable${echecs > 1 ? 's' : ''}.`;
    bouton.disabled = false;
  });

  // ==================== Signaler un changement (simulation de /maj-tests) ====================
  const formChangement = $('form-changement');
  let planCourant = null;

  function analyserImpact(texte, exigenceChoisie) {
    const t = texte.toLowerCase();
    const touchées = new Set(exigenceChoisie ? [exigenceChoisie] : []);
    Object.entries(MOTS_CLES).forEach(([id, mots]) => {
      if (mots.some((m) => t.includes(m))) touchées.add(id);
    });
    const lignes = [];
    touchées.forEach((id) => {
      scenarios.filter((s) => s.spec === id).forEach((s) => {
        lignes.push({ fichier: s.fichier, scenario: s.titre, action: 'Modifier', raison: `Règle de ${id} modifiée`, source: SPEC });
      });
    });
    if (!lignes.length) {
      lignes.push({ fichier: 'feature/a-definir.feature', scenario: 'Nouveau scénario', action: 'Ajouter', raison: 'Nouvelle règle, à rattacher à une exigence (@a-confirmer)', source: SPEC });
    }
    lignes.push({ fichier: SPEC, scenario: '—', action: 'Modifier', raison: 'La spec est mise à jour pour refléter le changement', source: 'votre demande' });
    return { texte, ids: [...touchées], lignes };
  }

  formChangement.addEventListener('submit', (e) => {
    e.preventDefault();
    const champ = formChangement.elements.changement;
    const erreur = $('changement-erreur');
    $('maintenance-statut').textContent = '';
    if (!champ.value.trim()) {
      erreur.textContent = 'Décrivez le changement avant de demander un plan';
      champ.setAttribute('aria-invalid', 'true');
      champ.focus();
      return;
    }
    erreur.textContent = '';
    champ.removeAttribute('aria-invalid');
    planCourant = analyserImpact(champ.value.trim(), formChangement.elements.exigence.value);
    $('plan-tableau').innerHTML = tableau(
      ['Fichier', 'Scénario', 'Action', 'Raison', 'Source'],
      planCourant.lignes.map((l) => `<tr><td><code>${echapper(l.fichier)}</code></td><td>${echapper(l.scenario)}</td><td><span class="pill ${l.action === 'Ajouter' ? 'pill-warn' : 'pill-mute'}">${l.action}</span></td><td>${echapper(l.raison)}</td><td>${echapper(l.source)}</td></tr>`)
    );
    $('plan').hidden = false;
  });

  $('valider-plan').addEventListener('click', () => {
    if (!planCourant) return;
    const n = planCourant.lignes.length;
    journal.unshift({
      date: aujourdhui(),
      commande: '/maj-tests',
      source: 'portail',
      lignes: [`Changement : « ${planCourant.texte} »`, `${n} modification${n > 1 ? 's' : ''} appliquée${n > 1 ? 's' : ''} (${planCourant.ids.join(', ') || 'nouvelle exigence'}).`, 'Tests concernés relancés.'],
    });
    if (!planCourant.ids.length) {
      scenarios.push({ spec: 'NOUV-01', titre: 'Nouveau scénario', fichier: 'feature/a-definir.feature', exemples: 1, echecs: 0, aConfirmer: true });
    }
    $('maintenance-statut').textContent = `Plan validé : ${n} modification${n > 1 ? 's' : ''} appliquée${n > 1 ? 's' : ''}. L'entrée a été ajoutée au journal.`;
    terminerPlan();
    toutRendre();
  });

  $('refuser-plan').addEventListener('click', () => {
    $('maintenance-statut').textContent = 'Plan refusé : aucune modification appliquée.';
    terminerPlan();
  });

  function terminerPlan() {
    planCourant = null;
    $('plan').hidden = true;
    formChangement.reset();
  }

  // ==================== Démarrage ====================
  toutRendre();
  afficherVue();
})();
