# 🚀 Guía Rápida de Instalación

## Opción 1: Instalación Manual (Desarrollo)

### Prerrequisitos
- Node.js 18+ instalado
- PostgreSQL 13+ instalado
- Git instalado

### Pasos

#### 1. Configurar Base de Datos
\`\`\`bash
# Conectar a PostgreSQL
psql -U postgres

# Crear base de datos
CREATE DATABASE elecciones_peru_2026;

# Salir
\q
\`\`\`

#### 2. Configurar Backend
\`\`\`bash
cd backend

# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env

# Editar .env con tus credenciales
# DB_HOST=localhost
# DB_USER=postgres
# DB_PASSWORD=tu_password
# DB_NAME=elecciones_peru_2026

# Ejecutar migraciones (crea las tablas)
npm run migrate

# (Opcional) Cargar datos de ejemplo
npm run seed

# Iniciar servidor en modo desarrollo
npm run dev
# ✅ Backend corriendo en http://localhost:5000
\`\`\`

#### 3. Configurar Frontend (nueva terminal)
\`\`\`bash
cd frontend

# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env

# Iniciar aplicación
npm start
# ✅ Frontend corriendo en http://localhost:3000
\`\`\`

#### 4. Abrir navegador
Visita: http://localhost:3000

---

## Opción 2: Docker (Recomendado)

### Prerrequisitos
- Docker instalado
- Docker Compose instalado

### Pasos

\`\`\`bash
# En la raíz del proyecto
docker-compose up -d

# Esperar a que todos los servicios estén listos
docker-compose logs -f

# Ejecutar migraciones
docker-compose exec backend npm run migrate
\`\`\`

#### Acceder a la aplicación
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **PostgreSQL**: localhost:5432

#### Comandos útiles
\`\`\`bash
# Ver logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Detener servicios
docker-compose down

# Detener y eliminar volúmenes
docker-compose down -v

# Reiniciar un servicio
docker-compose restart backend
\`\`\`

---

## 🔧 Verificar Instalación

### 1. Verificar Backend
\`\`\`bash
curl http://localhost:5000/health
# Debería retornar: {"status":"OK",...}
\`\`\`

### 2. Verificar API
\`\`\`bash
curl http://localhost:5000/api
# Debería retornar información de la API
\`\`\`

### 3. Verificar Frontend
Abre http://localhost:3000 en tu navegador

---

## 📊 Cargar Datos Iniciales

### Manualmente (SQL)
\`\`\`bash
# Conéctate a la base de datos
psql -U postgres -d elecciones_peru_2026

# Ejecutar script SQL
\i /ruta/al/proyecto/backend/database/seed.sql
\`\`\`

### Con Sequelize Seeder
\`\`\`bash
cd backend
npm run seed
\`\`\`

---

## 🐛 Solución de Problemas

### Error: "Cannot connect to database"
**Solución**: Verifica que PostgreSQL esté corriendo y las credenciales en `.env` sean correctas
\`\`\`bash
# Verificar estado de PostgreSQL
sudo systemctl status postgresql

# Iniciar PostgreSQL si está detenido
sudo systemctl start postgresql
\`\`\`

### Error: "Port 3000 already in use"
**Solución**: Cambia el puerto en el frontend
\`\`\`bash
# En frontend/.env
PORT=3001
\`\`\`

### Error: "Module not found"
**Solución**: Reinstala dependencias
\`\`\`bash
rm -rf node_modules package-lock.json
npm install
\`\`\`

### Error: "CORS policy"
**Solución**: Verifica que el backend esté corriendo y la URL en frontend/.env sea correcta
\`\`\`bash
# frontend/.env
REACT_APP_API_URL=http://localhost:5000/api
\`\`\`

---

## 📱 Acceso desde Dispositivos Móviles (red local)

### 1. Obtener IP local
\`\`\`bash
# En Linux/Mac
ifconfig | grep "inet "

# En Windows
ipconfig
\`\`\`

### 2. Configurar CORS en backend
\`\`\`javascript
// backend/src/server.js
app.use(cors({
  origin: '*', // Solo para desarrollo
  credentials: true
}));
\`\`\`

### 3. Acceder desde móvil
http://TU_IP_LOCAL:3000

Ejemplo: http://192.168.1.100:3000

---

## 🚀 Próximos Pasos

1. **Configurar credenciales de producción** en archivos `.env`
2. **Implementar autenticación** si planeas panel administrativo
3. **Configurar scraping** de datos en `/backend/src/jobs/pollUpdater.js`
4. **Personalizar diseño** en componentes de React
5. **Deploy a producción** (Heroku, Vercel, DigitalOcean, etc.)

---

## 📞 Soporte

Si tienes problemas:
1. Revisa los logs: `docker-compose logs` o logs en `/backend/logs/`
2. Verifica que todos los servicios estén corriendo
3. Consulta la documentación en README.md

¡Listo para desarrollar! 🎉
