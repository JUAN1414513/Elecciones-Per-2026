const sequelize = require('../config/database');

// Importar modelos
const Candidato = require('./Candidato');
const Encuesta = require('./Encuesta');
const ResultadoEncuesta = require('./ResultadoEncuesta');
const Investigacion = require('./Investigacion');
const VotoUsuario = require('./VotoUsuario');

// Definir relaciones

// Candidato - ResultadoEncuesta (1:N)
Candidato.hasMany(ResultadoEncuesta, {
  foreignKey: 'candidato_id',
  as: 'resultados_encuestas'
});
ResultadoEncuesta.belongsTo(Candidato, {
  foreignKey: 'candidato_id',
  as: 'candidato'
});

// Encuesta - ResultadoEncuesta (1:N)
Encuesta.hasMany(ResultadoEncuesta, {
  foreignKey: 'encuesta_id',
  as: 'resultados'
});
ResultadoEncuesta.belongsTo(Encuesta, {
  foreignKey: 'encuesta_id',
  as: 'encuesta'
});

// Candidato - Investigacion (1:N)
Candidato.hasMany(Investigacion, {
  foreignKey: 'candidato_id',
  as: 'investigaciones'
});
Investigacion.belongsTo(Candidato, {
  foreignKey: 'candidato_id',
  as: 'candidato'
});

// Candidato - VotoUsuario (1:N)
Candidato.hasMany(VotoUsuario, {
  foreignKey: 'candidato_id',
  as: 'votos_usuarios'
});
VotoUsuario.belongsTo(Candidato, {
  foreignKey: 'candidato_id',
  as: 'candidato'
});

// Relación M:N entre Candidato y Encuesta a través de ResultadoEncuesta
Candidato.belongsToMany(Encuesta, {
  through: ResultadoEncuesta,
  foreignKey: 'candidato_id',
  otherKey: 'encuesta_id',
  as: 'encuestas'
});

Encuesta.belongsToMany(Candidato, {
  through: ResultadoEncuesta,
  foreignKey: 'encuesta_id',
  otherKey: 'candidato_id',
  as: 'candidatos'
});

module.exports = {
  sequelize,
  Candidato,
  Encuesta,
  ResultadoEncuesta,
  Investigacion,
  VotoUsuario
};
