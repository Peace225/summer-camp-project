import React from 'react';

export default function FooterValues() {
  return (
    <footer className="bg-[#001529] text-white pt-24 pb-10 px-6 relative overflow-hidden mt-10">
      
      {/* Lueur d'ambiance en arrière-plan */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E31E24] rounded-full blur-[150px] opacity-20 pointer-events-none transform translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-[1240px] mx-auto relative z-10">
        
        {/* --- 1. GROS CALL-TO-ACTION FINAL --- */}
        <div className="flex flex-col md:flex-row items-center justify-between bg-white/5 border border-white/10 p-10 md:p-14 rounded-[2rem] mb-20 backdrop-blur-sm">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <div className="inline-block bg-[#E31E24]/20 text-[#E31E24] px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest mb-4 border border-[#E31E24]/30">
              Inscriptions Ouvertes
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4 leading-tight">
              Prêt pour l'<span className="text-[#E31E24]">été de votre vie</span> ?
            </h2>
            <p className="text-white/70 font-medium text-lg md:max-w-md">
              Les places sont strictement limitées pour garantir notre standard d'excellence à Madrid et Barcelone.
            </p>
          </div>
          
          <button className="bg-[#E31E24] hover:bg-white hover:text-[#001529] text-white px-10 py-5 rounded-xl font-black uppercase tracking-widest transition-all duration-300 hover:scale-105 shadow-[0_10px_30px_rgba(227,30,36,0.3)] hover:shadow-white/20 whitespace-nowrap">
            Postuler maintenant
          </button>
        </div>

        {/* --- 2. COLONNES DE LIENS --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
          
          {/* Marque / Info */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-6">
              SUMMER<span className="text-transparent stroke-text" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.8)' }}>CAMP</span>
            </h3>
            <p className="text-white/50 text-sm font-medium leading-relaxed mb-6">
              L'excellence éducative au service de la jeunesse. Une expérience internationale immersive et sécurisée.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-black uppercase tracking-widest text-[13px] text-white mb-6">Programmes</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/60 hover:text-[#E31E24] text-sm font-medium transition-colors">Junior (9-13 ans)</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#E31E24] text-sm font-medium transition-colors">Teen (14-17 ans)</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#E31E24] text-sm font-medium transition-colors">Young Adults (18-28 ans)</a></li>
            </ul>
          </div>

          {/* Informations */}
          <div>
            <h4 className="font-black uppercase tracking-widest text-[13px] text-white mb-6">Informations</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/60 hover:text-[#E31E24] text-sm font-medium transition-colors">Le Campus</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#E31E24] text-sm font-medium transition-colors">Conditions d'admission</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#E31E24] text-sm font-medium transition-colors">Notre Exigence</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black uppercase tracking-widest text-[13px] text-white mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/60 text-sm font-medium">
                <svg className="w-5 h-5 text-[#E31E24] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                <span>admissions@summercamp.com</span>
              </li>
              <li className="flex items-start gap-3 text-white/60 text-sm font-medium">
                <svg className="w-5 h-5 text-[#E31E24] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>Madrid & Barcelone, Espagne</span>
              </li>
            </ul>
          </div>

        </div>

        {/* --- 3. COPYRIGHT --- */}
        <div className="flex flex-col md:flex-row items-center justify-between text-white/40 text-xs font-bold uppercase tracking-widest">
          <p>© 2026 Summer Camp. Tous droits réservés.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
          </div>
        </div>

      </div>
    </footer>
  );
}