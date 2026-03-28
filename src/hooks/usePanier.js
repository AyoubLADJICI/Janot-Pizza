import { useState } from 'react';
import { BOISSONS, PRIX_PIZZA, SUPPLEMENTS } from '../data/menuData.js';

const pizzaVide = () => ({
  id: Date.now() + Math.random(),
  base: '',
  viandes: [],
  legumes: [],
  supplements: [], // stocke les { label, prix }
});

const boissonsInitiales = () =>
  BOISSONS.map((b) => ({ ...b, qte: 0 }));

export function usePanier() {
  const [pizzas, setPizzas] = useState([]);
  const [boissons, setBoissons] = useState(boissonsInitiales());

  const ajouterPizza = () => setPizzas((prev) => [...prev, pizzaVide()]);

  const supprimerPizza = (id) =>
    setPizzas((prev) => prev.filter((p) => p.id !== id));

  const modifierPizza = (id, champ, valeur) =>
    setPizzas((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [champ]: valeur } : p))
    );

  const toggleChoix = (id, champ, item, max) => {
    setPizzas((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const liste = p[champ];
        // Pour les suppléments on stocke l'objet { label, prix }
        if (champ === 'supplements') {
          const existe = liste.find((x) => x.label === item.label);
          if (existe) return { ...p, [champ]: liste.filter((x) => x.label !== item.label) };
          return { ...p, [champ]: [...liste, { label: item.label, prix: item.prix }] };
        }
        // Pour viandes/légumes on stocke juste le label (string)
        if (liste.includes(item)) {
          return { ...p, [champ]: liste.filter((x) => x !== item) };
        }
        if (max && liste.length >= max) return p;
        return { ...p, [champ]: [...liste, item] };
      })
    );
  };

  const changerQuantiteBoisson = (id, delta) =>
    setBoissons((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, qte: Math.max(0, b.qte + delta) } : b
      )
    );

  // ── Totaux ───────────────────────────────────────────────────
  const totalPizzas = pizzas.reduce((sum, p) => {
    const supTotal = p.supplements.reduce((s, sup) => s + (sup.prix || 0), 0);
    return sum + PRIX_PIZZA + supTotal;
  }, 0);
  const totalBoissons = boissons.reduce((s, b) => s + b.qte * b.prix, 0);
  const total = totalPizzas + totalBoissons;

  const panierValide = pizzas.length > 0 && pizzas.every((p) => p.base !== '');
  const panierVide = pizzas.length === 0;

  return {
    pizzas, boissons,
    ajouterPizza, supprimerPizza, modifierPizza, toggleChoix,
    changerQuantiteBoisson,
    total, totalPizzas, totalBoissons, panierValide, panierVide,
  };
}