const Jogo = require('../models/jogoModel');
const Time = require('../models/timeModel');

const criarJogo = async (req, res) => {
    const { timeCasa, timeFora, data, local, placarCasa, placarFora, status } = req.body;

    if (!timeCasa || !timeFora || !data || !local) {
        return res.status(400).json({ msg: "Preencha todos os campos obrigatórios" });
    }

    if (timeCasa === timeFora) {
        return res.status(400).json({ msg: "Time casa e time fora devem ser diferentes" });
    }

    try {
        const casa = await Time.findById(timeCasa);
        const fora = await Time.findById(timeFora);

        if (!casa || !fora) {
            return res.status(404).json({ msg: "Um ou mais times informados não existem" });
        }

        const novoJogo = await Jogo.create({
            timeCasa,
            timeFora,
            data,
            local,
            placarCasa: Number(placarCasa) || 0,
            placarFora: Number(placarFora) || 0,
            status: status || 'agendado'
        });

        return res.status(201).json({ msg: "Jogo criado com sucesso", jogo: novoJogo });
    } catch (error) {
        res.status(500).json({ msg: "Erro ao criar novo jogo", error: error.message });
    }
};

const listarJogos = async (req, res) => {
    try {
        const jogos = await Jogo.find()
            .populate('timeCasa', 'nome cidade imagem')
            .populate('timeFora', 'nome cidade imagem');

        const normalizeImage = (time) => {
            if (!time) return time;
            const image = time.imagem || '';
            return {
                ...time.toObject(),
                imagem: image && !image.startsWith('http')
                    ? `${req.protocol}://${req.get('host')}${image}`
                    : image
            };
        };

        const jogosWithImages = jogos.map((jogo) => ({
            ...jogo.toObject(),
            timeCasa: normalizeImage(jogo.timeCasa),
            timeFora: normalizeImage(jogo.timeFora)
        }));

        res.json(jogosWithImages);
    } catch (error) {
        res.status(500).json({ msg: "Erro ao listar jogos", error: error.message });
    }
};

const editarJogo = async (req, res) => {
    const { id } = req.params;
    const { timeCasa, timeFora, data, local, placarCasa, placarFora, status } = req.body;

    try {
        const jogo = await Jogo.findById(id);

        if (!jogo) {
            return res.status(404).json({ msg: "Jogo não existe no banco" });
        }

        if (timeCasa) {
            const casa = await Time.findById(timeCasa);
            if (!casa) return res.status(404).json({ msg: "Time casa não existe" });
            jogo.timeCasa = timeCasa;
        }

        if (timeFora) {
            const fora = await Time.findById(timeFora);
            if (!fora) return res.status(404).json({ msg: "Time fora não existe" });
            jogo.timeFora = timeFora;
        }

        if (timeCasa && timeFora && timeCasa === timeFora) {
            return res.status(400).json({ msg: "Time casa e time fora devem ser diferentes" });
        }

        if (data) jogo.data = data;
        if (local) jogo.local = local;
        if (placarCasa !== undefined) jogo.placarCasa = Number(placarCasa) || 0;
        if (placarFora !== undefined) jogo.placarFora = Number(placarFora) || 0;
        if (status) jogo.status = status;

        await jogo.save();

        res.json({ msg: "Jogo atualizado com sucesso", jogo });
    } catch (error) {
        res.status(500).json({ msg: "Erro ao atualizar jogo", error: error.message });
    }
};

const deletarJogo = async (req, res) => {
    const { id } = req.params;

    try {
        const jogo = await Jogo.findByIdAndDelete(id);

        if (!jogo) {
            return res.status(404).json({ msg: "Jogo não encontrado" });
        }

        res.json({ msg: "Jogo deletado com sucesso" });
    } catch (error) {
        res.status(500).json({ msg: "Erro ao deletar jogo", error: error.message });
    }
};

module.exports = { criarJogo, listarJogos, editarJogo, deletarJogo };
