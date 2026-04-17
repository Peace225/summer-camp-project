import React from 'react';
import { Users, MessageSquare, X } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, isOpen, setIsOpen }) {
  return (
    <>
      {/* OVERLAY : Fond noir transparent quand le menu est ouvert sur mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[140] lg:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`
        fixed left-0 top-0 h-screen bg-[#001529] p-6 flex flex-col z-[150] transition-transform duration-300 ease-in-out
        w-64 
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0
      `}>
        
        {/* Bouton Fermer (uniquement visible sur mobile) */}
        <button 
          onClick={() => setIsOpen(false)}
          className="lg:hidden absolute top-5 right-5 text-gray-400 hover:text-white"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="mb-10">
          <h2 className="text-white text-2xl font-black uppercase tracking-tighter">
            Summer<span className="text-[#E31E24]">Admin</span>
          </h2>
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">
            Dashboard
          </p>
        </div>

        <nav className="flex flex-col gap-2">
          <button 
            onClick={() => { setActiveTab('candidatures'); setIsOpen(false); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'candidatures' 
                ? 'bg-[#E31E24] text-white shadow-lg shadow-red-500/20' 
                : 'text-gray-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Users className="w-5 h-5" />
            Admissions
          </button>
          
          <button 
            onClick={() => { setActiveTab('contacts'); setIsOpen(false); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'contacts' 
                ? 'bg-[#E31E24] text-white shadow-lg shadow-red-500/20' 
                : 'text-gray-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            Messages Contact
          </button>
        </nav>

        {/* Info bas de page */}
        <div className="mt-auto pt-6 border-t border-white/10">
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest text-center">
            Summer Camp © 2026
          </p>
        </div>
      </aside>
    </>
  );
}