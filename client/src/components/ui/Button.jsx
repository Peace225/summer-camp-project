import React from 'react';

/**
 * Composant Button réutilisable
 * Assure-toi que ce fichier est bien nommé Button.jsx
 */
const Button = ({ children, onClick, className = '', type = 'button' }) => {
  return (
    <button 
      type={type}
      onClick={onClick}
      // Suppression de inline-block pour laisser le flex du parent gérer la position
      // Ajout de transition-transform pour optimiser les performances
      className={`
        bg-[#E31E24] 
        text-white 
        px-8 
        py-4 
        font-bold 
        uppercase 
        tracking-widest 
        transition-all 
        duration-300 
        border-none 
        cursor-pointer 
        active:scale-95
        hover:brightness-110
        ${className}
      `}
    >
      {children}
    </button>
  );
};

// L'export par défaut est CRUCIAL pour que "import Button from '...'" fonctionne
export default Button;