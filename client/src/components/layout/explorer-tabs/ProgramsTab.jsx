import { useState, useEffect } from 'react';

// --- DONNÉES ENRICHIES AVEC IMAGES LOCALES ---
const programsData = [
  { 
    id: 'junior', 
    title: 'Junior', 
    age: '9–13 ans', 
    // Chemin local pointant vers public/images/
    image: '/images/program-junior.jpg', 
    features: ['Ouverture au monde', 'Activités ludiques', 'Encadrement 24/7'],
    description: "Un programme sécurisant et ludique pour éveiller la curiosité des plus jeunes. L'immersion linguistique et culturelle se fait naturellement à travers des jeux, des ateliers créatifs et des découvertes.",
    modules: [
      { title: "English & Fun", desc: "Apprentissage immersif de l'anglais par le jeu." },
      { title: "Tech Explorers", desc: "Initiation douce au code et à la robotique." },
      { title: "Sport & Team Building", desc: "Activités physiques pour développer l'esprit d'équipe." }
    ]
  },
  { 
    id: 'teen', 
    title: 'Teen', 
    age: '14–17 ans', 
    // Chemin local pointant vers public/images/
    image: '/images/program-teen.jpg', 
    features: ['Orientation académique', 'Développement perso.', 'Réflexions avenir'],
    description: "L'âge des grands choix. Ce cursus aide les adolescents à découvrir leurs talents, à affiner leur projet d'orientation et à gagner une confiance inébranlable en eux-mêmes.",
    modules: [
      { title: "Future Leaders", desc: "Ateliers de prise de parole en public et leadership." },
      { title: "University Prep", desc: "Préparation aux exigences des grandes universités européennes." },
      { title: "Design Thinking", desc: "Résolution de problèmes et créativité appliquée." }
    ]
  },
  { 
    id: 'young-adults', 
    title: 'Young Adults', 
    age: '18–28 ans', 
    // Chemin local pointant vers public/images/
    image: '/images/program-young.jpg', 
    features: ['Carrière & Fac', 'Personal branding', 'Networking pro'],
    description: "Le tremplin ultime pour lancer sa carrière. Un focus intensif sur le réseau, la posture professionnelle et les compétences hautement valorisées sur le marché du travail international.",
    modules: [
      { title: "Personal Branding", desc: "Optimisation de profil LinkedIn et image de marque." },
      { title: "Executive Networking", desc: "Rencontres avec des entrepreneurs et cadres dirigeants." },
      { title: "Tech & Business", desc: "Masterclass sur l'IA, le management et la finance." }
    ]
  }
];

export default function ProgramsTab() {
  const [selectedProgram, setSelectedProgram] = useState(null);

  useEffect(() => {
    if (selectedProgram) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedProgram]);

  return (
    <>
      {/* --- GRILLE DES PROGRAMMES --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fadeInUp">
        {programsData.map((program) => (
          <div 
            key={program.id} 
            className="group relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            <img 
              src={program.image} 
              alt={program.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-110"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#001529] via-[#001529]/60 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-500 z-10" />

            <div className="absolute top-6 right-6 z-20 bg-orange-500 backdrop-blur-md border border-orange-500 text-white px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest shadow-xl">
              {program.age}
            </div>

            <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
              <h4 className="font-black text-3xl text-white uppercase tracking-tight mb-4 group-hover:-translate-y-2 transition-transform duration-500">
                {program.title}
              </h4>
              
              <div className="flex flex-wrap gap-2 mb-8 group-hover:-translate-y-2 transition-transform duration-500 delay-75">
                {program.features.map((feature, idx) => (
                  <span 
                    key={idx} 
                    className="bg-white/20 backdrop-blur-md border border-white/20 text-white px-3 py-1 text-[11px] font-bold rounded-full shadow-sm"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <button 
                onClick={() => setSelectedProgram(program)}
                className="w-full bg-white text-[#001529] py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-[#e26328] hover:text-white transition-colors duration-300 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                Découvrir le programme
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform">
                  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* --- MODALE FULL-SCREEN --- */}
      {selectedProgram && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10 animate-fadeIn">
          
          <div 
            className="absolute inset-0 bg-[#001529]/80 backdrop-blur-md cursor-pointer"
            onClick={() => setSelectedProgram(null)}
          />

          <div className="relative w-full max-w-6xl h-[90vh] md:h-[80vh] bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row z-10 animate-slideUpFade">
            
            <button 
              onClick={() => setSelectedProgram(null)}
              className="absolute top-6 right-6 z-50 w-12 h-12 bg-white/50 backdrop-blur-md border border-white hover:bg-white rounded-full flex items-center justify-center text-[#001529] transition-colors shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>

            <div className="w-full md:w-1/2 h-64 md:h-full relative">
              <img 
                src={selectedProgram.image} 
                alt={selectedProgram.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001529] to-transparent opacity-60 md:hidden" />
            </div>

            <div className="w-full md:w-1/2 h-full p-8 md:p-16 flex flex-col overflow-y-auto bg-[#fdfbf7]">
              
              <div className="mb-4">
                <span className="inline-block bg-[#e26328]/10 text-[#e26328] px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest mb-4">
                  {selectedProgram.age}
                </span>
                <h2 className="text-4xl md:text-6xl font-black text-[#001529] uppercase tracking-tighter leading-none mb-6">
                  {selectedProgram.title}
                </h2>
                <p className="text-gray-600 font-medium text-lg leading-relaxed">
                  {selectedProgram.description}
                </p>
              </div>

              <div className="w-full h-[1px] bg-gray-200 my-8" />

              <h3 className="text-sm font-black text-[#001529] uppercase tracking-widest mb-6">
                Contenu du cursus
              </h3>
              
              <div className="flex flex-col gap-6 mb-10">
                {selectedProgram.modules.map((mod, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center flex-shrink-0 text-[#e26328] font-black">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-[#001529] text-lg mb-1">{mod.title}</h4>
                      <p className="text-gray-500 text-sm font-medium">{mod.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <a 
                  href="/postuler" 
                  className="w-full bg-[#001529] text-white py-5 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-[#e26328] hover:shadow-[0_10px_30px_rgba(226,99,40,0.3)] transition-all duration-300 flex items-center justify-center"
                >
                  Déposer une candidature
                </a>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}