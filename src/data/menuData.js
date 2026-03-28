// ─── DONNÉES DU MENU ──────────────────────────────────────────
export const PRIX_PIZZA = 6;
export const PRIX_SUPPLEMENT = 1;

export const BASES = [
  { id: 'tomate',   label: 'Sauce Tomate',   emoji: '🍅' },
  { id: 'creme',    label: 'Crème Fraîche',  emoji: '🥛' },
  { id: 'barbecue', label: 'Sauce Barbecue & Miel', emoji: '🔥' },
];

export const VIANDES = [
  { id: 'poulet_tikka',    label: 'Poulet Tikka',       emoji: '🍗' },
  { id: 'merguez',         label: 'Merguez',            emoji: '🌶️' },
  { id: 'viande_hachee',   label: 'Viande Hachée',      emoji: '🥩' },
  { id: 'tranches_poulet', label: 'Tranches de Poulet', emoji: '🍗' },
  { id: 'jambon_dinde',    label: 'Jambon de Dinde',    emoji: '🦃' },
  { id: 'lardons',         label: 'Lardons',            emoji: '🥓' },
  { id: 'pepperoni',       label: 'Pepperoni',          emoji: '🍕' },
  { id: 'thon',            label: 'Thon',               emoji: '🐟' },
  { id: 'oeuf',            label: 'Œuf',                emoji: '🥚' },
];

export const LEGUMES = [
  { id: 'oignons',         label: 'Oignons',          emoji: '🧅' },
  { id: 'poivrons',        label: 'Poivrons',         emoji: '🫑' },
  { id: 'pommes_de_terre', label: 'Pommes de terre',  emoji: '🥔' },
  { id: 'olives',          label: 'Olives',           emoji: '🫒' },
  { id: 'champignons',     label: 'Champignons',      emoji: '🍄' },
];

export const SUPPLEMENTS = [
  { id: 'sup_poulet_tikka',    label: 'Poulet Tikka',       emoji: '🍗', prix: 1 },
  { id: 'sup_merguez',         label: 'Merguez',            emoji: '🌶️', prix: 1 },
  { id: 'sup_viande_hachee',   label: 'Viande Hachée',      emoji: '🥩', prix: 1 },
  { id: 'sup_tranches_poulet', label: 'Tranches de Poulet', emoji: '🍗', prix: 1 },
  { id: 'sup_jambon_dinde',    label: 'Jambon de Dinde',    emoji: '🦃', prix: 1 },
  { id: 'sup_lardons',         label: 'Lardons',            emoji: '🥓', prix: 1 },
  { id: 'sup_pepperoni',       label: 'Pepperoni',          emoji: '🍕', prix: 1 },
  { id: 'sup_thon',            label: 'Thon',               emoji: '🐟', prix: 1 },
  { id: 'sup_oeuf',            label: 'Œuf',                emoji: '🥚', prix: 0.5 },
  { id: 'sup_oignons',         label: 'Oignons',            emoji: '🧅', prix: 0.5 },
  { id: 'sup_poivrons',        label: 'Poivrons',           emoji: '🫑', prix: 0.5 },
  { id: 'sup_pommes_de_terre', label: 'Pommes de terre',    emoji: '🥔', prix: 0.5 },
  { id: 'sup_olives',          label: 'Olives',             emoji: '🫒', prix: 0.5 },
  { id: 'sup_champignons',     label: 'Champignons',        emoji: '🍄', prix: 0.5 },
  { id: 'sup_gorgonzola',      label: 'Gorgonzola',         emoji: '🧀', prix: 1 },
  { id: 'sup_chevre',          label: 'Chèvre',             emoji: '🧀', prix: 1 },
  { id: 'sup_boursin',         label: 'Boursin',            emoji: '🧀', prix: 1 },
  { id: 'sup_raclette',        label: 'Raclette',           emoji: '🧀', prix: 1 },
];

export const BOISSONS = [
  { id: 'coca',   label: 'Coca-Cola',            emoji: '🥤', prix: 1 },
  { id: 'fanta',  label: 'Fanta',                emoji: '🧃', prix: 1 },
  { id: 'oasis',  label: 'Oasis',                emoji: '🍊', prix: 1 },
  { id: 'lipton', label: 'Lipton Ice Tea',        emoji: '🍵', prix: 1 },
];

export const NUMERO_JANOT = '0621000406';

export const FAQ_DATA = [
  { question: 'Où se trouve Janot Pizza ?',             reponse: 'Janot Pizza est un pizza truck situé au 12 Rue Edgar Degas, 93600 Aulnay-sous-Bois, au cœur de la cité des 3000.' },
  { question: 'Quels sont les horaires ?',              reponse: 'Nous sommes ouverts tous les jours de 18h00 à 3h00 du matin. Pratique pour les petites faims tardives !' },
  { question: 'Les pizzas sont-elles halal ?',          reponse: 'Oui, toutes nos pizzas et ingrédients sont 100% halal. Nous y tenons particulièrement.' },
  { question: 'Comment fonctionne le configurateur ?',  reponse: 'Choisissez votre base, vos garnitures et vos suppléments. Le site calcule le prix en temps réel et génère un SMS prêt à envoyer au camion. Facile !' },
  { question: 'Comment payer ?',                        reponse: 'Le paiement se fait uniquement sur place, en espèces, à la livraison au camion. Aucun paiement en ligne n\'est requis.' },
  { question: 'Peut-on ajouter des boissons ?',         reponse: 'Oui ! Après avoir composé vos pizzas, vous pouvez ajouter des boissons (Coca-Cola, Fanta, Oasis, Lipton) à votre commande.' },
  { question: 'Comment envoyer ma commande par SMS ?',  reponse: 'Une fois votre panier finalisé, cliquez sur "Envoyer ma commande". Votre application SMS s\'ouvrira avec le message prérempli. Il ne vous reste qu\'à appuyer sur Envoyer !' },
  { question: 'Peut-on contacter Janot Pizza pour un événement ?', reponse: 'Bien sûr ! Nous proposons des prestations pour mariages, anniversaires, soirées et événements d\'entreprise. Contactez-nous via le formulaire ci-dessous ou par e-mail.' },
];