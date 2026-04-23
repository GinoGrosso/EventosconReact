const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
// Servir carpeta de imagenes estáticas localmente
app.use('/img', express.static(path.join(__dirname, 'img')));

// Helpers to read files
const getEventos = () => {
  const dataPath = path.join(__dirname, '../data/eventos.json');
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8')).eventos;
};

const getUsuarios = () => {
    const dataPath = path.join(__dirname, '../data/usuarios.json');
    return JSON.parse(fs.readFileSync(dataPath, 'utf-8')).usuarios;
};

// Endpoints
app.get('/api/eventos', (req, res) => {
    try {
        const eventos = getEventos();
        res.json(eventos);
    } catch (e) {
        res.status(500).json({ error: 'Error del servidor al leer los eventos' });
    }
});

app.get('/api/eventos/:id', (req, res) => {
    try {
        const eventos = getEventos();
        const evento = eventos.find(e => e.id === parseInt(req.params.id));
        if (evento) {
            res.json(evento);
        } else {
            res.status(404).json({ error: 'Evento no encontrado' });
        }
    } catch (e) {
        res.status(500).json({ error: 'Error del servidor' });
    }
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    try {
        const usuarios = getUsuarios();
        const user = usuarios.find(u => u.username === username && u.password === password);
        
        if (user) {
            // Remuevo el pass y lo enviamos
            const { password, ...safeUser } = user;
            res.json({ ok: true, ...safeUser });
        } else {
            res.status(401).json({ error: 'Credenciales inválidas' });
        }
    } catch (e) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

app.listen(PORT, () => {
    console.log(`Server API de Eventos corriendo en http://localhost:${PORT}`);
});
