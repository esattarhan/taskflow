const express = require('express');
const logger = require('./middleware/logger');
const gorevRoutes = require('./routes/gorevRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(express.json());

app.use('/tasks', gorevRoutes);

app.listen(PORT, () => {
  console.log(`Sunucu ${PORT} portunda açıldı`);
});