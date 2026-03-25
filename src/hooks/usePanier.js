import { useState } from 'react';
import { BOISSONS, PRIX_PIZZA } from '../data/menuData.js';

const pizzaVide = () => ({
  id: Date.now() + Math.random(),
  base: '',
  viandes: [],
  legumes: [],
  supplements: [],
});

const boissonsInitiales = () =>
  BOISSONS.map((b) => ({ ...b, qte: 0 }));

export function usePanier() {
  const [pizzas, setPizzas] = useState([pizzaVide()]);
  const [boissons, setBoissons] = useState(boissonsInitiales());

  // ── Pizzas ──────────────────────────────────────────────────
  const ajouterPizza = () => {
    setPizzas((prev) => [...prev, pizzaVide()]);
  };

  const supprimerPizza = (id) => {
    setPizzas((prev) => prev.filter((p) => p.id !== id));
  };

  const modifierPizza = (id, champ, valeur) => {
    setPizzas((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [champ]: valeur } : p))
    );
  };

  const toggleChoix = (id, champ, item, max) => {
    setPizzas((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const liste = p[champ];
        if (liste.includes(item)) {
          return { ...p, [champ]: liste.filter((x) => x !== item) };
        }
        if (max && liste.length >= max) return p; // limite atteinte
        return { ...p, [champ]: [...liste, item] };
      })
    );
  };

  // ── Boissons ─────────────────────────────────────────────────
  const changerQuantiteBoisson = (id, delta) => {
    setBoissons((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, qte: Math.max(0, b.qte + delta) } : b
      )
    );
  };

  // ── Totaux ───────────────────────────────────────────────────
  const totalPizzas  = pizzas.length * PRIX_PIZZA;
  const totalBoissons = boissons.reduce((s, b) => s + b.qte * b.prix, 0);
  const total         = totalPizzas + totalBoissons;

  // ── Validation ───────────────────────────────────────────────
  const panierValide = pizzas.length > 0 && pizzas.every((p) => p.base !== '');

  return {
    pizzas,
    boissons,
    ajouterPizza,
    supprimerPizza,
    modifierPizza,
    toggleChoix,
    changerQuantiteBoisson,
    total,
    totalPizzas,
    totalBoissons,
    panierValide,
  };
}
