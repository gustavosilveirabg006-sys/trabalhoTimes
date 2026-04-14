const Jogador = require('../models/jogadorModel');
const Time = require('../models/timeModel');

const criarJogador = async (req, res) => {
    const { nome, posicao, idade, timeId } = req.body;
    const imagem = req.file ? `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}` : '';

    if(!nome || !posicao || idade == null || !timeId){
        return res.status(400).json({ msg: "Preencha todos os campos obrigatórios" })
    }
    try{
        const timeExistente = await Time.findById(timeId);
        if(!timeExistente){
            return res.status(404).json({ msg: "Time não existe no sistema" });
        }
        const novoJogador = await Jogador.create({ nome, posicao, idade, time: timeId, imagem });

        return res.status(201).json({msg: "Jogador criado com sucesso", jogador: novoJogador });

    } catch (error){
        res.status(500).json({ msg: "Erro ao criar novo jogador", error: error.message });
    }
}

const listarJogadores = async (req, res) => {
    try {
        const jogadores = await Jogador.find().populate('time', 'nome cidade');
        res.json(jogadores);
    } catch (error) {
        res.status(500).json({ msg: "Erro ao listar jogadores", error: error.message });
    }
}

const editarJogador = async (req, res) => {
    const { id } = req.params;
    const { nome, posicao, idade, timeId } = req.body;
    const imagemPath = req.file ? `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}` : undefined;

    try {
        const jogador = await Jogador.findById(id);

        if(!jogador){
            return res.status(404).json({ msg: "Jogador não existe no banco" });
        }

        if(timeId) {
            const timeExistente = await Time.findById(timeId);
            if(!timeExistente){
                return res.status(404).json({ msg: "Time não existe no sistema" });
            }
            jogador.time = timeId;
        }

        if(nome) jogador.nome = nome;
        if(posicao) jogador.posicao = posicao;
        if(idade != null) jogador.idade = idade;
        if(imagemPath !== undefined) jogador.imagem = imagemPath;

        await jogador.save();

        res.json({ msg: "Jogador atualizado com sucesso", jogador });

    } catch (error) {
        res.status(500).json({ msg: "Erro ao atualizar jogador", error: error.message });
    }
}

const deletarJogador = async (req, res) => {
    const { id } = req.params;

    try {
        const jogador = await Jogador.findByIdAndDelete(id);
        if(!jogador){
            return res.status(404).json({ msg: "Jogador não existe no banco" });
        }
        res.json({ msg: "Jogador deletado com sucesso", jogador });
    } catch (error) {
        res.status(500).json({ msg: "Erro ao deletar jogador", error: error.message });
    }
};

module.exports = { criarJogador, listarJogadores, editarJogador, deletarJogador } 

