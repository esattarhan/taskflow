const fs = require('fs');
const path = require('path');

const logDosyasi = path.join(__dirname, '..', 'logs.txt');

function logger(req, res, next) {
  const zaman = new Date().toLocaleString('tr-TR');
  const satir = `[${zaman}] ${req.method} ${req.originalUrl}`;

  console.log(satir);
  fs.appendFile(logDosyasi, satir + '\n', (err) => {
    if (err) console.log('Log yazılamadı:', err.message);
  });

  next();
}

module.exports = logger;
