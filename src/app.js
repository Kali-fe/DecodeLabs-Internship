const express = require('express');
const app = express();
app.use(express.json());

const servicesRoutes = require ('./routes/services');
const projetsRoutes = require ('./routes/projets');
const contactRoutes = require ('./routes/contact');

app.use('/services', servicesRoutes);
app.use('/projets', projetsRoutes);
app.use('/contact', contactRoutes);
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});