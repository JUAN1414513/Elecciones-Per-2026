# 🚀 Guía de Deployment en Render

Esta guía explica cómo desplegar el Sistema Electoral Perú 2026 en Render.

## 📋 Requisitos Previos

- Cuenta en [Render](https://render.com)
- Cuenta en GitHub/GitLab
- Proyecto subido a un repositorio Git

---

## 🎯 Opción 1: Deployment Automático con Blueprint (Recomendado)

### 1. Subir código a GitHub

```bash
# Inicializar repositorio Git
git init

# Agregar archivos
git add .

# Commit inicial
git commit -m "Initial commit - Sistema Electoral Perú 2026"

# Agregar repositorio remoto (cambiar URL por tu repositorio)
git remote add origin https://github.com/TU-USUARIO/elecciones-peru-2026.git

# Subir a GitHub
git push -u origin main
```

### 2. Crear servicios en Render desde Blueprint

1. Ir a https://dashboard.render.com
2. Click en **"New"** → **"Blueprint"**
3. Conectar tu repositorio de GitHub
4. Render detectará automáticamente el archivo `render.yaml`
5. Click en **"Apply"**

Render creará automáticamente:
- ✅ Base de datos PostgreSQL
- ✅ Backend API (Node.js)
- ✅ Frontend (React estático)

### 3. Configurar Variables de Entorno

Las variables se configuran automáticamente desde `render.yaml`, pero verifica:

**Backend:**
- `DATABASE_URL` - Se configura automáticamente desde la BD
- `JWT_SECRET` - Se genera automáticamente
- `CORS_ORIGIN` - Actualizar con la URL del frontend

**Frontend:**
- `REACT_APP_API_URL` - URL del backend (https://elecciones-peru-backend.onrender.com/api)
- `REACT_APP_ELECTION_DATE` - 2026-04-12

---

## 🛠️ Opción 2: Deployment Manual

### 1. Crear Base de Datos

1. En Render Dashboard, click **"New"** → **"PostgreSQL"**
2. Configurar:
   - Name: `elecciones-peru-db`
   - Database: `elecciones_peru_2026`
   - User: (auto-generado)
   - Region: Oregon (o el más cercano)
   - Plan: **Free**
3. Click **"Create Database"**
4. Copiar el **Internal Database URL**

### 2. Crear Backend Service

1. Click **"New"** → **"Web Service"**
2. Conectar repositorio GitHub
3. Configurar:
   - Name: `elecciones-peru-backend`
   - Root Directory: `backend`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm run migrate && npm start`
   - Plan: **Free**

4. Agregar Variables de Entorno:
   ```
   NODE_ENV=production
   PORT=5000
   DATABASE_URL=<INTERNAL_DATABASE_URL>
   JWT_SECRET=<GENERAR_SECRETO_SEGURO>
   CORS_ORIGIN=https://TU-FRONTEND.onrender.com
   ```

5. Click **"Create Web Service"**

### 3. Crear Frontend Service

1. Click **"New"** → **"Static Site"**
2. Conectar repositorio GitHub
3. Configurar:
   - Name: `elecciones-peru-frontend`
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `build`

4. Agregar Variables de Entorno:
   ```
   REACT_APP_API_URL=https://elecciones-peru-backend.onrender.com/api
   REACT_APP_ELECTION_DATE=2026-04-12
   ```

5. Click **"Create Static Site"**

---

## ✅ Verificación del Deployment

### 1. Backend Health Check

```bash
curl https://elecciones-peru-backend.onrender.com/health
```

Respuesta esperada:
```json
{
  "status": "OK",
  "timestamp": "2026-02-07T...",
  "uptime": 123.45,
  "environment": "production"
}
```

### 2. Frontend

Abrir: `https://TU-FRONTEND.onrender.com`

### 3. API Endpoints

```bash
# Verificar candidatos
curl https://elecciones-peru-backend.onrender.com/api/candidatos

# Verificar encuestas
curl https://elecciones-peru-backend.onrender.com/api/encuestas
```

---

## 🌱 Cargar Datos Iniciales

```bash
# Opción 1: Desde Render Shell
# En el dashboard del backend, ir a "Shell" y ejecutar:
npm run seed

# Opción 2: Localmente conectado a la BD de Render
# Configurar DATABASE_URL local con la URL externa de Render
npm run seed
```

---

## 🔧 Configuración de Base de Datos PostgreSQL

El proyecto usa Sequelize que detecta automáticamente `DATABASE_URL`:

```javascript
// backend/src/config/database.js
// Sequelize usa DATABASE_URL automáticamente en producción
```

Si `DATABASE_URL` está configurada (como en Render), Sequelize la usará automáticamente. No necesitas configurar manualmente `DB_HOST`, `DB_NAME`, etc.

---

## 🔄 Actualizaciones Automáticas

Render redespliega automáticamente cuando haces push a la rama principal:

```bash
git add .
git commit -m "Actualización de funcionalidad X"
git push origin main
```

Render detectará el cambio y redespliegará automáticamente.

---

## ⚠️ Limitaciones del Plan Free

- **Backend**: Se duerme después de 15 minutos de inactividad
- **Base de datos**: 90 días de retención, luego se elimina
- **Ancho de banda**: 100 GB/mes

**Solución para "dormirse":**
- Usar un servicio de ping como [UptimeRobot](https://uptimerobot.com) para mantener el backend activo

---

## 🐛 Troubleshooting

### Error: "Cannot connect to database"

**Solución:**
1. Verificar que `DATABASE_URL` está configurada correctamente
2. Verificar que la base de datos está activa
3. Revisar logs: "View Logs" en el dashboard

### Error: "CORS policy blocking"

**Solución:**
1. Verificar `CORS_ORIGIN` en variables de entorno del backend
2. Debe coincidir con la URL del frontend

### Frontend no carga datos

**Solución:**
1. Verificar `REACT_APP_API_URL` en variables de frontend
2. Abrir DevTools → Network para ver errores
3. Verificar que el backend esté activo

### Build fails en frontend

**Solución:**
```bash
# Limpiar y rebuilder
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📊 Monitoreo

En Render Dashboard puedes ver:
- **Logs**: Logs en tiempo real de cada servicio
- **Metrics**: CPU, memoria, ancho de banda
- **Events**: Historial de deploys

---

## 🔐 Seguridad en Producción

✅ Variables de entorno seguras (no en código)
✅ HTTPS automático (certificado SSL gratis)
✅ Rate limiting configurado
✅ Helmet.js para headers seguros
✅ CORS restringido a frontend específico

---

## 💡 Mejoras Futuras

- [ ] Migrar a plan pago para evitar "sleep"
- [ ] Configurar dominio personalizado
- [ ] Implementar CI/CD con GitHub Actions
- [ ] Configurar monitoreo con Sentry
- [ ] Backups automáticos de base de datos

---

## 📞 Soporte

Para problemas específicos de Render:
- Documentación: https://render.com/docs
- Soporte: https://render.com/support

---

¡Deployment completado! 🎉🇵🇪
