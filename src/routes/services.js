const express = require('express');
const router = express.Router();
const services = [
  {
    id          : 1,
    nom         : "Création de site vitrine",
    description : "Site web professionnel responsive",
    prix        : 150000
  },
  {
    id          : 2,
    nom         : "Refonte graphique",
    description : "Modernisation de l'identité visuelle",
    prix        : 80000
  },
  {
    id          : 3,
    nom         : "Maintenance mensuelle",
    description : "Suivi et mises à jour du site",
    prix        : 25000
  }
];
router.get('/', (req, res) => {
  res.status(200).json({
    success : true,
    message : "Liste des services récupérée.",
    data    : services
  });
});
module.exports = router;