const express = require('express');
const ModelUser = require('./models');
const app = express();

app.use(express.json()); 
app.use(express.static(__dirname)); // Para que Node encuentre el HTML

// Ruta para mostrar el formulario al abrir http://localhost:3005
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

const router = express.Router();

// Ruta de Registro
router.post('/registro', async (req, res) => {
    try {
        const respuesta = await ModelUser.create(req.body);
        res.send({ mensaje: "✅ Registro exitoso", datos: respuesta });
    } catch (error) {
        res.status(400).send("❌ Error: " + error);
    }
});

// Ruta de Login (Autenticación)
router.post('/login', async (req, res) => {
    try {
        const { correo, password } = req.body;
        const usuario = await ModelUser.findOne({ correo });

        if (usuario && usuario.password === password) {
            res.send({ mensaje: "✅ Autenticación satisfactoria", nombre: usuario.nombre });
        } else {
            res.status(401).send({ mensaje: "❌ Error en la autenticación" });
        }
    } catch (error) {
        res.status(500).send("Error del servidor");
    }
});

app.use(router);
app.listen(3005, () => console.log('Servidor en puerto 3005'));