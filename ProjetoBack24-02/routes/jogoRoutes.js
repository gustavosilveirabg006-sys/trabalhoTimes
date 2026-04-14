const express = require('express');
const router = express.Router();
const { criarJogo, listarJogos, editarJogo, deletarJogo } = require('../controllers/jogoController');

router.post('/jogos', criarJogo);
router.get('/jogos', listarJogos);
router.put('/jogos/:id', editarJogo);
router.delete('/jogos/:id', deletarJogo);

module.exports = router;
