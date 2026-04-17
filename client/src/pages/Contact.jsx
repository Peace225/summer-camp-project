import React, { useState } from 'react';
import Header from '../components/layout/Header';
import FooterValues from '../components/layout/FooterValues';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase'; // Import de la connexion backend

export default function Contact() {
  // 1. États du formulaire
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    sujet: '',
    message: ''
  });

  // 2. États pour l'interface utilisateur (UI)
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // 3. Gestion de la saisie utilisateur
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 4. Soumission à Supabase
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const { error } = await supabase
        .from('contacts')
        .insert([
          {
            nom: formData.nom,
            email: formData.email,
            sujet: formData.sujet,
            message: formData.message
          }
        ]);

      if (error) throw error;

      // Succès : on affiche le message et on vide le formulaire
      setSuccessMsg("Votre message a bien été envoyé ! Notre équipe vous répondra dans les plus brefs délais.");
      setFormData({ nom: '', email: '', sujet: '', message: '' });

    } catch (error) {
      console.error("Erreur d'envoi :", error);
      setErrorMsg("Une erreur est survenue lors de l'envoi de votre message. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* --- BANNIÈRE HEADER --- */}
      <div className="relative pt-40 pb-32 px-6 bg-[#001529] overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#E31E24] rounded-full blur-[120px] opacity-20 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-[120px] opacity-10 translate-x-1/2 translate-y-1/2" />
        
        <div className="relative z-10 max-w-[1240px] mx-auto text-center animate-fadeInUp">
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">
            Contactez-<span className="text-[#E31E24]">nous</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto font-medium">
            Notre équipe d'admission est à votre disposition pour répondre à toutes vos questions et vous accompagner dans votre projet.
          </p>
        </div>
      </div>

      {/* --- CONTENU PRINCIPAL --- */}
      <main className="flex-grow max-w-[1240px] mx-auto w-full px-6 -mt-16 relative z-20 pb-20">
        
        {/* Cartes d'information rapides */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 animate-fadeInUp delay-100">
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 bg-gray-50 rounded-full flex items-center justify-center text-[#E31E24] mb-4 group-hover:bg-[#E31E24] group-hover:text-white transition-colors">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </div>
            <h3 className="font-black text-[#001529] uppercase text-sm mb-2">Téléphone</h3>
            <p className="text-gray-500 font-medium">+33 1 00 00 00 00</p>
            <p className="text-xs text-gray-400 mt-1">Lun-Ven, 9h à 18h</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 bg-gray-50 rounded-full flex items-center justify-center text-[#E31E24] mb-4 group-hover:bg-[#E31E24] group-hover:text-white transition-colors">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </div>
            <h3 className="font-black text-[#001529] uppercase text-sm mb-2">Email</h3>
            <p className="text-gray-500 font-medium">admissions@summercamp.com</p>
            <p className="text-xs text-gray-400 mt-1">Réponse sous 24h</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 bg-gray-50 rounded-full flex items-center justify-center text-[#E31E24] mb-4 group-hover:bg-[#E31E24] group-hover:text-white transition-colors">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <h3 className="font-black text-[#001529] uppercase text-sm mb-2">Campus</h3>
            <p className="text-gray-500 font-medium">Madrid & Barcelone</p>
            <p className="text-xs text-gray-400 mt-1">Espagne</p>
          </div>
        </div>

        {/* Zone de Formulaire direct */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 animate-fadeInUp delay-200">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-black text-[#001529] uppercase tracking-tight">Envoyez-nous un message</h2>
            </div>

            {/* Alertes de Succès ou d'Erreur */}
            {successMsg && (
              <div className="mb-8 p-5 bg-green-50 border border-green-200 text-green-700 rounded-2xl flex items-center gap-3 animate-fadeIn">
                <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
                <p className="text-sm font-medium">{successMsg}</p>
              </div>
            )}

            {errorMsg && (
              <div className="mb-8 p-5 bg-red-50 border border-red-200 text-red-600 rounded-2xl flex items-center gap-3 animate-fadeIn">
                <AlertCircle className="w-6 h-6 flex-shrink-0" />
                <p className="text-sm font-medium">{errorMsg}</p>
              </div>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 group">
                  <label className="text-[11px] font-black text-gray-500 group-focus-within:text-[#E31E24] uppercase tracking-widest transition-colors">Nom complet</label>
                  <input 
                    type="text" 
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-4 focus:ring-[#E31E24]/10 focus:border-[#E31E24] outline-none transition-all shadow-sm" 
                    required 
                  />
                </div>
                <div className="space-y-2 group">
                  <label className="text-[11px] font-black text-gray-500 group-focus-within:text-[#E31E24] uppercase tracking-widest transition-colors">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-4 focus:ring-[#E31E24]/10 focus:border-[#E31E24] outline-none transition-all shadow-sm" 
                    required 
                  />
                </div>
              </div>

              <div className="space-y-2 group">
                <label className="text-[11px] font-black text-gray-500 group-focus-within:text-[#E31E24] uppercase tracking-widest transition-colors">Sujet</label>
                <input 
                  type="text" 
                  name="sujet"
                  value={formData.sujet}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-4 focus:ring-[#E31E24]/10 focus:border-[#E31E24] outline-none transition-all shadow-sm" 
                  required 
                />
              </div>

              <div className="space-y-2 group">
                <label className="text-[11px] font-black text-gray-500 group-focus-within:text-[#E31E24] uppercase tracking-widest transition-colors">Message</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  rows="5" 
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-4 focus:ring-[#E31E24]/10 focus:border-[#E31E24] outline-none transition-all resize-none shadow-sm" 
                  required
                ></textarea>
              </div>

              <div className="pt-4 text-center">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 bg-[#001529] hover:bg-[#E31E24] text-white px-10 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-colors duration-300 shadow-lg disabled:opacity-70 disabled:cursor-not-allowed min-w-[250px]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    "Envoyer le message"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

      </main>

      <FooterValues />
    </div>
  );
}