import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';

// --- IMPORTS DES PAGES PUBLIQUES ---
// Vérifie bien que les noms de fichiers correspondent (ex: Home.jsx ou Accueil.jsx)
import Home from './pages/Home'; 
import Contact from './pages/Contact';
import Postuler from './pages/Postuler';

// --- IMPORTS DES PAGES ADMIN ---
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';

export default function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    // 1. Vérifier la session actuelle au chargement
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // 2. Écouter les changements d'état (login/logout) en temps réel
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Routes publiques accessibles à tous */}
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/postuler" element={<Postuler />} />
        
        {/* Route de Login pour l'admin */}
        <Route path="/admin/login" element={<Login />} />

        {/* Route protégée : 
          Si 'session' existe (utilisateur connecté), on affiche le Dashboard.
          Sinon, on redirige automatiquement vers la page de Login.
        */}
        <Route 
          path="/admin/dashboard" 
          element={session ? <Dashboard /> : <Navigate to="/admin/login" />} 
        />
      </Routes>
    </BrowserRouter>
  );
}