import React from 'react';

const exigenceData = [
  {
    title: "Un encadrement de qualité",
    desc: "Une attention personnalisée et permanente pour assurer la sécurité, le bien-être et la progression de chaque participant.",
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  },
  {
    title: "Une expérience enrichissante",
    desc: "Des activités stimulantes et des rencontres interculturelles qui favorisent l'ouverture d'esprit et l'autonomie.",
    icon: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  },
  {
    title: "Un impact réel",
    desc: "Des apprentissages concrets et des compétences durables qui feront la différence dans le parcours académique et professionnel.",
    icon: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
  }
];

export default function ExigenceTab() {
  return (
    <div className="animate-fadeInUp space-y-12">
      
      {/* --- 1. INTRODUCTION & GRILLE DES PILIERS --- */}
      <div>
        <div className="flex items-center gap-4 mb-8">
          <span className="h-[3px] w-10 bg-[#E31E24] rounded-full"></span>
          <h3 className="text-[#001529] font-black uppercase tracking-widest text-lg">Nos Piliers</h3>
        </div>

        <p className="text-gray-500 font-medium text-base md:text-lg mb-10 max-w-3xl leading-relaxed">
          Nous veillons à constituer des groupes équilibrés afin de garantir à chaque participant des conditions idéales pour son développement personnel et académique.
        </p>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {exigenceData.map((item, idx) => (
            <div 
              key={idx} 
              className="group relative bg-white border border-gray-100 rounded-[2rem] p-8 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 overflow-hidden cursor-default"
            >
              {/* Effet de fond subtil au survol */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
              
              <div className="relative z-10">
                {/* Icône animée */}
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center shadow-sm text-[#001529] mb-6 group-hover:bg-[#E31E24] group-hover:text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {item.icon}
                  </svg>
                </div>
                
                <h4 className="font-black text-[#001529] uppercase text-[15px] tracking-wide mb-3">
                  {item.title}
                </h4>
                
                <p className="text-sm text-gray-500 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- 2. BANNIÈRE "NOTRE ENGAGEMENT" (Immersive) --- */}
      <div className="relative rounded-[2rem] overflow-hidden shadow-2xl group mt-8">
        
        {/* Image de fond premium */}
        <img 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" 
          alt="Étudiants engagés" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-105 z-0"
        />
        
        {/* Overlay Dégradé (Bleu Nuit vers transparent) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#001529] via-[#001529]/95 to-[#001529]/40 z-10" />
        <div className="absolute inset-0 opacity-10 pointer-events-none z-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* Contenu de la bannière */}
        <div className="relative z-20 p-10 md:p-16 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          
          {/* Icône de sceau/garantie */}
          <div className="w-20 h-20 shrink-0 bg-[#E31E24]/20 backdrop-blur-md border border-[#E31E24]/50 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(227,30,36,0.3)] transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#E31E24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
          </div>
          
          <div className="text-center md:text-left max-w-2xl">
            <h3 className="text-white text-2xl md:text-3xl font-black uppercase tracking-widest mb-4">
              Notre Engagement
            </h3>
            <p className="text-white/80 text-base md:text-lg font-medium leading-relaxed">
              Offrir un cadre structuré, bienveillant et stimulant, permettant à chacun de vivre une expérience internationale unique et formatrice qui marquera son parcours pour toujours.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}