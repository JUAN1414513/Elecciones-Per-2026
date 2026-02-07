const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Encuesta = sequelize.define('encuesta', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  encuestadora: {
    type: DataTypes.STRING(100),
    allowNull: false,
    comment: 'CPI, Ipsos, Datum, IEP, etc.'
  },
  nombre_completo: {
    type: DataTypes.STRING(255),
    comment: 'Nombre completo de la empresa encuestadora'
  },
  fecha_inicio: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  fecha_fin: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  fecha_publicacion: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  // Ficha técnica
  muestra: {
    type: DataTypes.INTEGER,
    comment: 'Tamaño de la muestra'
  },
  margen_error: {
    type: DataTypes.DECIMAL(4, 2),
    comment: 'Margen de error en porcentaje'
  },
  nivel_confianza: {
    type: DataTypes.DECIMAL(4, 2),
    defaultValue: 95.0,
    comment: 'Nivel de confianza en porcentaje'
  },
  metodologia: {
    type: DataTypes.TEXT,
    comment: 'Descripción de la metodología empleada'
  },
  cliente: {
    type: DataTypes.STRING(255),
    comment: 'Medio o entidad que encargó la encuesta'
  },
  registro_jne: {
    type: DataTypes.STRING(50),
    comment: 'Número de registro en el JNE'
  },
  // Datos agregados
  voto_blanco: {
    type: DataTypes.DECIMAL(5, 2),
    comment: 'Porcentaje de voto blanco/viciado'
  },
  indecisos: {
    type: DataTypes.DECIMAL(5, 2),
    comment: 'Porcentaje de indecisos/no sabe'
  },
  // Metadata
  url_fuente: {
    type: DataTypes.TEXT,
    comment: 'URL del documento original'
  },
  documento_pdf: {
    type: DataTypes.TEXT,
    comment: 'URL del PDF con resultados completos'
  },
  notas: {
    type: DataTypes.TEXT
  },
  verificado: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    comment: 'Si fue verificado por el equipo'
  },
  activo: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  indexes: [
    { fields: ['encuestadora'] },
    { fields: ['fecha_publicacion'] },
    { fields: ['verificado'] }
  ]
});

module.exports = Encuesta;
