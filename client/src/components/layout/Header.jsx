import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const socialLinks = [
    { name: 'Facebook', href: "#", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
    { 
      name: 'Instagram', href: "#", path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",
      extra: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></>
    },
    { name: 'Twitter', href: "#", path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" },
    { 
      name: 'LinkedIn', href: "#", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
      extra: <><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></>
    }
  ];

  return (
    <header className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
      isScrolled || isMenuOpen ? 'bg-[#001529]/95 backdrop-blur-xl shadow-2xl' : 'bg-transparent'
    }`}>
      <div className="h-[4px] w-full bg-[#E31E24]" />

      <div className="max-w-[1500px] mx-auto flex items-center h-20 px-4 sm:px-6 md:px-10">
        
        {/* LOGO */}
        <Link to="/" className="relative self-start shrink-0 group">
          <div className="bg-[#E31E24] px-4 sm:px-8 pt-4 pb-6 rounded-b-[25px] sm:rounded-b-[35px] flex items-center gap-2 sm:gap-3 shadow-lg transition-transform duration-300 group-hover:translate-y-1">
            <svg width="22" height="22" className="sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
            <div className="flex flex-col text-white">
              <span className="font-black text-lg sm:text-xl leading-tight tracking-tighter uppercase">Summer</span>
              <span className="text-[8px] sm:text-[10px] font-bold opacity-90 -mt-1 tracking-[0.1em] uppercase whitespace-nowrap">Camp 2026</span>
            </div>
          </div>
        </Link>

        <nav className="flex-grow flex items-center justify-end gap-2 sm:gap-4 md:gap-8">
          
          {/* LIENS DESKTOP */}
          <div className="hidden lg:flex items-center gap-6">
            
            {/* --- ICÔNE LOGIN ADMIN (Modifié pour pointer vers /admin/login) --- */}
            <Link 
              to="/admin/login" 
              title="Connexion Administration"
              className="text-white/70 hover:text-[#E31E24] transition-all duration-300 hover:-translate-y-1 p-2"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </Link>

            {/* CONTACT */}
            <Link 
              to="/contact" 
              className="text-white text-[12px] font-black uppercase tracking-widest px-6 py-2.5 rounded-md transition-all duration-300 hover:bg-white/90 hover:text-[#E31E24] hover:shadow-inner"
            >
              Contact
            </Link>

            {/* POSTULER */}
            <Link 
              to="/postuler" 
              className="py-2.5 px-8 rounded-md flex items-center gap-3 text-[12px] font-black text-white bg-[#E31E24] transition-all duration-300 shadow-lg shadow-red-900/20 group hover:scale-105 hover:brightness-110 hover:shadow-red-600/40"
            >
              Postuler
              <div className="bg-white/20 rounded-full p-1.5 flex items-center justify-center transition-transform group-hover:translate-x-1">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="-rotate-45"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
              </div>
            </Link>
          </div>

          {/* RÉSEAUX SOCIAUX */}
          <div className="hidden xl:flex items-center gap-4 pl-6 border-l border-white/20">
            {socialLinks.map((social, index) => (
              <a 
                key={index} 
                href={social.href} 
                className="text-white/60 hover:text-[#E31E24] transition-all duration-300 hover:-translate-y-1"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  {social.extra} <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>

          {/* MOBILE ACTIONS */}
          <div className="lg:hidden flex items-center gap-3">
             <Link 
               to="/postuler"
               className="py-2 px-4 rounded-md text-[10px] font-black text-white bg-[#E31E24] hover:brightness-110 active:scale-95 transition-all"
             >
                Postuler
             </Link>
             
             <button 
               onClick={() => setIsMenuOpen(!isMenuOpen)}
               className="text-white p-2 hover:text-[#E31E24] transition-colors"
             >
               {isMenuOpen ? (
                 <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
               ) : (
                 <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
               )}
             </button>
          </div>
        </nav>
      </div>

      {/* MOBILE MENU */}
      <div className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out bg-[#001529] ${isMenuOpen ? 'max-h-screen opacity-100 border-t border-white/10' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col p-8 gap-8 items-center text-center">
          <Link 
            to="/contact" 
            onClick={() => setIsMenuOpen(false)} 
            className="text-white text-xl font-black uppercase tracking-widest hover:text-[#E31E24] transition-colors"
          >
            Contact
          </Link>
          
          <div className="flex gap-8 items-center">
            {socialLinks.map((social, index) => (
              <a key={index} href={social.href} className="text-white/60 hover:text-[#E31E24] hover:scale-110 transition-all">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {social.extra} <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>

          {/* --- LIEN LOGIN ADMIN MOBILE (Modifié pour pointer vers /admin/login) --- */}
          <div className="mt-4 pt-6 border-t border-white/10 w-full flex justify-center">
            <Link 
              to="/admin/login" 
              onClick={() => setIsMenuOpen(false)} 
              className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-widest hover:text-[#E31E24] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
              Espace Admin
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}