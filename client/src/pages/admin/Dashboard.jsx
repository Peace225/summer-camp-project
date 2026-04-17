import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
// Import du composant Sidebar (vérifie bien le chemin)
import Sidebar from '../../pages/admin/Sidebar';
import { 
  Phone, 
  Mail, 
  Calendar, 
  CheckCircle, 
  Clock,
  Loader2,
  RefreshCw,
  Menu
} from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('candidatures');
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // 1. FONCTION DE RÉCUPÉRATION DES DONNÉES
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const { data: records, error } = await supabase
        .from(activeTab)
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setData(records || []);
    } catch (error) {
      console.error("Erreur de récupération :", error);
    } finally {
      setIsLoading(false);
    }
  };

  // 2. LOGIQUE TEMPS RÉEL + CHARGEMENT INITIAL
  useEffect(() => {
    fetchData();

    // Inscription au canal Realtime de Supabase
    const channel = supabase
      .channel('db-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: activeTab },
        () => fetchData() // Recharge les données à chaque changement (Insert/Update/Delete)
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeTab]);

  // 3. MISE À JOUR DU STATUT (Contacté / Validé)
  const updateStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'En attente' || currentStatus === 'Nouveau' ? 'Contacté' : 'Validé';
    try {
      const { error } = await supabase
        .from(activeTab)
        .update({ statut: newStatus })
        .eq('id', id);

      if (error) throw error;
      // Le Realtime se chargera de rafraîchir la liste automatiquement
    } catch (error) {
      console.error("Erreur de mise à jour :", error);
    }
  };

  const formatDate = (dateString) => {
    const options = { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      
      {/* SIDEBAR RESPONSIVE */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />

      {/* CONTENU PRINCIPAL */}
      <main className="flex-1 flex flex-col min-w-0 lg:ml-64 transition-all duration-300">
        
        {/* HEADER MOBILE */}
        <div className="lg:hidden bg-[#001529] p-4 flex items-center justify-between sticky top-0 z-[100] shadow-md">
          <h2 className="text-white font-black uppercase text-sm tracking-tighter">
            Summer<span className="text-[#E31E24]">Admin</span>
          </h2>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="text-white p-2 bg-white/10 rounded-xl active:scale-95 transition-transform"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 md:p-10">
          
          {/* TITRE ET ACTIONS */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-[#001529] uppercase tracking-tight">
                {activeTab === 'candidatures' ? 'Dossiers d\'Admission' : 'Messages Reçus'}
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <p className="text-gray-500 font-medium text-xs md:text-sm uppercase tracking-wider">Sync Temps Réel</p>
              </div>
            </div>
            
            <button 
              onClick={fetchData}
              className="flex items-center justify-center gap-2 bg-white border border-gray-200 text-[#001529] px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gray-50 transition-all shadow-sm active:scale-95"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-[#E31E24]' : ''}`} />
              Rafraîchir
            </button>
          </div>

          {/* TABLEAU RESPONSIVE */}
          <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100">
                    <th className="p-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Candidat</th>
                    <th className="p-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Contact</th>
                    <th className="p-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] hidden md:table-cell">Infos</th>
                    <th className="p-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Statut</th>
                    <th className="p-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {isLoading && data.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="p-20 text-center">
                        <Loader2 className="w-10 h-10 animate-spin mx-auto text-[#E31E24] mb-4" />
                        <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">Chargement sécurisé...</p>
                      </td>
                    </tr>
                  ) : data.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="p-20 text-center text-gray-400 font-medium italic">
                        Aucun dossier trouvé pour le moment.
                      </td>
                    </tr>
                  ) : (
                    data.map((row) => (
                      <tr key={row.id} className="hover:bg-gray-50/50 transition-colors group">
                        
                        {/* Infos Candidat */}
                        <td className="p-5">
                          <div className="font-black text-[#001529] uppercase text-sm">
                            {activeTab === 'candidatures' ? `${row.prenom} ${row.nom}` : row.nom}
                          </div>
                          <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold mt-1 uppercase">
                            <Calendar className="w-3 h-3" />
                            {formatDate(row.created_at)}
                          </div>
                        </td>

                        {/* Coordonnées */}
                        <td className="p-5">
                          <div className="flex flex-col gap-1">
                            <a href={`mailto:${row.email}`} className="text-xs font-bold text-blue-600 hover:text-[#E31E24] transition-colors truncate max-w-[150px]">
                              {row.email}
                            </a>
                            {row.telephone && (
                              <a href={`tel:${row.telephone}`} className="text-xs font-bold text-gray-500 flex items-center gap-1">
                                <Phone className="w-3 h-3 text-green-500" />
                                {row.telephone}
                              </a>
                            )}
                          </div>
                        </td>

                        {/* Programme / Message (Masqué sur petit mobile) */}
                        <td className="p-5 hidden md:table-cell">
                          <span className="inline-block bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter mb-2">
                            {activeTab === 'candidatures' ? row.programme : row.sujet || 'Général'}
                          </span>
                          <p className="text-xs text-gray-400 italic line-clamp-1 italic">
                            {row.motivation || row.message || "Aucun message"}
                          </p>
                        </td>

                        {/* Statut Badge */}
                        <td className="p-5">
                          <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                            row.statut === 'En attente' || row.statut === 'Nouveau' ? 'bg-orange-50 text-orange-600 border border-orange-100' :
                            row.statut === 'Contacté' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                            'bg-green-50 text-green-600 border border-green-100'
                          }`}>
                            {row.statut === 'En attente' || row.statut === 'Nouveau' ? <Clock className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                            {row.statut}
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="p-5 text-right">
                          {(row.statut === 'En attente' || row.statut === 'Nouveau') && (
                            <button 
                              onClick={() => updateStatus(row.id, row.statut)}
                              className="bg-[#001529] text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#E31E24] transition-all shadow-md active:scale-95"
                            >
                              Marquer Contacté
                            </button>
                          )}
                        </td>

                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          

        </div>
      </main>
    </div>
  );
}