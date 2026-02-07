const express = require('express');
const router = express.Router();

const candidatoRoutes = require('./candidatoRoutes');
const encuestaRoutes = require('./encuestaRoutes');
const votoRoutes = require('./votoRoutes');
const investigacionRoutes = require('./investigacionRoutes');

// Información de la API
router.get('/', (req, res) => {
  res.json({
    nombre: 'API Elecciones Perú 2026',
    version: '1.0.0',
    descripcion: 'API para consulta de datos electorales, encuestas e investigaciones',
    endpoints: {
      candidatos: '/api/candidatos',
      encuestas: '/api/encuestas',
      votos: '/api/votos',
      investigaciones: '/api/investigaciones'
    },
    documentacion: '/api/docs'
  });
});

// Rutas
router.use('/candidatos', candidatoRoutes);
router.use('/encuestas', encuestaRoutes);
router.use('/votos', votoRoutes);
router.use('/investigaciones', investigacionRoutes);

module.exports = router;
