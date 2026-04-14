const mongoose = require('mongoose');

const timeSchema = new mongoose.Schema({
    nome: { type: String, required:[true,'Nome é Obrigatório'] },
    cidade: { type: String, required:[true,'Cidade é Obrigatória']},
    nacionalidade: { type: String, required:[true,'Nacionalidade é Obrigatória'] },
    titulos: { type: Number, default: 0 },
    imagem: { type: String, default: '' },
},
{
    timestamps: true,
});

module.exports = mongoose.model('Time', timeSchema);