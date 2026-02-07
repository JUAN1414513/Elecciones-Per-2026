# 🇵🇪 Sistema de Información Electoral - Perú 2026

Sistema web completo para consulta de datos electorales, encuestas de opinión e investigaciones legales de candidatos presidenciales de Perú 2026.

## 📋 Características

### Backend (Node.js + Express + PostgreSQL)
- ✅ API RESTful completa
- ✅ Base de datos relacional con Sequelize ORM
- ✅ Autenticación y autorización con JWT
- ✅ Rate limiting y seguridad con Helmet
- ✅ Logging con Winston
- ✅ Cron jobs para actualización automática de datos
- ✅ Validación de datos con express-validator
- ✅ Manejo de errores centralizado

### Frontend (React + TailwindCSS)
- ✅ SPA con React Router
- ✅ Estado global con Zustand
- ✅ Fetching de datos con React Query
- ✅ Gráficos con Chart.js
- ✅ UI responsiva con TailwindCSS
- ✅ Notificaciones con react-hot-toast
- ✅ TypeScript ready

### Funcionalidades
- 📊 Consulta de candidatos con filtros avanzados
- 📈 Comparación de encuestas (CPI, Ipsos, Datum, IEP)
- 📉 Evolución histórica de candidatos
- ⚖️ Información de investigaciones legales
- 🗳️ Sistema de votación web (no oficial)
- 📱 Diseño responsive para móvil y desktop

## 🚀 Instalación

### Prerrequisitos
- Node.js >= 18.0.0
- PostgreSQL >= 13
- npm >= 9.0.0

### 1. Clonar repositorio
\`\`\`bash
git clone https://github.com/tu-usuario/elecciones-peru-2026.git
cd elecciones-peru-2026
\`\`\`

### 2. Configurar Backend

\`\`\`bash
cd backend
npm install

# Copiar archivo de variables de entorno
cp .env.example .env

# Editar .env con tus credenciales de base de datos
nano .env
\`\`\`

### 3. Configurar Base de Datos

\`\`\`bash
# Crear base de datos en PostgreSQL
psql -U postgres
CREATE DATABASE elecciones_peru_2026;
\q

# Ejecutar migraciones
npm run migrate

# (Opcional) Cargar datos de ejemplo
npm run seed
\`\`\`

### 4. Configurar Frontend

\`\`\`bash
cd ../frontend
npm install

# Copiar archivo de variables de entorno
cp .env.example .env

# Editar .env si es necesario
nano .env
\`\`\`

## 🏃 Ejecutar en desarrollo

### Backend
\`\`\`bash
cd backend
npm run dev
# Servidor corriendo en http://localhost:5000
\`\`\`

### Frontend
\`\`\`bash
cd frontend
npm start
# Aplicación corriendo en http://localhost:3000
\`\`\`

## 📚 API Endpoints

### Candidatos
- \`GET /api/candidatos\` - Obtener todos los candidatos
- \`GET /api/candidatos/:id\` - Obtener candidato por ID
- \`GET /api/candidatos/ranking\` - Ranking actual
- \`GET /api/candidatos/:id/encuestas\` - Historial de encuestas
- \`GET /api/candidatos/:id/investigaciones\` - Investigaciones legales

### Encuestas
- \`GET /api/encuestas\` - Todas las encuestas
- \`GET /api/encuestas/:id\` - Encuesta por ID
- \`GET /api/encuestas/comparacion\` - Comparar encuestadoras
- \`GET /api/encuestas/evolucion/:candidatoId\` - Evolución temporal

### Votos (Encuesta Web)
- \`POST /api/votos\` - Registrar voto
- \`GET /api/votos/resultados\` - Resultados actuales
- \`GET /api/votos/estadisticas\` - Estadísticas generales

### Investigaciones
- \`GET /api/investigaciones\` - Todas las investigaciones
- \`GET /api/investigaciones/:id\` - Investigación por ID

## 🗄️ Estructura de Base de Datos

### Tablas Principales
- \`candidato\` - Información de candidatos
- \`encuesta\` - Datos de encuestas oficiales
- \`resultado_encuesta\` - Resultados por candidato y encuesta
- \`investigacion\` - Investigaciones y procesos legales
- \`voto_usuario\` - Votos de encuesta web

## 🔐 Seguridad

- ✅ Helmet.js para headers HTTP seguros
- ✅ Rate limiting para prevenir abuso
- ✅ Validación de datos de entrada
- ✅ Sanitización contra SQL injection
- ✅ CORS configurado
- ✅ Variables de entorno para secretos

## 📊 Fuentes de Datos

Las encuestas oficiales provienen de:
- **CPI** - Compañía Peruana de Estudios de Mercado
- **Ipsos Perú** - Ipsos Public Affairs
- **Datum Internacional** - Datum
- **IEP** - Instituto de Estudios Peruanos

Investigaciones legales de:
- Ministerio Público - Fiscalía de la Nación
- Poder Judicial del Perú
- Tribunal Constitucional

## 🧪 Testing

\`\`\`bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
\`\`\`

## 📦 Deployment

### Backend (Heroku/Railway/DigitalOcean)
\`\`\`bash
# Ejemplo con Heroku
heroku create elecciones-peru-api
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main
\`\`\`

### Frontend (Vercel/Netlify)
\`\`\`bash
# Ejemplo con Vercel
vercel --prod
\`\`\`

## 🤝 Contribuir

1. Fork el proyecto
2. Crea tu rama de feature (\`git checkout -b feature/AmazingFeature\`)
3. Commit tus cambios (\`git commit -m 'Add some AmazingFeature'\`)
4. Push a la rama (\`git push origin feature/AmazingFeature\`)
5. Abre un Pull Request

## ⚖️ Disclaimer Legal

Esta aplicación presenta información de fuentes públicas con fines informativos. La información sobre investigaciones se refiere a procesos en curso o acusaciones. **Ninguna persona es culpable hasta que un juez lo determine mediante sentencia firme.**

El sistema de votación web NO es oficial y no tiene valor electoral. Solo representa la opinión de usuarios que visitaron la página.

## 📝 Licencia

MIT License - ver archivo LICENSE para más detalles

## 👨‍💻 Autor

Desarrollado para informar a la ciudadanía peruana

## 📧 Contacto

- Website: https://elecciones-peru-2026.com
- Email: info@elecciones-peru-2026.com
