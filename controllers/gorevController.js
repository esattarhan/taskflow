const depo = require('../data/depo');

const alanlar = ['title', 'description', 'assignee', 'priority', 'status'];

function listele(req, res) {
  res.json(depo.oku());
}

function detay(req, res) {
  const bulunan = depo.oku().find((g) => g.id === Number(req.params.id));

  if (!bulunan) {
    return res.status(404).json({ hata: 'Görev bulunamadı' });
  }
  res.json(bulunan);
}

function ekle(req, res) {
  const body = req.body || {};

  const gorevler = depo.oku();
  // silinen kayıtlar yüzünden length kullanırsak id çakışabiliyor
  const sonId = gorevler.reduce((max, g) => Math.max(max, g.id), 0);

  const yeni = {
    id: sonId + 1,
    title: body.title,
    description: body.description || '',
    assignee: body.assignee || null,
    priority: body.priority || 'medium',
    status: body.status || 'pending',
    createdAt: new Date().toISOString()
  };

  gorevler.push(yeni);
  depo.kaydet(gorevler);
  res.status(201).json(yeni);
}

function guncelle(req, res) {
  const body = req.body || {};
  const gorevler = depo.oku();
  const kayit = gorevler.find((g) => g.id === Number(req.params.id));

  if (!kayit) {
    return res.status(404).json({ hata: 'Görev bulunamadı' });
  }
  // id ve createdAt dışarıdan değiştirilemesin
  alanlar.forEach((alan) => {
    if (body[alan] !== undefined) kayit[alan] = body[alan];
  });

  depo.kaydet(gorevler);
  res.json(kayit);
}

function sil(req, res) {
  const gorevler = depo.oku();
  const sira = gorevler.findIndex((g) => g.id === Number(req.params.id));

  if (sira === -1) {
    return res.status(404).json({ hata: 'Görev bulunamadı' });
  }

  const [silinen] = gorevler.splice(sira, 1);
  depo.kaydet(gorevler);
  res.json({ mesaj: 'Görev silindi', gorev: silinen });
}

module.exports = { listele, detay, ekle, guncelle, sil };