const mongoose = require('mongoose')
require('dotenv').config()

const connectDB = async() => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        const db = mongoose.connection.db;

        try {
            const indexes = await db.collection('users').indexes();
            if (indexes.some(index => index.name === 'email_1')) {
                await db.collection('users').dropIndex('email_1');
                console.log('Índice email_1 removido do collection users');
            }
        } catch (innerError) {
            if (innerError.codeName !== 'IndexNotFound' && innerError.code !== 27) {
                console.warn('Erro ao verificar/remover índice de email:', innerError.message);
            }
        }

        console.log("MongoDB conectou, professor feliz");
    } catch (error) {
        console.error("Erro ao conectar no MongoDB, professor triste: ", error);
        process.exit(1);
    }
}

module.exports = connectDB;