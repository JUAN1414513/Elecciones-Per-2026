const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Investigacion = sequelize.define('investigacion', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  candidato_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'candidato',
      key: 'id'
    }
  },
  tipo: {
    type: DataTypes.ENUM(
      'investigacion_preliminar',
      'investigacion_preparatoria', 
      'acusacion_fiscal',
      'proceso_judicial',
      'sentencia',
      'administrativa',
      'diligencias_preliminares'
    ),
    allowNull: false
  },
  delito: {
    type: DataTypes.STRING(255),
    comment: 'Delito o materia investigada'
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  estado: {
    type: DataTypes.ENUM(
      'en_investigacion',
      'archivado',
      'acusado',
      'en_juicio',
      'sentenciado',
      'sobreseido',
      'prescrito'
    ),
    allowNull: false,
    defaultValue: 'en_investigacion'
  },
  fiscalia: {
    type: DataTypes.STRING(255),
    comment: 'Fiscalía a cargo'
  },
  numero_expediente: {
    type: DataTypes.STRING(100),
    comment: 'Número de expediente o carpeta fiscal'
  },
  fecha_inicio: {
    type: DataTypes.DATEONLY,
    comment: 'Fecha de inicio de la investigación'
  },
  fecha_actualizacion: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  // Medidas cautelares
  medida_cautelar: {
    type: DataTypes.STRING(255),
    comment: 'Prisión preventiva, comparecencia, etc.'
  },
  // Fuentes
  fuente_oficial: {
    type: DataTypes.TEXT,
    comment: 'URL o referencia oficial'
  },
  documento_url: {
    type: DataTypes.TEXT,
    comment: 'URL del documento oficial'
  },
  // Metadata
  verificado: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    comment: 'Si fue verificado con fuente oficial'
  },
  notas: {
    type: DataTypes.TEXT
  },
  activo: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  indexes: [
    { fields: ['candidato_id'] },
    { fields: ['tipo'] },
    { fields: ['estado'] },
    { fields: ['fecha_inicio'] }
  ]
});

module.exports = Investigacion;
