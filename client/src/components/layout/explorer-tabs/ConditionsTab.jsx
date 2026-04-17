import React from 'react';

const admissionSteps = [
  { step: 1, title: "Candidature", desc: "Soumission du dossier complet" },
  { step: 2, title: "Analyse", desc: "Étude approfondie du profil" },
  { step: 3, title: "Entretien", desc: "Échange de motivation (si nécessaire)" },
  { step: 4, title: "Validation", desc: "Confirmation de participation" }
];

const conditionsCriteria = [
  { 
    title: "Niveau Linguistique", 
    icon: <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>, 
    items: ["Anglais intermédiaire recommandé", "Espagnol non obligatoire", "Court échange d'évaluation possible"] 
  },
  { 
    title: "Attitude & Implication", 
    icon: <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>, 
    items: ["Curiosité et ouverture d'esprit", "Capacité à évoluer à l'international", "Respect strict des règles du programme"] 
  },
  { 
    title: "Santé & Assurance", 
    icon: <><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></>, 
    items: ["Aptitude certifiée au voyage", "Fiche médicale obligatoire", "Assurance santé et rapatriement fournie"] 
  },
  { 
    title: "Participants Mineurs", 
    icon: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>, 
    items: ["Autorisation parentale obligatoire", "Validation des conditions par les tuteurs", "Engagement de comportement responsable"] 
  }
];

export default function ConditionsTab() {
  return (
    <div className="animate-fadeInUp space-y-12">
      
      {/* --- 1. BANNIÈRE PROCESSUS D'ADMISSION (Style Immersif) --- */}
      <div className="relative rounded-[2rem] p-8 md:p-12 overflow-hidden shadow-2xl group">
        
        {/* Image de fond avec effet zoom */}
        <img 
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80" 
          alt="Étudiants sur un campus" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-105 z-0"
        />
        
        {/* Overlay Bleu Nuit */}
        <div className="absolute inset-0 bg-[#001529]/85 z-10" />
        <div className="absolute inset-0 opacity-20 pointer-events-none z-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        <div className="relative z-20">
          <div className="text-center mb-10">
            <span className="inline-block bg-[#E31E24] text-white px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest mb-3 shadow-lg">
              Sélection
            </span>
            <h3 className="text-white text-2xl md:text-3xl font-black uppercase tracking-tight">
              Processus d'admission
            </h3>
          </div>
          
          {/* Timeline */}
          <div className="relative flex flex-col md:flex-row justify-between gap-8 md:gap-4">
            {/* Ligne connectrice (Desktop) */}
            <div className="hidden md:block absolute top-7 left-[10%] right-[10%] h-[2px] bg-white/10" />
            
            {admissionSteps.map((step, idx) => (
              <div key={idx} className="relative flex flex-col items-center text-center flex-1 group/step">
                {/* Cercle */}
                <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-black text-xl flex items-center justify-center mb-5 relative z-10 shadow-xl group-hover/step:bg-[#E31E24] group-hover/step:border-[#E31E24] group-hover/step:scale-110 transition-all duration-300">
                  {step.step}
                </div>
                {/* Textes */}
                <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-2">{step.title}</h4>
                <p className="text-white/60 text-xs font-medium max-w-[160px] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- 2. GRILLE DES CRITÈRES ESSENTIELS (Style Minimaliste) --- */}
      <div>
        <div className="flex items-center gap-4 mb-8">
          <span className="h-[3px] w-10 bg-[#E31E24] rounded-full"></span>
          <h3 className="text-[#001529] font-black uppercase tracking-widest text-lg">Critères essentiels</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {conditionsCriteria.map((criterion, idx) => (
            <div 
              key={idx} 
              className="group bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 cursor-default"
            >
              {/* En-tête de carte */}
              <div className="flex items-center gap-5 mb-6">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center shadow-sm text-[#001529] group-hover:bg-[#E31E24] group-hover:text-white transition-colors duration-300">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {criterion.icon}
                  </svg>
                </div>
                <h4 className="font-black text-[#001529] uppercase text-[14px] tracking-wide leading-tight">
                  {criterion.title}
                </h4>
              </div>
              
              {/* Liste à puces */}
              <ul className="space-y-3">
                {criterion.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-3 text-sm text-gray-500 font-medium">
                    <svg className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5 opacity-70 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}