import React, { useState } from 'react';
import Header from '../components/layout/Header';
import { ShieldCheck, CheckCircle2, Clock, X, MessageCircle } from 'lucide-react';

export default function Postuler() {
  // 1. État pour contrôler l'affichage du popup de succès
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  // 2. Fonction de soumission (simulée)
  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici, plus tard, tu ajouteras la logique d'envoi à ton API (Firebase, EmailJS, etc.)
    
    // On affiche le popup de félicitations
    setShowSuccessPopup(true);
    
    // Optionnel : On empêche le scroll de la page quand le popup est ouvert
    document.body.style.overflow = 'hidden';
  };

  // 3. Fonction pour fermer le popup (et remettre le scroll)
  const closePopup = () => {
    setShowSuccessPopup(false);
    document.body.style.overflow = 'unset';
  };

  // 4. Lien de ton groupe WhatsApp (À REMPLACER par ton vrai lien)
  const whatsappLink = "https://chat.whatsapp.com/TON_LIEN_D_INVITATION";

  return (
    <div className="min-h-screen bg-[#fdfbf7]">
      <Header />

      <main className="min-h-screen flex flex-col lg:flex-row">
        
        {/* --- PARTIE GAUCHE : L'EXPÉRIENCE --- */}
        <div className="w-full lg:w-5/12 relative min-h-[50vh] lg:min-h-screen flex flex-col justify-end p-10 lg:p-16 overflow-hidden">
          <img 
            src="/images/hero-1.jpg" 
            alt="Campus Summer Camp" 
            className="absolute inset-0 w-full h-full object-cover scale-105 animate-[zoomOut_20s_ease-out_forwards]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001529] via-[#001529]/80 to-[#001529]/20" />
          
          <div className="relative z-10 animate-fadeInUp">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#E31E24] animate-pulse"></span>
              Admissions Ouvertes - Places Limitées
            </div>
            
            <h1 className="text-white text-5xl lg:text-6xl font-black uppercase tracking-tighter mb-6 leading-[1.1]">
              Sécurisez <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E31E24] to-[#ff6b6b]">
                votre place.
              </span>
            </h1>
            
            <p className="text-white/80 font-medium text-lg max-w-md mb-10 leading-relaxed">
              Rejoignez l'élite internationale à Madrid ou Barcelone. L'aventure de votre vie commence par cette simple étape.
            </p>

            <div className="space-y-4 border-t border-white/10 pt-8">
              <div className="flex items-center gap-3 text-white/90">
                <ShieldCheck className="w-5 h-5 text-[#E31E24]" />
                <span className="text-sm font-semibold">Paiement sécurisé ultérieur</span>
              </div>
              <div className="flex items-center gap-3 text-white/90">
                <Clock className="w-5 h-5 text-[#E31E24]" />
                <span className="text-sm font-semibold">Validation d'inscription via WhatsApp</span>
              </div>
            </div>
          </div>
        </div>

        {/* --- PARTIE DROITE : LE FORMULAIRE --- */}
        <div className="w-full lg:w-7/12 bg-[#fdfbf7] px-6 py-16 lg:p-24 flex items-center justify-center relative">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-30 pointer-events-none"></div>

          <div className="w-full max-w-xl relative z-10">
            <div className="mb-12">
              <h2 className="text-[#001529] text-4xl font-black uppercase tracking-tight mb-3">
                Demande d'admission
              </h2>
              <p className="text-gray-500 font-medium text-base">
                Veuillez remplir vos informations. Nos directeurs de programme examineront votre profil avant de finaliser l'inscription.
              </p>
            </div>

            {/* Ajout du onSubmit */}
            <form className="space-y-6" onSubmit={handleSubmit}>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 group">
                  <label className="text-[10px] font-black text-gray-500 group-focus-within:text-[#E31E24] uppercase tracking-widest transition-colors">Prénom de l'étudiant</label>
                  <input type="text" placeholder="Ex: Jean" className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 text-sm font-medium text-[#001529] focus:ring-4 focus:ring-[#E31E24]/10 focus:border-[#E31E24] outline-none transition-all shadow-sm" required />
                </div>
                <div className="space-y-2 group">
                  <label className="text-[10px] font-black text-gray-500 group-focus-within:text-[#E31E24] uppercase tracking-widest transition-colors">Nom de famille</label>
                  <input type="text" placeholder="Ex: Dupont" className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 text-sm font-medium text-[#001529] focus:ring-4 focus:ring-[#E31E24]/10 focus:border-[#E31E24] outline-none transition-all shadow-sm" required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 group">
                  <label className="text-[10px] font-black text-gray-500 group-focus-within:text-[#E31E24] uppercase tracking-widest transition-colors">Email de contact</label>
                  <input type="email" placeholder="jean@exemple.com" className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 text-sm font-medium text-[#001529] focus:ring-4 focus:ring-[#E31E24]/10 focus:border-[#E31E24] outline-none transition-all shadow-sm" required />
                </div>
                <div className="space-y-2 group">
                  <label className="text-[10px] font-black text-gray-500 group-focus-within:text-[#E31E24] uppercase tracking-widest transition-colors">Téléphone</label>
                  <input type="tel" placeholder="+33 6 00 00 00 00" className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 text-sm font-medium text-[#001529] focus:ring-4 focus:ring-[#E31E24]/10 focus:border-[#E31E24] outline-none transition-all shadow-sm" required />
                </div>
              </div>

              <div className="space-y-2 group">
                <label className="text-[10px] font-black text-gray-500 group-focus-within:text-[#E31E24] uppercase tracking-widest transition-colors">Choix du Cursus</label>
                <div className="relative">
                  <select className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 text-sm font-medium text-[#001529] focus:ring-4 focus:ring-[#E31E24]/10 focus:border-[#E31E24] outline-none transition-all appearance-none cursor-pointer shadow-sm" required>
                    <option value="" disabled selected>Sélectionnez le programme idéal...</option>
                    <option value="junior">Junior Elite (9-13 ans)</option>
                    <option value="teen">Teen Leaders (14-17 ans)</option>
                    <option value="young">Young Adults Pro (18-28 ans)</option>
                  </select>
                  <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-gray-400">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                  </div>
                </div>
              </div>

              <div className="space-y-2 group">
                <label className="text-[10px] font-black text-gray-500 group-focus-within:text-[#E31E24] uppercase tracking-widest transition-colors">Un mot sur vos attentes ? (Optionnel)</label>
                <textarea rows="3" placeholder="Pourquoi souhaitez-vous nous rejoindre ?" className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 text-sm font-medium text-[#001529] focus:ring-4 focus:ring-[#E31E24]/10 focus:border-[#E31E24] outline-none transition-all resize-none shadow-sm"></textarea>
              </div>

              <div className="pt-4">
                <button type="submit" className="group relative w-full bg-[#E31E24] text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300 shadow-[0_15px_30px_-10px_rgba(227,30,36,0.4)] hover:shadow-[0_20px_40px_-10px_rgba(227,30,36,0.6)] hover:-translate-y-1 overflow-hidden">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Soumettre ma candidature
                    <CheckCircle2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </span>
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shine_1.5s_ease-in-out]" />
                </button>
              </div>

              <p className="text-center text-[10px] font-semibold text-gray-400 mt-6 uppercase tracking-widest">
                Aucun paiement requis à cette étape.
              </p>
            </form>
          </div>
        </div>
      </main>

      {/* --- POPUP DE SUCCÈS (Félicitations & Redirection WhatsApp) --- */}
      {showSuccessPopup && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 animate-fadeIn">
          {/* Overlay sombre */}
          <div 
            className="absolute inset-0 bg-[#001529]/90 backdrop-blur-sm"
            onClick={closePopup}
          />
          
          {/* Contenu de la modale */}
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 md:p-10 text-center animate-slideUpFade">
            
            {/* Bouton fermeture */}
            <button 
              onClick={closePopup}
              className="absolute top-4 right-4 text-gray-400 hover:text-[#001529] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Icône de succès animée */}
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-500 animate-bounce" />
            </div>

            <h3 className="text-3xl font-black text-[#001529] tracking-tight mb-2">
              Félicitations !
            </h3>
            
            <p className="text-gray-600 font-medium mb-8">
              Votre demande d'admission a bien été enregistrée. Pour valider votre dossier et recevoir toutes les informations exclusives de la Summer School, rejoignez notre groupe privé.
            </p>

            {/* Bouton WhatsApp */}
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white py-4 rounded-xl font-bold text-sm uppercase tracking-wide hover:bg-[#20bd5a] transition-all duration-300 shadow-lg shadow-green-500/30 hover:-translate-y-1"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              Rejoindre le groupe WhatsApp
            </a>

            <p className="text-gray-400 text-xs mt-6 font-medium">
              Notre équipe est disponible sur ce groupe pour répondre à toutes vos questions concernant le paiement et l'organisation.
            </p>

          </div>
        </div>
      )}
      
    </div>
  );
}