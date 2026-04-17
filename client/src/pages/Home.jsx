import Header from '../components/layout/Header';
import HeroBanner from '../components/layout/HeroBanner';
import Explorer from '../components/layout/Explorer';
import FooterValues from '../components/layout/FooterValues';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Conteneur principal qui autorise le chevauchement */}
      <main className="relative flex flex-col">
        <HeroBanner />
        
        {/* Le composant Explorer vient se poser par-dessus le bas du HeroBanner */}
        <Explorer />
      </main>

      <FooterValues />
    </div>
  );
}