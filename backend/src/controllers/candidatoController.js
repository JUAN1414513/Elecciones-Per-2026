const { Candidato, ResultadoEncuesta, Encuesta, Investigacion } = require('../models');
const { Op } = require('sequelize');

const candidatoController = {
  // GET /api/candidatos
  async getAllCandidatos(req, res, next) {
    try {
      const { 
        estado = 'activo', 
        incluir_investigaciones = 'true',
        incluir_encuestas = 'true',
        page = 1,
        limit = 50
      } = req.query;

      const offset = (page - 1) * limit;

      const includeOptions = [];
      
      if (incluir_investigaciones === 'true') {
        includeOptions.push({
          model: Investigacion,
          as: 'investigaciones',
          where: { activo: true },
          required: false
        });
      }

      if (incluir_encuestas === 'true') {
        includeOptions.push({
          model: ResultadoEncuesta,
          as: 'resultados_encuestas',
          include: [{
            model: Encuesta,
            as: 'encuesta',
            where: { activo: true }
          }],
          required: false,
          limit: 5,
          order: [['encuesta', 'fecha_publicacion', 'DESC']]
        });
      }

      const { count, rows: candidatos } = await Candidato.findAndCountAll({
        where: { 
          estado,
          activo: true 
        },
        include: includeOptions,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['nombre', 'ASC']],
        distinct: true
      });

      res.json({
        success: true,
        data: candidatos,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /api/candidatos/:id
  async getCandidatoById(req, res, next) {
    try {
      const { id } = req.params;

      const candidato = await Candidato.findByPk(id, {
        include: [
          {
            model: Investigacion,
            as: 'investigaciones',
            where: { activo: true },
            required: false
          },
          {
            model: ResultadoEncuesta,
            as: 'resultados_encuestas',
            include: [{
              model: Encuesta,
              as: 'encuesta'
            }],
            required: false
          }
        ]
      });

      if (!candidato) {
        return res.status(404).json({
          success: false,
          message: 'Candidato no encontrado'
        });
      }

      res.json({
        success: true,
        data: candidato
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /api/candidatos/:id/encuestas
  async getEncuestasCandidato(req, res, next) {
    try {
      const { id } = req.params;
      const { encuestadora, desde, hasta } = req.query;

      const whereClause = { activo: true };
      
      if (encuestadora) {
        whereClause.encuestadora = encuestadora;
      }
      
      if (desde || hasta) {
        whereClause.fecha_publicacion = {};
        if (desde) whereClause.fecha_publicacion[Op.gte] = desde;
        if (hasta) whereClause.fecha_publicacion[Op.lte] = hasta;
      }

      const resultados = await ResultadoEncuesta.findAll({
        where: { candidato_id: id },
        include: [{
          model: Encuesta,
          as: 'encuesta',
          where: whereClause
        }],
        order: [['encuesta', 'fecha_publicacion', 'DESC']]
      });

      res.json({
        success: true,
        data: resultados
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /api/candidatos/:id/investigaciones
  async getInvestigacionesCandidato(req, res, next) {
    try {
      const { id } = req.params;
      const { tipo, estado } = req.query;

      const whereClause = { 
        candidato_id: id,
        activo: true 
      };
      
      if (tipo) whereClause.tipo = tipo;
      if (estado) whereClause.estado = estado;

      const investigaciones = await Investigacion.findAll({
        where: whereClause,
        order: [['fecha_inicio', 'DESC']]
      });

      res.json({
        success: true,
        data: investigaciones
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /api/candidatos/ranking
  async getRankingActual(req, res, next) {
    try {
      const { encuestadora } = req.query;

      // Obtener la última encuesta
      const whereClause = { activo: true };
      if (encuestadora) {
        whereClause.encuestadora = encuestadora;
      }

      const ultimaEncuesta = await Encuesta.findOne({
        where: whereClause,
        order: [['fecha_publicacion', 'DESC']]
      });

      if (!ultimaEncuesta) {
        return res.status(404).json({
          success: false,
          message: 'No se encontraron encuestas'
        });
      }

      const ranking = await ResultadoEncuesta.findAll({
        where: { encuesta_id: ultimaEncuesta.id },
        include: [{
          model: Candidato,
          as: 'candidato',
          include: [{
            model: Investigacion,
            as: 'investigaciones',
            where: { activo: true },
            required: false
          }]
        }],
        order: [['porcentaje', 'DESC']]
      });

      res.json({
        success: true,
        data: {
          encuesta: ultimaEncuesta,
          ranking
        }
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = candidatoController;
