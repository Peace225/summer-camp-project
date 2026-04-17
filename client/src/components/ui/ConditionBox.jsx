export default function ConditionBox({ icon, title, children, customStyle = '' }) {
  return (
    <div className={`bg-white p-6 rounded-xl border-t-4 border-dark-blue shadow-sm ${customStyle}`}>
      <h3 className="text-primary-orange text-lg font-bold mb-4 flex items-center gap-2">
        {icon && <span>{icon}</span>}
        {title}
      </h3>
      <div className="text-gray-700">
        {children}
      </div>
    </div>
  );
}