import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Configurateur from './components/Configurateur.jsx';
import HorairesMap from './components/HorairesMap.jsx';
import Avis from './components/Avis.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Panier from './components/Panier.jsx';
import { usePanier } from './hooks/usePanier.js';

export default function App() {
  const panierData = usePanier();

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Configurateur usePanierData={panierData} />
        <HorairesMap />
        <Avis />
        <FAQ />
        <Contact />
      </main>

      <Footer />

      {/* Panier flottant — visible sur toutes les sections */}
      <Panier usePanierData={panierData} />
    </>
  );
}
