const express = require('express');
const router = express.Router();
const encuestaController = require('../controllers/encuestaController');

/**
 * @route   GET /api/encuestas
 * @desc    Obtener todas las encuestas
 * @query   encuestadora, desde, hasta, page, limit
 */
router.get('/', encuestaController.getAllEncuestas);

/**
 * @route   GET /api/encuestas/comparacion
 * @desc    Obtener comparación de últimas encuestas por encuestadora
 */
router.get('/comparacion', encuestaController.getComparacionEncuestadoras);

/**
 * @route   GET /api/encuestas/encuestadoras
 * @desc    Obtener lista de encuestadoras disponibles
 */
router.get('/encuestadoras', encuestaController.getEncuestadoras);

/**
 * @route   GET /api/encuestas/evolucion/:candidatoId
 * @desc    Obtener evolución histórica de un candidato
 * @query   encuestadora, meses
 */
router.get('/evolucion/:candidatoId', encuestaController.getEvolucionCandidato);

/**
 * @route   GET /api/encuestas/:id
 * @desc    Obtener encuesta por ID
 */
router.get('/:id', encuestaController.getEncuestaById);

module.exports = router;
