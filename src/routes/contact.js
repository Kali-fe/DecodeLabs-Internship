const express = require('express');
const router  = express.Router();

router.post('/', (req, res) => {

  // ÉTAPE 1 — Extraire les données du body
  const { nom, email, message } = req.body;

  // ÉTAPE 2 — Valider les données
  const erreurs = [];

  if (!nom || nom.trim() === '') {
    erreurs.push("Le champ nom est obligatoire.");
  }

  if (!email || email.trim() === '') {
    erreurs.push("Le champ email est obligatoire.");
  } else if (!email.includes('@')) {
    erreurs.push("L'email doit contenir un caractère '@'.");
  }

  if (!message || message.trim() === '') {
    erreurs.push("Le champ message est obligatoire.");
  } else if (message.trim().length < 10) {
    erreurs.push("Le message doit contenir au moins 10 caractères.");
  }

  // ÉTAPE 3 — Répondre selon le résultat
  if (erreurs.length > 0) {
    return res.status(400).json({
      success : false,
      message : "Données invalides.",
      erreurs : erreurs
    });
  }

  return res.status(201).json({
    success : true,
    message : "Votre message a bien été envoyé.",
    data    : { nom, email, message }
  });

});

module.exports = router;
