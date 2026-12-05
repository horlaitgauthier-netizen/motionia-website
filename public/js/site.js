// Vitrine MotionAI : menu mobile, choix d'offre et formulaire de contact.
// Le formulaire n'a pas encore de backend : l'envoi est simulé côté navigateur.
(() => {
  // ---------- Menu mobile ----------
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');
  toggle?.addEventListener('click', () => {
    const ouvert = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(ouvert));
  });
  nav?.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      nav.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    }
  });

  // ---------- Les boutons d'offre présélectionnent l'offre dans le formulaire ----------
  const offre = document.getElementById('offre');
  document.querySelectorAll('[data-offre]').forEach((lien) =>
    lien.addEventListener('click', () => { offre.value = lien.dataset.offre; })
  );

  // ---------- Formulaire de contact ----------
  const form = document.getElementById('form-contact');
  if (!form) return;
  const statut = document.getElementById('contact-statut');

  const MESSAGES = {
    nom: 'Indiquez votre nom',
    email: 'Saisissez une adresse e-mail valide',
    besoin: 'Décrivez votre besoin en quelques mots',
    accord: 'Votre accord est nécessaire pour être recontacté',
  };
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const regles = {
    nom: (el) => el.value.trim() !== '',
    email: (el) => EMAIL.test(el.value.trim()),
    besoin: (el) => el.value.trim() !== '',
    accord: (el) => el.checked,
  };

  function verifier(champ) {
    const el = form.elements[champ];
    const ok = regles[champ](el);
    el.setAttribute('aria-invalid', String(!ok));
    document.getElementById(`${champ}-erreur`).textContent = ok ? '' : MESSAGES[champ];
    return ok;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    statut.textContent = '';
    const resultats = Object.keys(regles).map(verifier);
    if (resultats.includes(false)) {
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    // TODO : brancher un vrai envoi (API, service de formulaires…).
    statut.textContent = 'Merci ! Votre demande a bien été envoyée. Nous revenons vers vous sous 48 h ouvrées.';
    form.reset();
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  });

  // Efface l'erreur d'un champ dès qu'il est corrigé.
  Object.keys(regles).forEach((champ) => {
    const el = form.elements[champ];
    el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => {
      if (el.getAttribute('aria-invalid') === 'true') verifier(champ);
    });
  });
})();
