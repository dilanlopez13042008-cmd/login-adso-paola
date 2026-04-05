const mongoose = require('mongoose');

const dbconnect = () => {
    // El link debe tener /adso_db antes del signo de interrogación
    const atlasURI = 'mongodb+srv://paohen2005_db_user:LBI0PMHi6ahf8sen@cluster0.6qix3u6.mongodb.net/adso_db?retryWrites=true&w=majority';

    mongoose.connect(atlasURI)
        .then(() => console.log('✅ ¡Conexión exitosa a MongoDB Atlas!'))
        .catch(err => console.error('❌ Error al conectar a la nube:', err));
};

module.exports = dbconnect;
