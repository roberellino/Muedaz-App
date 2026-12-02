
const express = require('express');
const cors = require('cors');

const { db } = require('./firebaseAdmin');

const app = express();

app.use(cors());
app.use(express.json());

// Comprobar que el backend funciona
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Backend Muedaz funcionando'
  });
});

// Comprobar conexión con Firebase
app.get('/api/health', async (req, res) => {
  try {
    await db.collection('clientes').limit(1).get();

    res.status(200).json({
      status: 'OK',
      firebase: 'Conectado'
    });
  } catch (error) {
    console.error('Error Firebase:', error);

    res.status(500).json({
      status: 'ERROR',
      message: error.message
    });
  }
});

// Rutas de la aplicación
const clientesRouter = require('./routes/clientes');
const productosRouter = require('./routes/productos');
const remitosRouter = require('./routes/remitos');
const authRoutes = require('./routes/auth');

app.use('/api/clientes', clientesRouter);
app.use('/api/productos', productosRouter);
app.use('/api/remitos', remitosRouter);
app.use('/api/auth', authRoutes);

// Exportar aplicación para Vercel
module.exports = app;
