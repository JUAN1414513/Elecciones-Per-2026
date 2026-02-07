const express = require('express');
const router = express.Router();
const { Investigacion, Candidato } = require('../models');

/**
 * @route   GET /api/investigaciones
 * @desc    Obtener todas las investigaciones
 * @query   tipo, estado, candidato_id
 */
router.get('/', async (req, res, next) => {
  try {
    const { tipo, estado, candidato_id } = req.query;
    const whereClause = { activo: true };

    if (tipo) whereClause.tipo = tipo;
    if (estado) whereClause.estado = estado;
    if (candidato_id) whereClause.candidato_id = candidato_id;

    const investigaciones = await Investigacion.findAll({
      where: whereClause,
      include: [{
        model: Candidato,
        as: 'candidato',
        attributes: ['id', 'nombre', 'apellido_paterno', 'apellido_materno', 'partido']
      }],
      order: [['fecha_actualizacion', 'DESC']]
    });

    res.json({
      success: true,
      data: investigaciones
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/investigaciones/:id
 * @desc    Obtener investigación por ID
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const investigacion = await Investigacion.findByPk(id, {
      include: [{
        model: Candidato,
        as: 'candidato'
      }]
    });

    if (!investigacion) {
      return res.status(404).json({
        success: false,
        message: 'Investigación no encontrada'
      });
    }

    res.json({
      success: true,
      data: investigacion
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
