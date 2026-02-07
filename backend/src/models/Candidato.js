const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Candidato = sequelize.define('candidato', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  apellido_paterno: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  apellido_materno: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  nombre_completo: {
    type: DataTypes.VIRTUAL,
    get() {
      return `${this.nombre} ${this.apellido_paterno} ${this.apellido_materno}`;
    }
  },
  partido: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  edad: {
    type: DataTypes.INTEGER,
    validate: {
      min: 35, // Edad mínima constitucional
      max: 120
    }
  },
  fecha_nacimiento: {
    type: DataTypes.DATEONLY
  },
  profesion: {
    type: DataTypes.STRING(100)
  },
  imagen_url: {
    type: DataTypes.TEXT
  },
  biografia: {
    type: DataTypes.TEXT
  },
  experiencia_politica: {
    type: DataTypes.TEXT
  },
  estado: {
    type: DataTypes.ENUM('activo', 'retirado', 'inhabilitado'),
    defaultValue: 'activo'
  },
  partido_id: {
    type: DataTypes.INTEGER,
    references: {
      model: 'partido',
      key: 'id'
    }
  },
  // Datos adicionales
  twitter: {
    type: DataTypes.STRING(100)
  },
  facebook: {
    type: DataTypes.STRING(100)
  },
  instagram: {
    type: DataTypes.STRING(100)
  },
  sitio_web: {
    type: DataTypes.STRING(255)
  },
  // Metadata
  jne_codigo: {
    type: DataTypes.STRING(50),
    unique: true,
    comment: 'Código único del JNE'
  },
  activo: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  indexes: [
    { fields: ['nombre_completo'] },
    { fields: ['partido_id'] },
    { fields: ['estado'] },
    { fields: ['jne_codigo'], unique: true }
  ]
});

module.exports = Candidato;
