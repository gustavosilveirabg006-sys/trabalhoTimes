const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const { criarTime, listarTimes, editarTime, deletarTime } = require('../controllers/timeController');

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, path.join(__dirname, '../uploads')),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
        cb(null, name);
    }
});
const upload = multer({ storage });

router.post("/times", upload.single('imagem'), criarTime);
router.get("/times", listarTimes);
router.put("/times/:id", upload.single('imagem'), editarTime);
router.delete("/times/:id", deletarTime);

module.exports = router;