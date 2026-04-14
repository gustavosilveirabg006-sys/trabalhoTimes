const Time = require('../models/timeModel');

const criarTime = async (req, res) => {
    const { nome, cidade, nacionalidade, titulos } = req.body;
    const titulosNumber = Number(titulos) || 0;
    const imagem = req.file ? `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}` : '';

    if(!nome || !cidade || !nacionalidade){
        return res.status(400).json({ msg: "Preencha todos os campos corretamente" })
    }
    try{
        const novoTime = await Time.create({ nome, cidade, nacionalidade, titulos: titulosNumber, imagem });
        const { _id, nome:nomeTime } = novoTime;
        res.status(201).json({ msg: "Time criado com sucesso", time:{id:_id, nome:nomeTime, nacionalidade, titulos: titulosNumber, imagem} });
    } catch (error){
        res.status(500).json({ msg: "Erro ao criar novo time", error: error.message });
    }
}

const listarTimes = async(req, res) =>{
    try {
        const times = await Time.find();
        res.json(times);
    } catch (error) {
        res.status(500).json({ msg:"Erro ao listar times", error: error.message })
    }
}

const editarTime = async (req, res) => {
    const { id } = req.params;
    const { nome, cidade, nacionalidade } = req.body;
    const titulos = req.body.titulos !== undefined ? Number(req.body.titulos) : undefined;
    const imagemPath = req.file ? `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}` : undefined;

    try {
        const time = await Time.findById(id);

        if(!time){
            return res.status(404).json({msg: "Time não existe no banco"});
        }

        if(nome) time.nome = nome;
        if(cidade) time.cidade = cidade;
        if(nacionalidade) time.nacionalidade = nacionalidade;
        if(imagemPath !== undefined) time.imagem = imagemPath;
        if(titulos !== undefined && !Number.isNaN(titulos)) time.titulos = titulos;

        await time.save();

        res.json({
            msg: "Time atualizado com sucesso",
            time: {
                id: time._id,
                nome: time.nome,
                cidade: time.cidade,
                nacionalidade: time.nacionalidade
            }
        });
    } catch (error) {
        res.status(500).json({
            msg: "Erro ao atualizar time",
            error: error.message
        });
    }
};

const deletarTime = async (req, res) => {
    const { id } = req.params;

    try {
        const time = await Time.findByIdAndDelete(id);

        if(!time){
            return res.status(404).json({msg: "Time não encontrado"});
        }

        res.json({ msg: "Time deletado com sucesso"})
    } catch (error) {
        res.status(500).json({
            msg:"Erro ao deletar time",
            error: error.message
        });
    }
};

module.exports = { criarTime, listarTimes, editarTime, deletarTime };