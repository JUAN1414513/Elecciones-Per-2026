import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { candidatosAPI, encuestasAPI, votosAPI, investigacionesAPI } from '../services/api';
import toast from 'react-hot-toast';

// ==================== CANDIDATOS ====================

export const useCandidatos = (params = {}) => {
  return useQuery({
    queryKey: ['candidatos', params],
    queryFn: () => candidatosAPI.getAll(params).then(res => res.data),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

export const useCandidato = (id) => {
  return useQuery({
    queryKey: ['candidato', id],
    queryFn: () => candidatosAPI.getById(id).then(res => res.data),
    enabled: !!id,
  });
};

export const useRanking = (encuestadora) => {
  return useQuery({
    queryKey: ['ranking', encuestadora],
    queryFn: () => candidatosAPI.getRanking(encuestadora).then(res => res.data),
  });
};

// ==================== ENCUESTAS ====================

export const useEncuestas = (params = {}) => {
  return useQuery({
    queryKey: ['encuestas', params],
    queryFn: () => encuestasAPI.getAll(params).then(res => res.data),
    staleTime: 10 * 60 * 1000, // 10 minutos
  });
};

export const useComparacionEncuestas = () => {
  return useQuery({
    queryKey: ['comparacion-encuestas'],
    queryFn: () => encuestasAPI.getComparacion().then(res => res.data),
    staleTime: 15 * 60 * 1000, // 15 minutos
  });
};

export const useEncuestadoras = () => {
  return useQuery({
    queryKey: ['encuestadoras'],
    queryFn: () => encuestasAPI.getEncuestadoras().then(res => res.data),
    staleTime: 60 * 60 * 1000, // 1 hora
  });
};

export const useEvolucion = (candidatoId, params = {}) => {
  return useQuery({
    queryKey: ['evolucion', candidatoId, params],
    queryFn: () => encuestasAPI.getEvolucion(candidatoId, params).then(res => res.data),
    enabled: !!candidatoId,
  });
};

// ==================== VOTOS ====================

export const useResultadosVotos = () => {
  return useQuery({
    queryKey: ['resultados-votos'],
    queryFn: () => votosAPI.getResultados().then(res => res.data),
    refetchInterval: 30000, // Actualizar cada 30 segundos
  });
};

export const useEstadisticasVotos = () => {
  return useQuery({
    queryKey: ['estadisticas-votos'],
    queryFn: () => votosAPI.getEstadisticas().then(res => res.data),
  });
};

export const useRegistrarVoto = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (candidatoId) => votosAPI.registrar(candidatoId),
    onSuccess: () => {
      queryClient.invalidateQueries(['resultados-votos']);
      queryClient.invalidateQueries(['estadisticas-votos']);
      toast.success('¡Voto registrado exitosamente!');
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Error al registrar voto';
      toast.error(message);
    }
  });
};

// ==================== INVESTIGACIONES ====================

export const useInvestigaciones = (params = {}) => {
  return useQuery({
    queryKey: ['investigaciones', params],
    queryFn: () => investigacionesAPI.getAll(params).then(res => res.data),
  });
};

export const useInvestigacionesCandidato = (candidatoId) => {
  return useQuery({
    queryKey: ['investigaciones-candidato', candidatoId],
    queryFn: () => candidatosAPI.getInvestigaciones(candidatoId).then(res => res.data),
    enabled: !!candidatoId,
  });
};
