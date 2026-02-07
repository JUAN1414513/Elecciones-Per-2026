import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';

// Pages
import HomePage from './pages/HomePage';
import CandidatoDetailPage from './pages/CandidatoDetailPage';
import EncuestasPage from './pages/EncuestasPage';
import ComparacionPage from './pages/ComparacionPage';
import VotacionPage from './pages/VotacionPage';

// Components
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';

// Styles
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="App min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <Navbar />
          
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/candidato/:id" element={<CandidatoDetailPage />} />
              <Route path="/encuestas" element={<EncuestasPage />} />
              <Route path="/comparacion" element={<ComparacionPage />} />
              <Route path="/votacion" element={<VotacionPage />} />
            </Routes>
          </main>

          <Footer />
          
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                iconTheme: {
                  primary: '#4ade80',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
