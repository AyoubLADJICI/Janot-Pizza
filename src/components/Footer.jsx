import styles from './Footer.module.css';

export default function Footer() {
  const annee = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      {/* Vague haut */}
      <div className={styles.wave} aria-hidden="true">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,30 C480,60 960,0 1440,30 L1440,0 L0,0 Z" fill="var(--gris-light)" />
        </svg>
      </div>

      <div className={`container ${styles.inner}`}>
        {/* Logo & slogan */}
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span>🍕</span>
            <span>Janot<strong>Pizza</strong></span>
          </div>
          <p className={styles.slogan}>
            « C'est pas toi qui attends la pizza...<br />C'est la pizza qui t'attend »
          </p>
          <div className={styles.socials}>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              📘
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              📸
            </a>
            <a href="https://www.snapchat.com" target="_blank" rel="noopener noreferrer" aria-label="Snapchat">
              👻
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Navigation</h4>
          <ul className={styles.colListe}>
            <li><a href="#accueil">Accueil</a></li>
            <li><a href="#configurateur">Commander</a></li>
            <li><a href="#horaires">Horaires</a></li>
            <li><a href="#avis">Avis clients</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Infos pratiques */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Infos pratiques</h4>
          <ul className={styles.colListe}>
            <li>📍 12 Rue Edgar Degas, 93600 Aulnay-sous-Bois</li>
            <li>🕕 Tous les jours 18h00 – 3h00</li>
            <li><a href="tel:0621000406">📱 06 21 00 04 06</a></li>
            <li><a href="mailto:brahim.ladjici@gmail.com">✉️ brahim.ladjici@gmail.com</a></li>
            <li>🌙 Pizzas 100% Halal</li>
          </ul>
        </div>
      </div>

      {/* Bas de page */}
      <div className={styles.bas}>
        <div className="container">
          <div className={styles.basInner}>
            <span>© {annee} Janot Pizza – Tous droits réservés</span>
            <div className={styles.liens}>
              <a href="/mentions-legales">Mentions légales</a>
              <span>·</span>
              <a href="/confidentialite">Politique de confidentialité</a>
              <span>·</span>
              <a href="/cookies">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
