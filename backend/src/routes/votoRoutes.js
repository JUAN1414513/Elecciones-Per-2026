const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const votoController = require('../controllers/votoController');
const validate = require('../middleware/validate');

/**
 * @route   POST /api/votos
 * @desc    Registrar un voto de usuario
 * @body    { candidato_id: number }
 */
router.post('/',
  [
    body('candidato_id')
      .isInt({ min: 1 })
      .withMessage('ID de candidato inválido')
  ],
  validate,
  votoController.registrarVoto
);

/**
 * @route   GET /api/votos/resultados
 * @desc    Obtener resultados de la encuesta web
 */
router.get('/resultados', votoController.getResultados);

/**
 * @route   GET /api/votos/estadisticas
 * @desc    Obtener estadísticas generales de votos
 */
router.get('/estadisticas', votoController.getEstadisticas);

module.exports = router;
