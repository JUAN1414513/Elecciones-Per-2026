const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ResultadoEncuesta = sequelize.define('resultado_encuesta', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  encuesta_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'encuesta',
      key: 'id'
    }
  },
  candidato_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'candidato',
      key: 'id'
    }
  },
  porcentaje: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false,
    validate: {
      min: 0,
      max: 100
    }
  },
  posicion: {
    type: DataTypes.INTEGER,
    comment: 'Posición en el ranking (1, 2, 3...)'
  },
  variacion_anterior: {
    type: DataTypes.DECIMAL(5, 2),
    comment: 'Variación respecto a encuesta anterior de la misma encuestadora'
  },
  tendencia: {
    type: DataTypes.ENUM('subiendo', 'bajando', 'estable', 'nuevo'),
    defaultValue: 'estable'
  }
}, {
  indexes: [
    { fields: ['encuesta_id'] },
    { fields: ['candidato_id'] },
    { fields: ['porcentaje'] },
    { unique: true, fields: ['encuesta_id', 'candidato_id'] }
  ]
});

module.exports = ResultadoEncuesta;
