const { VotoUsuario, Candidato } = require('../models');
const { sequelize } = require('../models');

const votoController = {
  // POST /api/votos
  async registrarVoto(req, res, next) {
    try {
      const { candidato_id } = req.body;
      const ip_address = req.ip;
      const user_agent = req.get('user-agent');

      // Validar que el candidato existe
      const candidato = await Candidato.findByPk(candidato_id);
      if (!candidato) {
        return res.status(404).json({
          success: false,
          message: 'Candidato no encontrado'
        });
      }

      // Verificar si ya votó desde esta IP en las últimas 24 horas
      const hace24Horas = new Date(Date.now() - 24 * 60 * 60 * 1000);
      const votoExistente = await VotoUsuario.findOne({
        where: {
          ip_address,
          created_at: {
            [sequelize.Sequelize.Op.gte]: hace24Horas
          }
        }
      });

      if (votoExistente) {
        return res.status(429).json({
          success: false,
          message: 'Ya has votado recientemente. Solo puedes votar una vez cada 24 horas.'
        });
      }

      // Registrar voto
      const nuevoVoto = await VotoUsuario.create({
        candidato_id,
        ip_address,
        user_agent,
        validado: true
      });

      res.status(201).json({
        success: true,
        message: 'Voto registrado exitosamente',
        data: {
          id: nuevoVoto.id,
          candidato_id: nuevoVoto.candidato_id
        }
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /api/votos/resultados
  async getResultados(req, res, next) {
    try {
      const resultados = await VotoUsuario.findAll({
        attributes: [
          'candidato_id',
          [sequelize.fn('COUNT', sequelize.col('candidato_id')), 'total_votos']
        ],
        include: [{
          model: Candidato,
          as: 'candidato',
          attributes: ['id', 'nombre', 'apellido_paterno', 'apellido_materno', 'partido']
        }],
        where: { validado: true },
        group: ['candidato_id', 'candidato.id'],
        order: [[sequelize.fn('COUNT', sequelize.col('candidato_id')), 'DESC']]
      });

      // Calcular total de votos
      const totalVotos = resultados.reduce((sum, r) => 
        sum + parseInt(r.dataValues.total_votos), 0
      );

      // Agregar porcentajes
      const resultadosConPorcentaje = resultados.map(r => ({
        ...r.toJSON(),
        porcentaje: totalVotos > 0 
          ? ((parseInt(r.dataValues.total_votos) / totalVotos) * 100).toFixed(2)
          : 0
      }));

      res.json({
        success: true,
        data: {
          total_votos: totalVotos,
          resultados: resultadosConPorcentaje
        }
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /api/votos/estadisticas
  async getEstadisticas(req, res, next) {
    try {
      const totalVotos = await VotoUsuario.count({
        where: { validado: true }
      });

      const votosHoy = await VotoUsuario.count({
        where: {
          validado: true,
          created_at: {
            [sequelize.Sequelize.Op.gte]: new Date(new Date().setHours(0, 0, 0, 0))
          }
        }
      });

      const votosPorDispositivo = await VotoUsuario.findAll({
        attributes: [
          'dispositivo',
          [sequelize.fn('COUNT', sequelize.col('dispositivo')), 'cantidad']
        ],
        where: { validado: true },
        group: ['dispositivo']
      });

      res.json({
        success: true,
        data: {
          total_votos: totalVotos,
          votos_hoy: votosHoy,
          votos_por_dispositivo: votosPorDispositivo
        }
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = votoController;
