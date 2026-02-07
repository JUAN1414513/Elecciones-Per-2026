const express = require('express');
const router = express.Router();
const candidatoController = require('../controllers/candidatoController');

/**
 * @route   GET /api/candidatos
 * @desc    Obtener todos los candidatos
 * @query   estado, incluir_investigaciones, incluir_encuestas, page, limit
 */
router.get('/', candidatoController.getAllCandidatos);

/**
 * @route   GET /api/candidatos/ranking
 * @desc    Obtener ranking actual según última encuesta
 * @query   encuestadora
 */
router.get('/ranking', candidatoController.getRankingActual);

/**
 * @route   GET /api/candidatos/:id
 * @desc    Obtener candidato por ID
 */
router.get('/:id', candidatoController.getCandidatoById);

/**
 * @route   GET /api/candidatos/:id/encuestas
 * @desc    Obtener historial de encuestas de un candidato
 * @query   encuestadora, desde, hasta
 */
router.get('/:id/encuestas', candidatoController.getEncuestasCandidato);

/**
 * @route   GET /api/candidatos/:id/investigaciones
 * @desc    Obtener investigaciones de un candidato
 * @query   tipo, estado
 */
router.get('/:id/investigaciones', candidatoController.getInvestigacionesCandidato);

module.exports = router;
