import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import taskRoutes from './routes/taskRoutes.js';

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connection from './config/db.js';

dotenv.config();
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Route de base 
app.get('/', (req, res) => {
    res.send({message: "API backend MERN operationnelle."});
});

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);

// Connexion mongoDB
connection();

// Lancer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Serveur backend sur le port ${PORT}`);
    console.log(`🔗 Acceder a http://localhost:${PORT}`);
    
})