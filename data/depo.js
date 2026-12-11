// Veritabanı yerine görevleri tasks.json içinde tutuyoruz
const fs = require('fs');
const path = require('path');

const dosya = path.join(__dirname, 'tasks.json');

function oku() {
  return JSON.parse(fs.readFileSync(dosya, 'utf-8'));
}

function kaydet(gorevler) {
  fs.writeFileSync(dosya, JSON.stringify(gorevler, null, 2));
}

module.exports = { oku, kaydet };
