const mongoose = require('mongoose');

const jogoSchema = new mongoose.Schema({
  timeCasa: { type: mongoose.Schema.Types.ObjectId, ref: 'Time', required: true },
  timeFora: { type: mongoose.Schema.Types.ObjectId, ref: 'Time', required: true },
  data: { type: Date, required: true },
  local: { type: String, required: true },
  placarCasa: { type: Number, default: 0 },
  placarFora: { type: Number, default: 0 },
  status: { type: String, default: 'agendado' }
}, {
  timestamps: true
});

module.exports = mongoose.model('Jogo', jogoSchema);