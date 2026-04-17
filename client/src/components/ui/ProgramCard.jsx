export default function ProgramCard({ title, colorCode, features }) {
  return (
    <div className="group relative bg-white rounded-3xl p-1 shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.1)] transition-all duration-500 overflow-hidden border border-gray-100">
      {/* Accent de couleur subtil en haut */}
      <div 
        className="h-2 w-full absolute top-0 left-0 transition-all duration-500 group-hover:h-3" 
        style={{ backgroundColor: colorCode }}
      />
      
      <div className="p-8 pt-10">
        {/* Badge d'âge ou icône */}
        <div 
          className="inline-block px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 transition-all"
          style={{ backgroundColor: `${colorCode}20`, color: colorCode }}
        >
          Programme 2026
        </div>

        <h3 className="text-2xl font-black text-dark-blue mb-6 group-hover:translate-x-1 transition-transform">
          {title}
        </h3>

        <ul className="space-y-4">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3 group/item">
              <div 
                className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] text-white transition-transform group-hover/item:scale-110"
                style={{ backgroundColor: colorCode }}
              >
                ✓
              </div>
              <span className="text-gray-600 font-medium text-sm leading-relaxed">
                {feature}
              </span>
            </li>
          ))}
        </ul>

        {/* Bouton de détails interne discret */}
        <div className="mt-8 pt-6 border-t border-gray-50 flex justify-between items-center">
          <span className="text-xs font-bold text-dark-blue uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
            Voir le planning
          </span>
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all duration-300 group-hover:rotate-45"
            style={{ backgroundColor: colorCode }}
          >
            →
          </div>
        </div>
      </div>
    </div>
  );
}