import React, { useState } from 'react';

// Imports des composants enfants
import ProgramsTab from './explorer-tabs/ProgramsTab';
import HousingTab from './explorer-tabs/HousingTab';
import ConditionsTab from './explorer-tabs/ConditionsTab';
import ExigenceTab from './explorer-tabs/ExigenceTab';

const categories = [
  { id: 'programmes', label: 'Programmes', svg: <><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></> },
  { id: 'hebergement', label: 'Hébergement', svg: <><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></> },
  { id: 'conditions', label: 'Conditions', svg: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></> },
  { id: 'exigence', label: 'Exigence', svg: <><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></> }
];

export default function Explorer() {
  const [activeTab, setActiveTab] = useState('programmes');

  return (
    <section className="relative z-50 -mt-10 sm:-mt-16 w-full px-4 mb-20">
      <div className="max-w-[1240px] mx-auto">
        
        {/* --- BARRE DE NAVIGATION RESPONSIVE --- */}
        <div className="bg-[#1A1A1A] flex items-stretch rounded-t-[1.5rem] md:rounded-t-2xl overflow-hidden shadow-2xl">
          
          {/* BOUTON FIXE EXPLORER (Visible sur Desktop / Icone sur Mobile) */}
          <div className="bg-[#E31E24] text-white px-5 md:px-8 py-5 flex items-center gap-3 border-r border-white/10 shrink-0">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
             <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] hidden lg:block">Explorer</span>
          </div>

          {/* ONGLETS AVEC SCROLL HORIZONTAL SUR MOBILE */}
          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`
                  relative flex items-center gap-3 px-6 md:px-8 py-5 transition-all duration-300 border-r border-white/5 min-w-max snap-start
                  ${activeTab === cat.id ? 'bg-white text-black' : 'text-white/60 hover:bg-white/5 hover:text-white'}
                `}
              >
                {/* Ligne rouge active (Top) */}
                {activeTab === cat.id && (
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-[#E31E24] animate-fadeIn" />
                )}
                
                <svg 
                  width="18" height="18" viewBox="0 0 24 24" fill="none" 
                  stroke={activeTab === cat.id ? "#E31E24" : "currentColor"} 
                  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  className="shrink-0"
                >
                  {cat.svg}
                </svg>
                <span className="text-[10px] md:text-[11px] font-black uppercase tracking-widest">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* --- ZONE DE CONTENU --- */}
        <div className="relative bg-white p-6 md:p-10 lg:p-16 rounded-b-[1.5rem] md:rounded-b-2xl shadow-2xl border-x border-b border-gray-100 min-h-[550px] overflow-hidden">
          
          {/* BACKGROUND IMAGE (Optimisée pour la lisibilité) */}
          <div 
            className="absolute inset-0 z-0 pointer-events-none opacity-[0.12]"
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          
          {/* Dégradé pour adoucir les bords de l'image de fond */}
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white/80 z-0 pointer-events-none" />

          {/* CONTENU DYNAMIQUE */}
          <div className="relative z-10">
            <div className="mb-10 md:mb-14">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#001529] uppercase tracking-tighter leading-none">
                {activeTab === 'exigence' ? 'Notre Exigence' : activeTab}
              </h2>
              <div className="flex items-center gap-4 mt-3">
                <div className="h-[2px] w-8 bg-[#E31E24]" />
                <p className="text-gray-400 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
                  {activeTab === 'programmes' && "Des parcours adaptés à chaque étape de votre vie"}
                  {activeTab === 'hebergement' && "Votre bien-être est notre priorité absolue"}
                  {activeTab === 'conditions' && "Les pré-requis pour rejoindre l'aventure"}
                  {activeTab === 'exigence' && "La garantie d'une expérience d'excellence"}
                </p>
              </div>
            </div>

            {/* Animation de transition simple entre les onglets */}
            <div className="animate-fadeInUp duration-500">
              {activeTab === 'programmes' && <ProgramsTab />}
              {activeTab === 'hebergement' && <HousingTab />}
              {activeTab === 'conditions' && <ConditionsTab />}
              {activeTab === 'exigence' && <ExigenceTab />}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}