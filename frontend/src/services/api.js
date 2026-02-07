import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Configurar instancia de axios
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para logging (desarrollo)
if (process.env.NODE_ENV === 'development') {
  api.interceptors.request.use(
    (config) => {
      console.log(`📤 ${config.method?.toUpperCase()} ${config.url}`);
      return config;
    },
    (error) => {
      console.error('❌ Request error:', error);
      return Promise.reject(error);
    }
  );

  api.interceptors.response.use(
    (response) => {
      console.log(`📥 ${response.status} ${response.config.url}`);
      return response;
    },
    (error) => {
      console.error('❌ Response error:', error.response?.data || error.message);
      return Promise.reject(error);
    }
  );
}

// ==================== CANDIDATOS ====================

export const candidatosAPI = {
  getAll: (params = {}) => 
    api.get('/candidatos', { params }),
  
  getById: (id) => 
    api.get(`/candidatos/${id}`),
  
  getRanking: (encuestadora) => 
    api.get('/candidatos/ranking', { params: { encuestadora } }),
  
  getEncuestas: (id, params = {}) => 
    api.get(`/candidatos/${id}/encuestas`, { params }),
  
  getInvestigaciones: (id, params = {}) => 
    api.get(`/candidatos/${id}/investigaciones`, { params })
};

// ==================== ENCUESTAS ====================

export const encuestasAPI = {
  getAll: (params = {}) => 
    api.get('/encuestas', { params }),
  
  getById: (id) => 
    api.get(`/encuestas/${id}`),
  
  getComparacion: () => 
    api.get('/encuestas/comparacion'),
  
  getEncuestadoras: () => 
    api.get('/encuestas/encuestadoras'),
  
  getEvolucion: (candidatoId, params = {}) => 
    api.get(`/encuestas/evolucion/${candidatoId}`, { params })
};

// ==================== VOTOS ====================

export const votosAPI = {
  registrar: (candidatoId) => 
    api.post('/votos', { candidato_id: candidatoId }),
  
  getResultados: () => 
    api.get('/votos/resultados'),
  
  getEstadisticas: () => 
    api.get('/votos/estadisticas')
};

// ==================== INVESTIGACIONES ====================

export const investigacionesAPI = {
  getAll: (params = {}) => 
    api.get('/investigaciones', { params }),
  
  getById: (id) => 
    api.get(`/investigaciones/${id}`)
};

// ==================== UTILIDADES ====================

export const healthCheck = () => 
  axios.get(`${API_URL.replace('/api', '')}/health`);

export default api;
