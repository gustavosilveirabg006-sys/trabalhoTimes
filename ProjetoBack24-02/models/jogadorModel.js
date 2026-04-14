const mongoose = require('mongoose');

const jogadorSchema = new mongoose.Schema({
    nome: { type: String, required: [true, 'O nome é obrigatório'] },
    posicao: { type: String, required: [true, 'A posição é obrigatória'] },
    idade: { type: Number, required: [true, 'A idade é obrigatória'], min: [0, 'Idade deve ser maior ou igual a zero'] },
    time: {type: mongoose.Schema.Types.ObjectId, ref: 'Time', required: true },
    imagem: { type: String, default: '' }
},
{
    timestamps: true 
})

module.exports = mongoose.model('Jogador', jogadorSchema);