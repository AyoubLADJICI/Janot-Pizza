import { useState } from 'react';
import { BASES, VIANDES, LEGUMES, SUPPLEMENTS } from '../data/menuData.js';
import { PRIX_PIZZA } from '../data/menuData.js';
import styles from './Configurateur.module.css';

function ChoixPuce({ items, selected, onToggle, max }) {
  return (
    <div className={styles.puces}>
      {items.map((item) => {
        const actif = selected.includes(item.label);
        const desactive = !actif && max && selected.length >= max;
        return (
          <button
            key={item.id}
            className={`${styles.puce} ${actif ? styles.puceActive : ''} ${desactive ? styles.puceDisabled : ''}`}
            onClick={() => !desactive && onToggle(item.label)}
            type="button"
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

function CartePizza({ pizza, index, onModifier, onToggle, onSupprimer, peutSupprimer }) {
  const [ouvert, setOuvert] = useState(true);

  const estValide = pizza.base !== '';

  return (
    <div className={`${styles.carte} ${estValide ? styles.carteValide : ''}`}>
      {/* En-tête */}
      <div className={styles.carteHeader} onClick={() => setOuvert((v) => !v)}>
        <div className={styles.carteTitre}>
          <span className={styles.numeroPizza}>{index + 1}</span>
          <span>
            Pizza {index + 1}
            {pizza.base && (
              <small style={{ marginLeft: 8, opacity: .65, fontWeight: 600 }}>
                — {pizza.base}
              </small>
            )}
          </span>
          {estValide && <span className={styles.checkValide}>✓</span>}
        </div>
        <div className={styles.carteActions}>
          <span className={styles.prix}>{PRIX_PIZZA}€</span>
          {peutSupprimer && (
            <button
              className={styles.btnSupprimer}
              onClick={(e) => { e.stopPropagation(); onSupprimer(); }}
              title="Supprimer cette pizza"
              type="button"
            >
              ✕
            </button>
          )}
          <span className={styles.chevron}>{ouvert ? '▲' : '▼'}</span>
        </div>
      </div>

      {/* Corps */}
      {ouvert && (
        <div className={styles.carteCorps}>
          {/* BASE */}
          <div className={styles.groupe}>
            <div className={styles.groupeLabel}>
              Base <span className={styles.obligatoire}>obligatoire</span>
            </div>
            <div className={styles.puces}>
              {BASES.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className={`${styles.puce} ${pizza.base === b.label ? styles.puceActive : ''}`}
                  onClick={() => onModifier('base', b.label)}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          {/* VIANDES */}
          <div className={styles.groupe}>
            <div className={styles.groupeLabel}>
              Viandes / Protéines
              <span className={styles.max}>max 2</span>
            </div>
            <ChoixPuce
              items={VIANDES}
              selected={pizza.viandes}
              onToggle={(label) => onToggle('viandes', label, 2)}
              max={2}
            />
          </div>

          {/* LÉGUMES */}
          <div className={styles.groupe}>
            <div className={styles.groupeLabel}>
              Légumes
              <span className={styles.max}>max 2</span>
            </div>
            <ChoixPuce
              items={LEGUMES}
              selected={pizza.legumes}
              onToggle={(label) => onToggle('legumes', label, 2)}
              max={2}
            />
          </div>

          {/* SUPPLÉMENTS */}
          <div className={styles.groupe}>
            <div className={styles.groupeLabel}>
              Suppléments
              <span className={styles.illimite}>illimités</span>
            </div>
            <ChoixPuce
              items={SUPPLEMENTS}
              selected={pizza.supplements}
              onToggle={(label) => onToggle('supplements', label, null)}
              max={null}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function Configurateur({ usePanierData }) {
  const {
    pizzas, ajouterPizza, supprimerPizza, modifierPizza, toggleChoix,
    boissons, changerQuantiteBoisson,
    total, panierValide,
  } = usePanierData;

  const handleOuvrirSMS = async () => {
    const { ouvrirSMS } = await import('../utils/generateSMS.js');
    ouvrirSMS(pizzas, boissons);
  };

  return (
    <section id="configurateur" className={`section-pad ${styles.section}`}>
      <div className="container">
        {/* En-tête */}
        <div style={{ marginBottom: 40 }}>
          <span className="section-tag">🍕 Configurateur</span>
          <h2 className="section-titre">Compose ta pizza</h2>
          <p className="section-sous-titre">
            Choisis ta base, tes garnitures et tes suppléments. On te prépare ça à la seconde où tu arrives.
          </p>
        </div>

        {/* Pizzas */}
        <div className={styles.listePizzas}>
          {pizzas.map((pizza, idx) => (
            <CartePizza
              key={pizza.id}
              pizza={pizza}
              index={idx}
              onModifier={(champ, val) => modifierPizza(pizza.id, champ, val)}
              onToggle={(champ, label, max) => toggleChoix(pizza.id, champ, label, max)}
              onSupprimer={() => supprimerPizza(pizza.id)}
              peutSupprimer={pizzas.length > 1}
            />
          ))}
        </div>

        <button className={`btn-secondary ${styles.btnAjouter}`} onClick={ajouterPizza} type="button">
          + Ajouter une pizza
        </button>

        {/* Boissons */}
        <div className={styles.boissonsSection}>
          <h3 className={styles.boissonsTitle}>🥤 Ajouter des boissons</h3>
          <div className={styles.boissonsGrille}>
            {boissons.map((b) => (
              <div key={b.id} className={styles.boissonCard}>
                <span className={styles.boissonLabel}>{b.label}</span>
                <span className={styles.boissonPrix}>{b.prix}€</span>
                <div className={styles.compteur}>
                  <button
                    type="button"
                    className={styles.compteurBtn}
                    onClick={() => changerQuantiteBoisson(b.id, -1)}
                  >−</button>
                  <span className={styles.compteurVal}>{b.qte}</span>
                  <button
                    type="button"
                    className={styles.compteurBtn}
                    onClick={() => changerQuantiteBoisson(b.id, +1)}
                  >+</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Récap + CTA */}
        <div className={styles.recap}>
          <div className={styles.recapTotal}>
            <span>Total estimé</span>
            <span className={styles.totalVal}>{total}€</span>
          </div>
          <div className={styles.recapInfo}>
            💳 Paiement en espèces sur place &nbsp;·&nbsp; 📍 12 Rue Edgar Degas, Aulnay-sous-Bois
          </div>
          {!panierValide && (
            <p className={styles.avertissement}>
              ⚠️ Choisissez une base pour chaque pizza avant d'envoyer.
            </p>
          )}
          <button
            className={`btn-primary ${styles.btnSMS}`}
            onClick={handleOuvrirSMS}
            disabled={!panierValide}
            type="button"
          >
            📱 Envoyer ma commande par SMS
          </button>
          <p className={styles.smsHint}>
            Votre appli SMS s'ouvrira avec le message prérempli. Il ne reste plus qu'à envoyer !
          </p>
        </div>
      </div>
    </section>
  );
}
