import { useState } from 'react';
import { BASES, VIANDES, LEGUMES, SUPPLEMENTS, BOISSONS, PRIX_PIZZA } from '../data/menuData.js';
import styles from './Configurateur.module.css';

// ── Carte ingrédient cliquable ────────────────────────────────
function CarteIngredient({ item, actif, desactive, onClick, showPrix }) {
  return (
    <button
      type="button"
      className={`${styles.ingredient} ${actif ? styles.ingredientActif : ''} ${desactive ? styles.ingredientDisable : ''}`}
      onClick={() => !desactive && onClick()}
    >
      <span className={styles.ingredientEmoji}>{item.emoji}</span>
      <span className={styles.ingredientLabel}>{item.label}</span>
      {showPrix && (
        <span className={`${styles.ingredientPrix} ${actif ? styles.ingredientPrixActif : ''}`}>
          +{item.prix}€
        </span>
      )}
      {actif && <span className={styles.ingredientCheck}>✓</span>}
    </button>
  );
}

// ── Étape numérotée ───────────────────────────────────────────
function Etape({ numero, titre, badge, children }) {
  return (
    <div className={styles.etape}>
      <div className={styles.etapeHeader}>
        <div className={styles.etapeNum}>{numero}</div>
        <span className={styles.etapeTitre}>{titre}</span>
        {badge && <span className={styles.etapeBadge}>{badge}</span>}
      </div>
      <div className={styles.etapeCorps}>{children}</div>
    </div>
  );
}

// ── Carte pizza individuelle ──────────────────────────────────
function CartePizza({ pizza, index, onModifier, onToggle, onSupprimer, peutSupprimer }) {
  const [ouvert, setOuvert] = useState(true);
  const estValide = pizza.base !== '';

  const prixSup = pizza.supplements.reduce((s, sup) => s + (sup.prix || 0), 0);
  const prixTotal = PRIX_PIZZA + prixSup;

  return (
    <div className={`${styles.pizzaCard} ${estValide ? styles.pizzaCardValide : ''}`}>
      {/* Header */}
      <div className={styles.pizzaCardHeader} onClick={() => setOuvert(v => !v)}>
        <div className={styles.pizzaCardLeft}>
          <div className={styles.pizzaCardNum}>{index + 1}</div>
          <div>
            <div className={styles.pizzaCardNom}>
              Pizza {index + 1}
              {estValide && <span className={styles.valideMark}>✓</span>}
            </div>
            {pizza.base && (
              <div className={styles.pizzaCardResume}>
                {pizza.base}
                {pizza.viandes.length > 0 && ` · ${pizza.viandes.join(', ')}`}
              </div>
            )}
          </div>
        </div>
        <div className={styles.pizzaCardRight}>
          <span className={styles.pizzaCardPrix}>{prixTotal}€</span>
          {peutSupprimer && (
            <button
              type="button"
              className={styles.btnDel}
              onClick={e => { e.stopPropagation(); onSupprimer(); }}
              title="Supprimer"
            >✕</button>
          )}
          <span className={styles.pizzaCardChevron}>{ouvert ? '▲' : '▼'}</span>
        </div>
      </div>

      {/* Corps */}
      {ouvert && (
        <div className={styles.pizzaCardCorps}>

          {/* BASE */}
          <Etape numero="1" titre="Choisis ta base" badge="obligatoire">
            <div className={styles.grilleIngredients}>
              {BASES.map(b => (
                <CarteIngredient
                  key={b.id}
                  item={b}
                  actif={pizza.base === b.label}
                  desactive={false}
                  onClick={() => onModifier('base', b.label)}
                  showPrix={false}
                />
              ))}
            </div>
          </Etape>

          {/* VIANDES */}
          <Etape numero="2" titre="Viandes / Protéines" badge="max 2">
            <div className={styles.grilleIngredients}>
              {VIANDES.map(v => {
                const actif = pizza.viandes.includes(v.label);
                const desactive = !actif && pizza.viandes.length >= 2;
                return (
                  <CarteIngredient
                    key={v.id}
                    item={v}
                    actif={actif}
                    desactive={desactive}
                    onClick={() => onToggle('viandes', v.label, 2)}
                    showPrix={false}
                  />
                );
              })}
            </div>
          </Etape>

          {/* LÉGUMES */}
          <Etape numero="3" titre="Légumes" badge="max 2">
            <div className={styles.grilleIngredients}>
              {LEGUMES.map(l => {
                const actif = pizza.legumes.includes(l.label);
                const desactive = !actif && pizza.legumes.length >= 2;
                return (
                  <CarteIngredient
                    key={l.id}
                    item={l}
                    actif={actif}
                    desactive={desactive}
                    onClick={() => onToggle('legumes', l.label, 2)}
                    showPrix={false}
                  />
                );
              })}
            </div>
          </Etape>

          {/* SUPPLÉMENTS */}
          <Etape numero="4" titre="Suppléments" badge="illimités · +1€ chacun">
            <div className={styles.grilleIngredients}>
              {SUPPLEMENTS.map(s => {
                const actif = pizza.supplements.some(x => x.label === s.label);
                return (
                  <CarteIngredient
                    key={s.id}
                    item={s}
                    actif={actif}
                    desactive={false}
                    onClick={() => onToggle('supplements', s, null)}
                    showPrix={true}
                  />
                );
              })}
            </div>
          </Etape>

        </div>
      )}
    </div>
  );
}

