const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const { criarJogador, listarJogadores, editarJogador, deletarJogador } = require('../controllers/jogadorController');

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, path.join(__dirname, '../uploads')),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
        cb(null, name);
    }
});
const upload = multer({ storage });

router.post('/jogadores', upload.single('imagem'), criarJogador);
router.get('/jogadores', listarJogadores);
router.put('/jogadores/:id', upload.single('imagem'), editarJogador);
router.delete('/jogadores/:id', deletarJogador);

module.exports = router;