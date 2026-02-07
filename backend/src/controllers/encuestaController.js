const { Encuesta, ResultadoEncuesta, Candidato } = require('../models');
const { Op } = require('sequelize');

const encuestaController = {
  // GET /api/encuestas
  async getAllEncuestas(req, res, next) {
    try {
      const { 
        encuestadora, 
        desde, 
        hasta,
        page = 1,
        limit = 20
      } = req.query;

      const whereClause = { activo: true };
      
      if (encuestadora) {
        whereClause.encuestadora = encuestadora;
      }
      
      if (desde || hasta) {
        whereClause.fecha_publicacion = {};
        if (desde) whereClause.fecha_publicacion[Op.gte] = desde;
        if (hasta) whereClause.fecha_publicacion[Op.lte] = hasta;
      }

      const offset = (page - 1) * limit;

      const { count, rows: encuestas } = await Encuesta.findAndCountAll({
        where: whereClause,
        include: [{
          model: ResultadoEncuesta,
          as: 'resultados',
          include: [{
            model: Candidato,
            as: 'candidato'
          }]
        }],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['fecha_publicacion', 'DESC']],
        distinct: true
      });

      res.json({
        success: true,
        data: encuestas,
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

  // GET /api/encuestas/:id
  async getEncuestaById(req, res, next) {
    try {
      const { id } = req.params;

      const encuesta = await Encuesta.findByPk(id, {
        include: [{
          model: ResultadoEncuesta,
          as: 'resultados',
          include: [{
            model: Candidato,
            as: 'candidato'
          }],
          order: [['porcentaje', 'DESC']]
        }]
      });

      if (!encuesta) {
        return res.status(404).json({
          success: false,
          message: 'Encuesta no encontrada'
        });
      }

      res.json({
        success: true,
        data: encuesta
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /api/encuestas/comparacion
  async getComparacionEncuestadoras(req, res, next) {
    try {
      const encuestadoras = ['CPI', 'Ipsos', 'Datum', 'IEP'];
      const comparacion = [];

      for (const encuestadora of encuestadoras) {
        const ultimaEncuesta = await Encuesta.findOne({
          where: { 
            encuestadora,
            activo: true 
          },
          include: [{
            model: ResultadoEncuesta,
            as: 'resultados',
            include: [{
              model: Candidato,
              as: 'candidato'
            }]
          }],
          order: [['fecha_publicacion', 'DESC']]
        });

        if (ultimaEncuesta) {
          comparacion.push(ultimaEncuesta);
        }
      }

      res.json({
        success: true,
        data: comparacion
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /api/encuestas/encuestadoras
  async getEncuestadoras(req, res, next) {
    try {
      const encuestadoras = await Encuesta.findAll({
        attributes: [
          'encuestadora',
          'nombre_completo'
        ],
        where: { activo: true },
        group: ['encuestadora', 'nombre_completo'],
        raw: true
      });

      res.json({
        success: true,
        data: encuestadoras
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /api/encuestas/evolucion/:candidatoId
  async getEvolucionCandidato(req, res, next) {
    try {
      const { candidatoId } = req.params;
      const { encuestadora, meses = 6 } = req.query;

      const fechaDesde = new Date();
      fechaDesde.setMonth(fechaDesde.getMonth() - parseInt(meses));

      const whereEncuesta = {
        activo: true,
        fecha_publicacion: {
          [Op.gte]: fechaDesde
        }
      };

      if (encuestadora) {
        whereEncuesta.encuestadora = encuestadora;
      }

      const evolucion = await ResultadoEncuesta.findAll({
        where: { candidato_id: candidatoId },
        include: [{
          model: Encuesta,
          as: 'encuesta',
          where: whereEncuesta
        }],
        order: [['encuesta', 'fecha_publicacion', 'ASC']]
      });

      res.json({
        success: true,
        data: evolucion
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = encuestaController;