// ── Composant principal ───────────────────────────────────────
export default function Configurateur({ usePanierData }) {
  const {
    pizzas, ajouterPizza, supprimerPizza, modifierPizza, toggleChoix,
    boissons, changerQuantiteBoisson,
    total, panierValide, panierVide,
  } = usePanierData;

  const handleOuvrirSMS = async () => {
    const { ouvrirSMS } = await import('../utils/generateSMS.js');
    ouvrirSMS(pizzas, boissons);
  };

  return (
    <section id="configurateur" className={`section-pad ${styles.section}`}>
      <div className="container">

        {/* En-tête section */}
        <div className={styles.sectionHeader}>
          <span className="section-tag">🍕 Configurateur</span>
          <h2 className="section-titre">Compose ta pizza</h2>
          <p className="section-sous-titre">
            Personnalise chaque pizza, ajoute des suppléments, prends une boisson pour te rafraîchir et envoie ta commande en un SMS.
          </p>
        </div>

        {/* Layout 2 colonnes : pizzas | récap sticky */}
        <div className={styles.layout}>

          {/* Colonne gauche : pizzas */}
          <div className={styles.colPizzas}>
            {pizzas.map((pizza, idx) => (
              <CartePizza
                key={pizza.id}
                pizza={pizza}
                index={idx}
                onModifier={(champ, val) => modifierPizza(pizza.id, champ, val)}
                onToggle={(champ, item, max) => toggleChoix(pizza.id, champ, item, max)}
                onSupprimer={() => supprimerPizza(pizza.id)}
                peutSupprimer={pizzas.length > 1}
              />
            ))}

            <button type="button" className={styles.btnAjouter} onClick={ajouterPizza}>
              <span className={styles.btnAjouterPlus}>+</span>
              Ajouter une pizza
            </button>

            {/* Boissons */}
            <div className={styles.boissonsCard}>
              <div className={styles.boissonsHeader}>
                <span className={styles.boissonsIcon}>🥤</span>
                <h3 className={styles.boissonsTitle}>Boissons</h3>
              </div>
              <div className={styles.boissonsGrille}>
                {boissons.map(b => (
                  <div key={b.id} className={styles.boissonItem}>
                    <span className={styles.boissonEmoji}>{b.emoji}</span>
                    <div className={styles.boissonInfo}>
                      <span className={styles.boissonLabel}>{b.label}</span>
                      <span className={styles.boissonPrix}>{b.prix}€</span>
                    </div>
                    <div className={styles.compteur}>
                      <button type="button" className={styles.cptBtn} onClick={() => changerQuantiteBoisson(b.id, -1)}>−</button>
                      <span className={styles.cptVal}>{b.qte}</span>
                      <button type="button" className={styles.cptBtn} onClick={() => changerQuantiteBoisson(b.id, +1)}>+</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Colonne droite : récap sticky */}
          <div className={styles.colRecap}>
            <div className={styles.recap}>
              <h3 className={styles.recapTitre}>Ma commande</h3>

              {panierVide ? (
                <div className={styles.recapVide}>
                  <span className={styles.recapVideIco}>🍕</span>
                  <p>Ton panier est vide</p>
                  <span>Ajoute une pizza pour commencer !</span>
                </div>
              ) : (
                <div className={styles.recapLignes}>
                  {pizzas.map((pizza, i) => {
                    const prixSup = pizza.supplements.reduce((s, x) => s + x.prix, 0);
                    return (
                      <div key={pizza.id} className={styles.recapLigne}>
                        <div className={styles.recapLigneLeft}>
                          <span className={styles.recapLigneNum}>🍕 Pizza {i + 1}</span>
                          {!pizza.base && <span className={styles.recapAlert}>Base manquante</span>}
                        </div>
                        <span className={styles.recapLignePrix}>{PRIX_PIZZA + prixSup}€</span>
                      </div>
                    );
                  })}
                  {boissons.filter(b => b.qte > 0).map(b => (
                    <div key={b.id} className={styles.recapLigne}>
                      <span className={styles.recapLigneLeft}>{b.emoji} {b.label} ×{b.qte}</span>
                      <span className={styles.recapLignePrix}>{b.qte * b.prix}€</span>
                    </div>
                  ))}
                </div>
              )}

              <div className={styles.recapDivider} />

              <div className={styles.recapTotal}>
                <span>Total</span>
                <span className={styles.recapTotalVal}>{total}€</span>
              </div>

              <div className={styles.recapInfos}>
                <span>💳 Espèces sur place</span>
                <span>📍 Aulnay-sous-Bois</span>
              </div>

              {!panierValide && (
                <div className={styles.recapWarn}>
                  ⚠️ Choisissez une base pour chaque pizza
                </div>
              )}

              <button
                type="button"
                className={styles.btnSMS}
                onClick={handleOuvrirSMS}
                disabled={!panierValide}
              >
                📱 Envoyer par SMS
              </button>
              <p className={styles.smsHint}>L'appli SMS s'ouvre avec le message prérempli</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}