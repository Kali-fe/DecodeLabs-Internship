const express = require('express');
const router = express.Router();
const projets = [
    {
        id         : 1,
        nom        : "Baya",
       description : "Site e-commerce de vente de perles",
       technos     : ["HTML", "CSS", "JavaScript"],
       annee       : 2026,
       url         : "https://bayagirl.unaux.com/"

    },
    {
        id         : 2,
        nom        : "Kupidon",
       description : "Site e-commerce de vente de nuisette sexy",
       technos     : ["HTML", "CSS", "JavaScript"],
       annee       : 2024,
       url         : null
       
    },
    {
        id         : 3,
        nom        : "EduBenin",
       description : "Plateforme éducative béninoise ",
       technos     : ["HTML", "CSS", "JavaScript"],
       annee       : 2024,
       url         : null
       
    }
];
router.get('/', (req, res) => {

    res.status(200).json({
        success : true,
        message : "Liste des projets récupérés",
        data : projets
    });
});
module.exports = router;
