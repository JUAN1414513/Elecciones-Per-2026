const { sequelize } = require('../models');
const logger = require('../utils/logger');

/**
 * Script para ejecutar migraciones y sincronización de modelos
 * Se ejecuta con: npm run migrate
 */

async function migrate() {
  try {
    logger.info('🔄 Iniciando migración de base de datos...');

    // Verificar conexión
    await sequelize.authenticate();
    logger.info('✅ Conexión a base de datos establecida');

    // Sincronizar modelos (crea tablas si no existen)
    await sequelize.sync({ alter: true });
    logger.info('✅ Modelos sincronizados con la base de datos');

    logger.info('🎉 Migración completada exitosamente');
    process.exit(0);

  } catch (error) {
    logger.error('❌ Error durante la migración:', error);
    process.exit(1);
  }
}

migrate();
