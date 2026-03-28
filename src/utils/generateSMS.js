import { NUMERO_JANOT, PRIX_PIZZA } from '../data/menuData.js';

export function buildSMSText(pizzas, boissons) {
  let lignes = ['Bonjour Janot Pizza ! Voici ma commande :'];

  pizzas.forEach((pizza, idx) => {
    const prixSup = pizza.supplements.reduce((s, x) => s + (x.prix || 0), 0);
    const prixTotal = PRIX_PIZZA + prixSup;

    lignes.push('');
    lignes.push(`🍕 Pizza ${idx + 1} (${prixTotal}€) :`);
    lignes.push(`- Base : ${pizza.base}`);
    if (pizza.viandes.length)      lignes.push(`- Viandes : ${pizza.viandes.join(', ')}`);
    if (pizza.legumes.length)      lignes.push(`- Légumes : ${pizza.legumes.join(', ')}`);
    if (pizza.supplements.length)  lignes.push(`- Suppléments : ${pizza.supplements.map(s => s.label).join(', ')}`);
  });

  const boissonsSelectionnees = boissons.filter(b => b.qte > 0);
  if (boissonsSelectionnees.length) {
    lignes.push('');
    lignes.push('🥤 Boissons :');
    boissonsSelectionnees.forEach(b => lignes.push(`- ${b.label} x${b.qte}`));
  }

  const totalBoissons = boissons.reduce((s, b) => s + b.qte * b.prix, 0);
  const totalPizzas   = pizzas.reduce((s, p) => s + PRIX_PIZZA + p.supplements.reduce((ss, x) => ss + x.prix, 0), 0);
  const total = totalPizzas + totalBoissons;

  lignes.push('');
  lignes.push(`💰 TOTAL : ${total}€`);
  lignes.push('Merci.');

  return lignes.join('\n');
}

export function ouvrirSMS(pizzas, boissons) {
  const corps   = buildSMSText(pizzas, boissons);
  const encoded = encodeURIComponent(corps);
  const isMobile = /Android|iPhone|iPad/i.test(navigator.userAgent);
  const sep = isMobile ? '&' : '?';
  window.location.href = `sms:${NUMERO_JANOT}${sep}body=${encoded}`;
}