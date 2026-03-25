import styles from './HorairesMap.module.css';

const ADRESSE = '12 Rue Edgar Degas, 93600 Aulnay-sous-Bois';
const TELEPHONE = '06 21 00 04 06';
const TEL_RAW = '0621000406';
const EMAIL = 'brahim.ladjici@gmail.com';

export default function HorairesMap() {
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
              <div>
                <h3 className={styles.cardTitle}>Horaires d'ouverture</h3>
                <div className={styles.horaires}>
                  <div className={styles.horaireLigne}>
                    <span>Tous les jours</span>
                    <span className={styles.heure}>18h00 – 3h00</span>
                  </div>
                </div>
                <div className={styles.statut}>
                  <span className={styles.dot} />
                  Ouvert ce soir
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
                <a href={`tel:${TEL_RAW}`} className={styles.contactLien}>
                  📱 {TELEPHONE}
                </a>
                <a href={`mailto:${EMAIL}`} className={styles.contactLien}>
                  ✉️ {EMAIL}
                </a>
              </div>
            </div>
          </div>

          {/* Carte Google Maps */}
          <div className={styles.mapWrapper}>
            <iframe
              title="Localisation Janot Pizza"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2621.4!2d2.504!3d48.938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e60f4a8b000001%3A0x0!2s12+Rue+Edgar+Degas%2C+93600+Aulnay-sous-Bois!5e0!3m2!1sfr!2sfr!4v1699999999999!5m2!1sfr!2sfr"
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
