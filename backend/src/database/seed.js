const { Candidato, Encuesta, ResultadoEncuesta, Investigacion } = require('../models');
const logger = require('../utils/logger');

/**
 * Script para cargar datos de ejemplo
 * Se ejecuta con: npm run seed
 */

async function seed() {
    try {
        logger.info('🌱 Iniciando carga de datos de ejemplo...');

        // Candidatos de ejemplo
        const candidatos = await Candidato.bulkCreate([
            {
                nombre_completo: 'Juan Pérez García',
                partido_politico: 'Partido Nacional',
                foto_url: 'https://via.placeholder.com/300x400',
                biografia: 'Economista con 20 años de experiencia en el sector público y privado.',
                propuestas: JSON.stringify({
                    economia: 'Impulsar inversión en infraestructura',
                    educacion: 'Aumentar presupuesto educativo al 6% del PBI',
                    salud: 'Crear hospitales especializados en zonas rurales'
                }),
                redes_sociales: JSON.stringify({
                    twitter: '@juanperez',
                    facebook: 'juanperezoficial',
                    instagram: '@juanperezpe'
                }),
                edad: 52,
                profesion: 'Economista',
                experiencia_politica: 'Ex Ministro de Economía'
            },
            {
                nombre_completo: 'María López Rodríguez',
                partido_politico: 'Alianza Popular',
                foto_url: 'https://via.placeholder.com/300x400',
                biografia: 'Abogada constitucionalista, defensora de derechos humanos.',
                propuestas: JSON.stringify({
                    economia: 'Fortalecer MYPE y comercio local',
                    educacion: 'Tecnología en todas las escuelas',
                    salud: 'Seguro universal de salud'
                }),
                redes_sociales: JSON.stringify({
                    twitter: '@marialopez',
                    facebook: 'marialopezoficial',
                    instagram: '@marialopezpe'
                }),
                edad: 48,
                profesion: 'Abogada',
                experiencia_politica: 'Congresista 2016-2021'
            },
            {
                nombre_completo: 'Carlos Mendoza Silva',
                partido_politico: 'Frente Democrático',
                foto_url: 'https://via.placeholder.com/300x400',
                biografia: 'Ingeniero civil especializado en desarrollo urbano sostenible.',
                propuestas: JSON.stringify({
                    economia: 'Modernización del sistema tributario',
                    educacion: 'Infraestructura educativa de calidad',
                    salud: 'Telemedicina para zonas alejadas'
                }),
                redes_sociales: JSON.stringify({
                    twitter: '@carlosmendoza',
                    facebook: 'carlosmendozaoficial',
                    instagram: '@carlosmendozape'
                }),
                edad: 55,
                profesion: 'Ingeniero Civil',
                experiencia_politica: 'Alcalde Provincial 2014-2018'
            }
        ]);

        logger.info(`✅ ${candidatos.length} candidatos creados`);

        // Encuesta de ejemplo
        const encuestas = await Encuesta.bulkCreate([
            {
                nombre_encuestadora: 'CPI',
                fecha_publicacion: new Date('2026-01-15'),
                fecha_trabajo_campo_inicio: new Date('2026-01-05'),
                fecha_trabajo_campo_fin: new Date('2026-01-12'),
                tamanio_muestra: 1500,
                margen_error: 2.5,
                nivel_confianza: 95.0,
                metodologia: 'Encuesta telefónica y presencial',
                universo: 'Población electoral a nivel nacional',
                ambito_geografico: 'Nacional - urbano y rural',
                url_ficha_tecnica: 'https://cpi.pe/encuesta-2026-01'
            },
            {
                nombre_encuestadora: 'Ipsos',
                fecha_publicacion: new Date('2026-01-20'),
                fecha_trabajo_campo_inicio: new Date('2026-01-10'),
                fecha_trabajo_campo_fin: new Date('2026-01-18'),
                tamanio_muestra: 2000,
                margen_error: 2.2,
                nivel_confianza: 95.0,
                metodologia: 'Encuesta presencial cara a cara',
                universo: 'Electores registrados',
                ambito_geografico: 'Nacional',
                url_ficha_tecnica: 'https://ipsos.pe/encuesta-presidencial-2026'
            }
        ]);

        logger.info(`✅ ${encuestas.length} encuestas creadas`);

        // Resultados de encuestas
        const resultados = [];
        for (const encuesta of encuestas) {
            for (const candidato of candidatos) {
                resultados.push({
                    encuesta_id: encuesta.id,
                    candidato_id: candidato.id,
                    porcentaje: Math.floor(Math.random() * 30) + 10, // Entre 10% y 40%
                    margen_error: encuesta.margen_error,
                    tendencia: Math.random() > 0.5 ? 'sube' : 'baja',
                    variacion_puntos: (Math.random() * 4 - 2).toFixed(1) // Entre -2 y +2
                });
            }
        }

        await ResultadoEncuesta.bulkCreate(resultados);
        logger.info(`✅ ${resultados.length} resultados de encuestas creados`);

        // Investigaciones de ejemplo
        const investigaciones = await Investigacion.bulkCreate([
            {
                candidato_id: candidatos[0].id,
                tipo_proceso: 'Fiscal',
                delito_acusacion: 'Presunto enriquecimiento ilícito',
                estado: 'En investigación',
                fiscalia_juzgado: 'Fiscalía Anticorrupción de Lima',
                numero_expediente: '2024-00123-LIMA',
                fecha_inicio: new Date('2024-03-15'),
                descripcion: 'Investigación por incremento patrimonial no justificado',
                fuente_url: 'https://mpfn.gob.pe/expediente/2024-00123'
            },
            {
                candidato_id: candidatos[1].id,
                tipo_proceso: 'Judicial',
                delito_acusacion: 'Difamación',
                estado: 'Archivado',
                fiscalia_juzgado: 'Juzgado Penal de Lima',
                numero_expediente: '2023-00456-LIMA',
                fecha_inicio: new Date('2023-06-20'),
                fecha_fin: new Date('2024-02-10'),
                descripcion: 'Proceso archivado por falta de pruebas',
                fuente_url: 'https://pj.gob.pe/expediente/2023-00456'
            }
        ]);

        logger.info(`✅ ${investigaciones.length} investigaciones creadas`);

        logger.info('🎉 Carga de datos completada exitosamente');
        process.exit(0);

    } catch (error) {
        logger.error('❌ Error durante la carga de datos:', error);
        process.exit(1);
    }
}

seed();
