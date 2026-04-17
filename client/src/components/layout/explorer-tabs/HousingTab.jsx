import React from 'react';

const housingData = [
  { 
    title: "Résidence d'accueil", 
    desc: "Des campus modernes et confortables pour se ressourcer.", 
    svg: <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/> 
  },
  { 
    title: "Encadrement 24h/24", 
    desc: "Une équipe professionnelle toujours présente sur place.", 
    svg: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></> 
  },
  { 
    title: "Suivi personnalisé", 
    desc: "Un accompagnement sur-mesure pour chaque participant.", 
    svg: <><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></> 
  },
  { 
    title: "Sécurité absolue", 
    desc: "Des protocoles stricts pour un bien-être garanti.", 
    svg: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/> 
  }
];

export default function HousingTab() {
  return (
    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center animate-fadeInUp">
      
      {/* --- IMAGE PREMIUM (Gauche) --- */}
      <div className="w-full lg:w-5/12 relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl group">
        
        <img 
          src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1000&q=80" 
          alt="Résidence Premium" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110 z-0" 
        />
        
        {/* Overlay sombre progressif */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#001529] via-[#001529]/40 to-transparent opacity-90 z-10" />
        
        {/* Contenu sur l'image */}
        <div className="absolute bottom-8 left-8 right-8 z-20">
          <div className="inline-block bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest shadow-xl mb-4">
            Campus d'Excellence
          </div>
          <h3 className="text-white text-3xl md:text-4xl font-black uppercase tracking-tight leading-[1.1]">
            Vivez comme <br/> chez vous,<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E31E24] to-[#ff6b6b]">en toute sécurité.</span>
          </h3>
        </div>
      </div>

      {/* --- GRILLE DE CONTENU (Droite) --- */}
      <div className="w-full lg:w-7/12 flex flex-col justify-center">
        
        {/* Intro */}
        <div className="mb-10">
          <h3 className="text-2xl font-black text-[#001529] uppercase tracking-tighter mb-4">
            Le standard de qualité Dubai
          </h3>
          <p className="text-gray-500 font-medium leading-relaxed max-w-xl">
            Nous garantissons un environnement de vie sûr, moderne et stimulant pour que chaque étudiant puisse se concentrer pleinement sur son expérience et son développement personnel.
          </p>
        </div>

        {/* Grille des caractéristiques */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
          {housingData.map((item, idx) => (
            <div 
              key={idx} 
              className="group bg-white p-6 md:p-8 rounded-2xl border border-gray-100 hover:border-transparent hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-300 cursor-default"
            >
              {/* Icône (Passe en rouge au survol) */}
              <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#E31E24] group-hover:scale-110 transition-all duration-300">
                <svg 
                  width="26" height="26" viewBox="0 0 24 24" fill="none" 
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                  className="text-[#001529] group-hover:text-white transition-colors duration-300"
                >
                  {item.svg}
                </svg>
              </div>
              
              <h4 className="font-black text-[#001529] uppercase text-[13px] tracking-wide mb-2">
                {item.title}
              </h4>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}