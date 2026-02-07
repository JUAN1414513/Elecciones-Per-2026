const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const VotoUsuario = sequelize.define('voto_usuario', {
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
  ip_address: {
    type: DataTypes.STRING(45),
    comment: 'IPv4 o IPv6'
  },
  user_agent: {
    type: DataTypes.TEXT
  },
  session_id: {
    type: DataTypes.STRING(255),
    comment: 'ID de sesión para evitar votos duplicados'
  },
  fingerprint: {
    type: DataTypes.STRING(255),
    comment: 'Huella digital del navegador'
  },
  pais: {
    type: DataTypes.STRING(2),
    comment: 'Código ISO del país'
  },
  region: {
    type: DataTypes.STRING(100),
    comment: 'Región o departamento'
  },
  ciudad: {
    type: DataTypes.STRING(100)
  },
  dispositivo: {
    type: DataTypes.ENUM('desktop', 'mobile', 'tablet'),
    comment: 'Tipo de dispositivo'
  },
  validado: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    comment: 'Si el voto pasó validaciones anti-fraude'
  }
}, {
  indexes: [
    { fields: ['candidato_id'] },
    { fields: ['ip_address'] },
    { fields: ['session_id'] },
    { fields: ['created_at'] }
  ]
});

module.exports = VotoUsuario;
