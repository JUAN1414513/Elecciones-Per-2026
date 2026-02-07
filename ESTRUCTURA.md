# 📁 Estructura del Proyecto

\`\`\`
elecciones-peru-2026/
│
├── backend/                          # Backend API (Node.js + Express)
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # Configuración de Sequelize
│   │   ├── controllers/             # Controladores de rutas
│   │   │   ├── candidatoController.js
│   │   │   ├── encuestaController.js
│   │   │   └── votoController.js
│   │   ├── models/                  # Modelos de Sequelize
│   │   │   ├── Candidato.js
│   │   │   ├── Encuesta.js
│   │   │   ├── ResultadoEncuesta.js
│   │   │   ├── Investigacion.js
│   │   │   ├── VotoUsuario.js
│   │   │   └── index.js
│   │   ├── routes/                  # Rutas de la API
│   │   │   ├── candidatoRoutes.js
│   │   │   ├── encuestaRoutes.js
│   │   │   ├── votoRoutes.js
│   │   │   ├── investigacionRoutes.js
│   │   │   └── index.js
│   │   ├── middleware/              # Middlewares
│   │   │   ├── errorHandler.js
│   │   │   └── validate.js
│   │   ├── utils/                   # Utilidades
│   │   │   └── logger.js
│   │   ├── jobs/                    # Cron jobs
│   │   │   └── pollUpdater.js
│   │   └── server.js                # Punto de entrada
│   ├── logs/                        # Logs de la aplicación
│   ├── .env.example                 # Variables de entorno ejemplo
│   ├── package.json
│   └── Dockerfile
│
├── frontend/                        # Frontend React
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/             # Componentes React
│   │   │   ├── Layout/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   └── Footer.jsx
│   │   │   ├── Candidato/
│   │   │   │   ├── CandidatoCard.jsx
│   │   │   │   ├── CandidatoTable.jsx
│   │   │   │   └── CandidatoModal.jsx
│   │   │   ├── Encuesta/
│   │   │   │   ├── EncuestaChart.jsx
│   │   │   │   └── ComparacionChart.jsx
│   │   │   ├── Votacion/
│   │   │   │   └── VotingForm.jsx
│   │   │   └── Common/
│   │   │       ├── Loading.jsx
│   │   │       ├── ErrorMessage.jsx
│   │   │       └── Badge.jsx
│   │   ├── pages/                  # Páginas
│   │   │   ├── HomePage.jsx
│   │   │   ├── CandidatoDetailPage.jsx
│   │   │   ├── EncuestasPage.jsx
│   │   │   ├── ComparacionPage.jsx
│   │   │   └── VotacionPage.jsx
│   │   ├── services/               # Servicios API
│   │   │   └── api.js
│   │   ├── hooks/                  # Custom hooks
│   │   │   └── useData.js
│   │   ├── store/                  # Estado global (Zustand)
│   │   │   └── index.js
│   │   ├── utils/                  # Utilidades
│   │   │   ├── constants.js
│   │   │   └── helpers.js
│   │   ├── App.js                  # Componente principal
│   │   ├── index.js                # Punto de entrada
│   │   └── App.css
│   ├── .env.example
│   ├── package.json
│   ├── tailwind.config.js
│   ├── nginx.conf                   # Configuración nginx
│   └── Dockerfile
│
├── docker-compose.yml               # Orquestación Docker
├── .gitignore
└── README.md                        # Documentación principal
\`\`\`

## 🎯 Descripción de Carpetas Principales

### Backend

#### `/src/config`
Configuraciones de la aplicación (base de datos, servicios externos, etc.)

#### `/src/models`
Modelos de Sequelize que representan las tablas de la base de datos:
- **Candidato**: Información de candidatos presidenciales
- **Encuesta**: Datos de encuestas oficiales
- **ResultadoEncuesta**: Relación candidato-encuesta con porcentajes
- **Investigacion**: Investigaciones y procesos legales
- **VotoUsuario**: Votos de la encuesta web

#### `/src/controllers`
Lógica de negocio para cada recurso:
- Validaciones
- Procesamiento de datos
- Respuestas a cliente

#### `/src/routes`
Definición de endpoints de la API REST

#### `/src/middleware`
Middlewares personalizados:
- Manejo de errores
- Validación de datos
- Autenticación (futuro)

#### `/src/jobs`
Tareas programadas (cron jobs):
- Actualización automática de encuestas
- Scraping de datos públicos

### Frontend

#### `/src/components`
Componentes React reutilizables organizados por funcionalidad

#### `/src/pages`
Componentes de página que representan rutas de la aplicación

#### `/src/services`
Servicios para comunicación con backend:
- Axios configurado
- Endpoints de API organizados

#### `/src/hooks`
Custom hooks de React:
- Hooks de React Query para fetching
- Hooks de lógica de negocio

#### `/src/store`
Estado global con Zustand:
- Store de filtros
- Store de votación
- Store de UI

## 🔄 Flujo de Datos

\`\`\`
Frontend (React)
    ↓ HTTP Request
API Layer (services/api.js)
    ↓
Backend (Express Routes)
    ↓
Controllers (Lógica de negocio)
    ↓
Models (Sequelize ORM)
    ↓
PostgreSQL Database
\`\`\`

## 🚀 Comandos Útiles

### Backend
\`\`\`bash
npm run dev        # Desarrollo con nodemon
npm start          # Producción
npm run migrate    # Ejecutar migraciones
npm run seed       # Cargar datos iniciales
npm test           # Ejecutar tests
\`\`\`

### Frontend
\`\`\`bash
npm start          # Servidor de desarrollo
npm run build      # Build para producción
npm test           # Ejecutar tests
\`\`\`

### Docker
\`\`\`bash
docker-compose up              # Levantar todos los servicios
docker-compose up -d           # Modo detached
docker-compose down            # Detener servicios
docker-compose logs backend    # Ver logs del backend
\`\`\`
