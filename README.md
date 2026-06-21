# DecodeLabs API — Backend Project 2

API REST développée avec Node.js et Express.
Batch 2026 | Développée par : Gilchrist VEGBA 

---

## Installation

```bash
npm install
node src/app.js
```

Le serveur démarre sur : `http://localhost:3000`

---

## Endpoints

### GET /services
Retourne la liste des services disponibles.

**Requête**
GET http://localhost:3000/services

**Réponse succès — 200 OK**
```json
{
  "success": true,
  "message": "Liste des services récupérée.",
  "data": [
    {
      "id": 1,
      "nom": "Création de site vitrine",
      "description": "Site web professionnel responsive",
      "prix": 150000
    }
  ]
}
```

---

### GET /projets
Retourne la liste des réalisations.

**Requête**
GET http://localhost:3000/projets

**Réponse succès — 200 OK**
```json
{
  "success": true,
  "message": "Liste des projets récupérés",
  "data": [
    {
      "id": 1,
      "nom": "Baya",
      "description": "Site e-commerce de vente de perles",
      "technos": ["HTML", "CSS", "JavaScript"],
      "annee": 2026,
      "url": "https://bayagirl.unaux.com/"
    }
  ]
}
```

---

### POST /contact
Envoie un message de contact. Valide les données reçues.

**Requête**
POST http://localhost:3000/contact

Content-Type: application/json

**Body requis**
```json
{
  "nom": "Johanne",
  "email": "johanne@exemple.com",
  "message": "Bonjour je voudrais un devis pour mon projet."
}
```

**Réponse succès — 201 Created**
```json
{
  "success": true,
  "message": "Votre message a bien été envoyé.",
  "data": {
    "nom": "Johanne",
    "email": "johanne@exemple.com",
    "message": "Bonjour je voudrais un devis pour mon projet."
  }
}
```

**Réponse erreur — 400 Bad Request**
```json
{
  "success": false,
  "message": "Données invalides.",
  "erreurs": [
    "Le champ nom est obligatoire.",
    "L'email doit contenir un caractère '@'.",
    "Le message doit contenir au moins 10 caractères."
  ]
}
```

---

## Règles de validation — POST /contact

| Champ   | Obligatoire | Règle                          |
|---------|-------------|--------------------------------|
| nom     | Oui         | Non vide                       |
| email   | Oui         | Non vide + contient @          |
| message | Oui         | Non vide + minimum 10 caractères |

---

## Structure du projet
decodelabs-api/

├── src/

│   ├── routes/

│   │   ├── contact.js

│   │   ├── services.js

│   │   └── projets.js

│   └── app.js

├── package.json

└── README.md

---

## Stack technique

- Runtime : Node.js v20.20.2
- Framework : Express.js
- Format : JSON
- Test : Postman