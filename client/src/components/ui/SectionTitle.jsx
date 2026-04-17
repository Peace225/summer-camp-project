export default function SectionTitle({ text, highlight }) {
  return (
    <div className="flex items-center justify-center text-center my-12 text-3xl font-extrabold text-dark-blue">
      <div className="flex-1 border-b-2 border-[#d1cbc1] mx-5 max-w-[150px]"></div>
      <h2>
        {text} <span className="text-primary-orange ml-2">{highlight}</span>
      </h2>
      <div className="flex-1 border-b-2 border-[#d1cbc1] mx-5 max-w-[150px]"></div>
    </div>
  );
}