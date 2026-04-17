import { useState, useEffect } from 'react';
import * as Lucide from 'lucide-react'; // Import sécurisé global

export default function HeroBanner() {
  // 1. Les liens pointent maintenant vers ton dossier public/images/
  // Le '/' au début indique à Vite de chercher dans le dossier public
  const backgroundImages = [
    "/images/hero-1.jpg", 
    "/images/hero-2.jpg", 
    "/images/hero-3.jpg",
    "/images/image4.jpg" 
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  // Extraction sécurisée des icônes
  const GlobeIcon = Lucide.Globe || Lucide.Network;
  const GraduationCapIcon = Lucide.GraduationCap || Lucide.Book;
  const SparklesIcon = Lucide.Sparkles || Lucide.Star;
  const MapPinIcon = Lucide.MapPin || Lucide.Map;

  const trustItems = [
    { Icon: GlobeIcon, title: "Immersion", desc: "Rencontres Globales" },
    { Icon: GraduationCapIcon, title: "Cursus Fun", desc: "Apprentissage Dynamique" },
    { Icon: SparklesIcon, title: "Expérience", desc: "Souvenirs Inoubliables" },
    { Icon: MapPinIcon, title: "Espagne 2026", desc: "Madrid & Barcelone", highlight: true }
  ];

  return (
    <section className="relative w-full min-h-screen bg-[#001529] flex flex-col">
      
      <div className="relative flex-grow flex flex-col items-center justify-center pt-20 overflow-hidden">
        
        {/* --- CARROUSEL --- */}
        {backgroundImages.map((img, index) => (
          <div 
            key={index}
            className={`absolute inset-0 z-0 transition-opacity duration-[2000ms] ease-in-out ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div 
              className={`w-full h-full bg-cover bg-center transition-transform duration-[6000ms] ease-linear ${
                index === currentImageIndex ? 'scale-110' : 'scale-105'
              }`}
              style={{ backgroundImage: `url('${img}')` }}
            />
          </div>
        ))}
        
        {/* Overlays */}
        <div className="absolute inset-0 z-10 bg-gradient-to-tr from-[#001529]/95 via-[#001529]/40 to-[#E31E24]/10 opacity-90" />

        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="flex flex-col items-start text-left pt-20">
            
            {/* Tag Edition */}
            <div className="mb-6 flex items-center gap-4 animate-fadeInLeft">
              <div className="h-[2px] w-12 bg-[#E31E24]" />
              <span className="text-[#E31E24] text-[11px] font-black uppercase tracking-[0.4em]">
                Vivez l'été de votre vie
              </span>
            </div>

            {/* Titre XXL */}
            <h1 className="flex flex-col text-[18vw] md:text-[12vw] lg:text-[10vw] font-black text-white leading-[0.8] tracking-[-0.05em] mb-10">
              <span className="animate-fadeInLeft">SUMMER</span>
              <span 
                className="animate-fadeInLeft delay-100 text-transparent stroke-text" 
                style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.4)' }}
              >
                SCHOOL
              </span>
            </h1>

            {/* Paragraphe */}
            <p className="max-w-xl text-white/80 text-lg md:text-xl font-medium leading-relaxed animate-fadeInUp delay-200">
              Oubliez les cours ennuyeux. Connectez-vous avec des jeunes du monde entier, boostez vos compétences et explorez <span className="text-[#E31E24] font-bold">Madrid</span> & <span className="text-[#E31E24] font-bold">Barcelone</span>.
            </p>

          </div>
        </div>

        {/* Indicateurs du Carrousel & Scroll */}
        <div className="absolute bottom-32 md:bottom-20 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-8">
            <div className="flex gap-3">
              {backgroundImages.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    idx === currentImageIndex ? 'w-10 bg-[#E31E24]' : 'w-2 bg-white/30'
                  }`}
                />
              ))}
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 to-white/40 animate-bounce" />
              <span className="text-[8px] text-white/30 uppercase tracking-[0.5em] rotate-180 [writing-mode:vertical-lr]">Scroll</span>
            </div>
        </div>
      </div>

      {/* Floating Trust Bar */}
      <div className="relative z-30 -mt-12 w-full max-w-[1200px] mx-auto px-6 md:px-10 pb-20 hidden md:block">
        <div className="bg-white/95 backdrop-blur-xl grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] rounded-xl md:rounded-none overflow-hidden border border-white">
          {trustItems.map((item, i) => {
            const { Icon } = item;
            return (
              <div key={i} className="p-8 md:p-10 flex flex-col items-center text-center hover:bg-[#fdfbf7] transition-colors group">
                <Icon 
                  className={`w-8 h-8 mb-6 ${item.highlight ? 'text-[#E31E24]' : 'text-[#001529]'} group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300`} 
                  strokeWidth={1.5} 
                />
                <h4 className="text-[#001529] font-black text-[10px] uppercase tracking-[0.2em] mb-2">{item.title}</h4>
                <p className="text-gray-500 text-[9px] font-bold uppercase tracking-widest">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}