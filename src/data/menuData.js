// ─── DONNÉES DU MENU ──────────────────────────────────────────
export const PRIX_PIZZA = 7; // € par pizza

export const BASES = [
  { id: 'tomate',    label: 'Sauce Tomate' },
  { id: 'creme',     label: 'Crème Fraîche' },
  { id: 'barbecue',  label: 'Sauce Barbecue' },
  { id: 'miel',      label: 'Miel' },
];

export const VIANDES = [
  { id: 'poulet_tikka',    label: 'Poulet Tikka' },
  { id: 'merguez',         label: 'Merguez' },
  { id: 'viande_hachee',   label: 'Viande Hachée' },
  { id: 'tranches_poulet', label: 'Tranches de Poulet' },
  { id: 'jambon_dinde',    label: 'Jambon de Dinde' },
  { id: 'lardons',         label: 'Lardons' },
  { id: 'pepperoni',       label: 'Pepperoni' },
  { id: 'thon',            label: 'Thon' },
  { id: 'oeuf',            label: 'Œuf' },
];

export const LEGUMES = [
  { id: 'oignons',         label: 'Oignons' },
  { id: 'poivrons',        label: 'Poivrons' },
  { id: 'pommes_de_terre', label: 'Pommes de terre' },
  { id: 'olives',          label: 'Olives' },
  { id: 'champignons',     label: 'Champignons' },
];

export const SUPPLEMENTS = [
  // viandes réutilisables
  { id: 'poulet_tikka_sup',    label: 'Poulet Tikka' },
  { id: 'merguez_sup',         label: 'Merguez' },
  { id: 'viande_hachee_sup',   label: 'Viande Hachée' },
  { id: 'tranches_poulet_sup', label: 'Tranches de Poulet' },
  { id: 'jambon_dinde_sup',    label: 'Jambon de Dinde' },
  { id: 'lardons_sup',         label: 'Lardons' },
  { id: 'pepperoni_sup',       label: 'Pepperoni' },
  { id: 'thon_sup',            label: 'Thon' },
  { id: 'oeuf_sup',            label: 'Œuf' },
  // légumes réutilisables
  { id: 'oignons_sup',         label: 'Oignons' },
  { id: 'poivrons_sup',        label: 'Poivrons' },
  { id: 'pommes_de_terre_sup', label: 'Pommes de terre' },
  { id: 'olives_sup',          label: 'Olives' },
  { id: 'champignons_sup',     label: 'Champignons' },
  // fromages
  { id: 'gorgonzola',   label: 'Gorgonzola' },
  { id: 'chevre',       label: 'Chèvre' },
  { id: 'boursin',      label: 'Boursin' },
  { id: 'raclette',     label: 'Raclette' },
];

export const BOISSONS = [
  { id: 'coca',    label: 'Coca-Cola',           prix: 2 },
  { id: 'fanta',   label: 'Fanta (toutes saveurs)', prix: 2 },
  { id: 'oasis',   label: 'Oasis',               prix: 2 },
  { id: 'lipton',  label: 'Lipton Ice Tea',       prix: 2 },
];

export const NUMERO_JANOT = '0621000406';

export const FAQ_DATA = [
  {
    question: 'Où se trouve Janot Pizza ?',
    reponse: 'Janot Pizza est un pizza truck situé au 12 Rue Edgar Degas, 93600 Aulnay-sous-Bois, au cœur de la cité des 3000.',
  },
  {
    question: 'Quels sont les horaires ?',
    reponse: 'Nous sommes ouverts tous les jours de 18h00 à 3h00 du matin. Pratique pour les petites faims tardives !',
  },
  {
    question: 'Les pizzas sont-elles halal ?',
    reponse: 'Oui, toutes nos pizzas et ingrédients sont 100% halal. Nous y tenons particulièrement.',
  },
  {
    question: 'Comment fonctionne le configurateur ?',
    reponse: 'Choisissez votre base, vos garnitures et vos suppléments. Le site calcule le prix en temps réel et génère un SMS prêt à envoyer au camion. Facile !',
  },
  {
    question: 'Comment payer ?',
    reponse: 'Le paiement se fait uniquement sur place, en espèces, à la livraison au camion. Aucun paiement en ligne n\'est requis.',
  },
  {
    question: 'Peut-on ajouter des boissons ?',
    reponse: 'Oui ! Après avoir composé vos pizzas, vous pouvez ajouter des boissons (Coca-Cola, Fanta, Oasis, Lipton) à votre commande.',
  },
  {
    question: 'Comment envoyer ma commande par SMS ?',
    reponse: 'Une fois votre panier finalisé, cliquez sur "Envoyer ma commande". Votre application SMS s\'ouvrira avec le message prérempli. Il ne vous reste qu\'à appuyer sur Envoyer !',
  },
  {
    question: 'Peut-on contacter Janot Pizza pour un événement ?',
    reponse: 'Bien sûr ! Nous proposons des prestations pour mariages, anniversaires, soirées et événements d\'entreprise. Contactez-nous via le formulaire ci-dessous ou par e-mail.',
  },
];
