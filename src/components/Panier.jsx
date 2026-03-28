import { PRIX_PIZZA } from '../data/menuData.js';
import { ouvrirSMS } from '../utils/generateSMS.js';
import styles from './Panier.module.css';

export default function Panier({ usePanierData, ouvert, onFermer }) {
  const { pizzas, boissons, total, panierValide } = usePanierData;

  const nbBoissons = boissons.reduce((s, b) => s + b.qte, 0);

  const handleSMS = () => {
    if (!panierValide) return;
    ouvrirSMS(pizzas, boissons);
  };

  if (!ouvert) return null;

  return (
    <div className={styles.overlay} onClick={onFermer}>
      <div className={styles.panneau} onClick={(e) => e.stopPropagation()}>
        <div className={styles.panneauHeader}>
          <h3 className={styles.panneauTitre}>Mon panier</h3>
          <button
            className={styles.fermer}
            onClick={onFermer}
            type="button"
          >✕</button>
        </div>

        <div className={styles.panneauCorps}>
          {/* Pizzas */}
          <div className={styles.bloc}>
            <h4 className={styles.blocTitre}>🍕 Pizzas ({pizzas.length})</h4>
            {pizzas.map((pizza, i) => (
              <div key={pizza.id} className={styles.ligne}>
                <div className={styles.ligneInfo}>
                  <span className={styles.ligneNum}>Pizza {i + 1}</span>
                  {pizza.base
                    ? <span className={styles.ligneDetail}>{pizza.base}{pizza.viandes.length ? ` · ${pizza.viandes.join(', ')}` : ''}</span>
                    : <span className={styles.ligneAlert}>⚠️ Base manquante</span>
                  }
                </div>
                <span className={styles.lignePrix}>{PRIX_PIZZA}€</span>
              </div>
            ))}
          </div>

          {/* Boissons */}
          {nbBoissons > 0 && (
            <div className={styles.bloc}>
              <h4 className={styles.blocTitre}>🥤 Boissons</h4>
              {boissons.filter(b => b.qte > 0).map((b) => (
                <div key={b.id} className={styles.ligne}>
                  <span className={styles.ligneInfo}>{b.label} ×{b.qte}</span>
                  <span className={styles.lignePrix}>{b.qte * b.prix}€</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Total + CTA */}
        <div className={styles.panneauFooter}>
          <div className={styles.total}>
            <span>Total</span>
            <span className={styles.totalVal}>{total}€</span>
          </div>
          {!panierValide && (
            <p className={styles.avert}>⚠️ Choisissez une base pour chaque pizza</p>
          )}
          <button
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
            onClick={handleSMS}
            disabled={!panierValide}
            type="button"
          >
            📱 Envoyer par SMS
          </button>
        </div>
      </div>
    </div>
  );
}