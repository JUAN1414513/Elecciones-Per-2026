import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Store de filtros y búsqueda
export const useFilterStore = create((set) => ({
  searchTerm: '',
  filterType: 'todos', // todos, investigados, limpios
  sortBy: 'porcentaje', // porcentaje, nombre, investigaciones
  selectedEncuestadora: 'CPI',
  
  setSearchTerm: (term) => set({ searchTerm: term }),
  setFilterType: (type) => set({ filterType: type }),
  setSortBy: (sort) => set({ sortBy: sort }),
  setSelectedEncuestadora: (enc) => set({ selectedEncuestadora: enc }),
  resetFilters: () => set({
    searchTerm: '',
    filterType: 'todos',
    sortBy: 'porcentaje'
  })
}));

// Store de votación (persiste en localStorage)
export const useVoteStore = create(
  persist(
    (set, get) => ({
      hasVoted: false,
      votedCandidateId: null,
      voteTimestamp: null,
      
      registerVote: (candidateId) => set({
        hasVoted: true,
        votedCandidateId: candidateId,
        voteTimestamp: new Date().toISOString()
      }),
      
      canVote: () => {
        const { hasVoted, voteTimestamp } = get();
        if (!hasVoted) return true;
        
        // Verificar si han pasado 24 horas
        const now = new Date();
        const voteDate = new Date(voteTimestamp);
        const hoursDiff = (now - voteDate) / (1000 * 60 * 60);
        
        return hoursDiff >= 24;
      },
      
      resetVote: () => set({
        hasVoted: false,
        votedCandidateId: null,
        voteTimestamp: null
      })
    }),
    {
      name: 'vote-storage'
    }
  )
);

// Store de UI
export const useUIStore = create((set) => ({
  activeTab: 'tabla', // tabla, encuestadoras, comparacion
  selectedCandidateId: null,
  isModalOpen: false,
  isVotingModalOpen: false,
  
  setActiveTab: (tab) => set({ activeTab: tab }),
  setSelectedCandidate: (id) => set({ 
    selectedCandidateId: id,
    isModalOpen: !!id 
  }),
  closeModal: () => set({ 
    isModalOpen: false,
    selectedCandidateId: null 
  }),
  openVotingModal: () => set({ isVotingModalOpen: true }),
  closeVotingModal: () => set({ isVotingModalOpen: false })
}));
