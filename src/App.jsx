import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Configurateur from './components/Configurateur.jsx';
import HorairesMap from './components/HorairesMap.jsx';
import Avis from './components/Avis.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Panier from './components/Panier.jsx';
import MentionsLegales from './pages/MentionsLegales.jsx';
import Confidentialite from './pages/Confidentialite.jsx';
import Cookies from './pages/Cookies.jsx';
import { usePanier } from './hooks/usePanier.js';

export default function App() {
  const panierData = usePanier();
  const [panierOuvert, setPanierOuvert] = useState(false);

  const nbPizzas   = panierData.pizzas.length;
  const nbBoissons = panierData.boissons.reduce((s, b) => s + b.qte, 0);
  const nbArticles = nbPizzas + nbBoissons;

  // Routing simple basé sur le pathname
  const path = window.location.pathname;
  if (path === '/mentions-legales') return <MentionsLegales />;
  if (path === '/confidentialite') return <Confidentialite />;
  if (path === '/cookies') return <Cookies />;

  return (
    <>
      <Navbar
        onOuvrirPanier={() => setPanierOuvert(true)}
        nbArticles={nbArticles}
        total={panierData.total}
      />

      <main>
        <Hero />
        <Configurateur usePanierData={panierData} />
        <HorairesMap />
        <Avis />
        <FAQ />
        <Contact />
      </main>

      <Footer />

      <Panier
        usePanierData={panierData}
        ouvert={panierOuvert}
        onFermer={() => setPanierOuvert(false)}
      />
    </>
  );
}