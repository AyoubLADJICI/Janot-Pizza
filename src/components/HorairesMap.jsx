import { useState, useEffect } from 'react';
import styles from './HorairesMap.module.css';

const ADRESSE  = '12 Rue Edgar Degas, 93600 Aulnay-sous-Bois';
const TELEPHONE = '06 21 00 04 06';
const TEL_RAW  = '0621000406';
const EMAIL    = 'brahim.ladjici@gmail.com';

function estOuvert() {
  const total = new Date().getHours() * 60 + new Date().getMinutes();
  return total >= 1080 || total < 180;
}

function prochainChangement() {
  const total = new Date().getHours() * 60 + new Date().getMinutes();
  let diff;
  if (total >= 1080)     diff = 1440 + 180 - total;
  else if (total < 180)  diff = 180 - total;
  else                   diff = 1080 - total;
  const h = Math.floor(diff / 60), m = diff % 60;
  if (h > 0) return `dans ${h}h${m > 0 ? m.toString().padStart(2,'0') : ''}`;
  return `dans ${m} min`;
}

export default function HorairesMap() {
  const [ouvert, setOuvert]     = useState(estOuvert());
  const [countdown, setCountdown] = useState(prochainChangement());
 
  useEffect(() => {
    const id = setInterval(() => {
      setOuvert(estOuvert());
      setCountdown(prochainChangement());
    }, 60000);
    return () => clearInterval(id);
  }, []);
 
  return (
    <section id="horaires" className={`section-pad ${styles.section}`}>
      <div className="container">
        <span className="section-tag">📍 Nous trouver</span>
        <h2 className="section-titre">Horaires & Emplacement</h2>
 
        <div className={styles.grille}>
          {/* Infos */}
          <div className={styles.infos}>
 
            {/* Horaires */}
            <div className={styles.card}>
              <div className={styles.cardIcon}>🕕</div>
              <div style={{ flex: 1 }}>
                <h3 className={styles.cardTitle}>Horaires d'ouverture</h3>
                <div className={styles.horaires}>
                  <div className={styles.horaireLigne}>
                    <span>Tous les jours</span>
                    <span className={styles.heure}>18h00 – 3h00</span>
                  </div>
                </div>
 
                {/* Statut dynamique */}
                <div className={`${styles.statut} ${ouvert ? styles.statutOuvert : styles.statutFerme}`}>
                  <span className={`${styles.dot} ${ouvert ? styles.dotOuvert : styles.dotFerme}`} />
                  <span className={styles.statutTexte}>
                    {ouvert ? 'Ouvert maintenant' : 'Fermé en ce moment'}
                  </span>
                  <span className={styles.statutCountdown}>
                    · {ouvert ? `Ferme ${countdown}` : `Ouvre ${countdown}`}
                  </span>
                </div>
              </div>
            </div>
 
            {/* Adresse */}
            <div className={styles.card}>
              <div className={styles.cardIcon}>📍</div>
              <div>
                <h3 className={styles.cardTitle}>Adresse</h3>
                <p className={styles.cardText}>{ADRESSE}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(ADRESSE)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-primary ${styles.itineraireBtn}`}
                >
                  🗺️ Itinéraire
                </a>
              </div>
            </div>
 
            {/* Contact */}
            <div className={styles.card}>
              <div className={styles.cardIcon}>📞</div>
              <div>
                <h3 className={styles.cardTitle}>Contact</h3>
                <a href={`tel:${TEL_RAW}`} className={styles.contactLien}>📱 {TELEPHONE}</a>
                <a href={`mailto:${EMAIL}`} className={styles.contactLien}>✉️ {EMAIL}</a>
              </div>
            </div>
 
          </div>
 
          {/* Carte Google Maps */}
          <div className={styles.mapWrapper}>
            <iframe
              title="Localisation Janot Pizza"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2619.8814854377247!2d2.4951039773292876!3d48.95574249384947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e6154ffa5c0b5d%3A0x72b5b83774556e2!2sChez%20janot-tartar%20pizza!5e0!3m2!1sfr!2sfr!4v1774737790971!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}