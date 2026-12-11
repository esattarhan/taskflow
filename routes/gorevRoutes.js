const express = require('express');
const gorev = require('../controllers/gorevController');

const router = express.Router();

router.get('/', gorev.listele);
router.get('/:id', gorev.detay);
router.post('/', gorev.ekle);
router.put('/:id', gorev.guncelle);
router.delete('/:id', gorev.sil);

module.exports = router;
