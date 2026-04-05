const mongoose = require('mongoose');

// 1. LA CONEXIÓN (La pieza que faltaba)
// Reemplaza esto con TU link de Atlas si es diferente
const linkAtlas = 'mongodb+srv://paohen2005_db_user:LBI0PMHi6ahf8sen@cluster0.6qix3u6.mongodb.net/adso_db?retryWrites=true&w=majority';

mongoose.connect(linkAtlas)
    .then(() => console.log('✅ ¡Conexión exitosa a MongoDB Atlas!'))
    .catch(err => console.log('❌ Error de conexión:', err));

// 2. EL ESQUEMA (Lo que ya tenías)
const userSchema = new mongoose.Schema({
    nombre: { type: String },
    correo: { type: String, unique: true },
    password: { type: String }
}, {
    timestamps: true 
});

const ModelUser = mongoose.model("usuarios", userSchema);
module.exports = ModelUser;