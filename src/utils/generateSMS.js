import { NUMERO_JANOT, PRIX_PIZZA } from '../data/menuData.js';

/**
 * Génère le contenu du SMS de commande.
 * @param {Array} pizzas   - tableau de pizzas configurées
 * @param {Array} boissons - tableau de boissons { label, qte, prix }
 * @returns {string} - corps du SMS
 */
export function buildSMSText(pizzas, boissons) {
  let lignes = ['Bonjour Janot Pizza ! Voici ma commande :'];

  pizzas.forEach((pizza, idx) => {
    lignes.push('');
    lignes.push(`🍕 Pizza ${idx + 1} (${PRIX_PIZZA}€) :`);
    lignes.push(`- Base : ${pizza.base}`);
    if (pizza.viandes.length)      lignes.push(`- Viandes : ${pizza.viandes.join(', ')}`);
    if (pizza.legumes.length)      lignes.push(`- Légumes : ${pizza.legumes.join(', ')}`);
    if (pizza.supplements.length)  lignes.push(`- Suppléments : ${pizza.supplements.join(', ')}`);
  });

  const boissonsSelectionnees = boissons.filter((b) => b.qte > 0);
  if (boissonsSelectionnees.length) {
    lignes.push('');
    lignes.push('🥤 Boissons :');
    boissonsSelectionnees.forEach((b) => {
      lignes.push(`- ${b.label} x${b.qte}`);
    });
  }

  const totalPizzas = pizzas.length * PRIX_PIZZA;
  const totalBoissons = boissons.reduce((sum, b) => sum + b.qte * b.prix, 0);
  const total = totalPizzas + totalBoissons;

  lignes.push('');
  lignes.push(`💰 TOTAL : ${total}€`);
  lignes.push('Merci.');

  return lignes.join('\n');
}

/**
 * Ouvre l'application SMS native avec le message prérempli.
 */
export function ouvrirSMS(pizzas, boissons) {
  const corps = buildSMSText(pizzas, boissons);
  const encoded = encodeURIComponent(corps);
  // Compatible iOS et Android
  const isMobile = /Android|iPhone|iPad/i.test(navigator.userAgent);
  const sep = isMobile ? '&' : '?';
  window.location.href = `sms:${NUMERO_JANOT}${sep}body=${encoded}`;
}
