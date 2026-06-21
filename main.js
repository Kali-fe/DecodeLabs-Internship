// ============================================================
// 1. ANNÉE AUTOMATIQUE — Footer copyright
// ============================================================
document.getElementById('annee').textContent = new Date().getFullYear();


// ============================================================
// 2. MENU HAMBURGER — Navigation mobile
// ============================================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('nav[aria-label="Navigation principale"] ul');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('ouvert');
  hamburger.classList.toggle('actif');
});

// Fermer le menu quand on clique sur un lien
const navLiens = document.querySelectorAll('nav ul a');
navLiens.forEach(lien => {
  lien.addEventListener('click', () => {
    navMenu.classList.remove('ouvert');
    hamburger.classList.remove('actif');
  });
});


// ============================================================
// 3. HEADER — Ombre au scroll
// ============================================================
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});


// ============================================================
// 4. VALIDATION FORMULAIRE
// ============================================================
const formulaire = document.querySelector('.formulaire-contact');

formulaire.addEventListener('submit', (e) => {
  e.preventDefault();

  const nom     = document.getElementById('nom').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const erreurs = [];

  if (!nom) {
    erreurs.push("Le champ nom est obligatoire.");
  }

  if (!email) {
    erreurs.push("Le champ email est obligatoire.");
  } else if (!email.includes('@')) {
    erreurs.push("L'email doit contenir un @.");
  }

  if (!message) {
    erreurs.push("Le champ message est obligatoire.");
  } else if (message.length < 10) {
    erreurs.push("Le message doit contenir au moins 10 caractères.");
  }

  if (erreurs.length > 0) {
    afficherMessage(erreurs.join(' '), 'erreur');
    return;
  }

  afficherMessage("Votre message a bien été envoyé ! Nous vous répondons sous 24h.", 'succes');
  formulaire.reset();
});

function afficherMessage(texte, type) {
  // Supprimer l'ancien message s'il existe
  const ancien = document.querySelector('.message-retour');
  if (ancien) ancien.remove();

  const div = document.createElement('div');
  div.className = `message-retour ${type}`;
  div.textContent = texte;

  formulaire.insertAdjacentElement('afterend', div);

  // Disparaît après 5 secondes
  setTimeout(() => div.remove(), 5000);
}