import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="accueil" className={styles.hero}>
      {/* Fond décoratif */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgGradient} />
        <div className={styles.bgPattern} />
        <div className={styles.bgCircle1} />
        <div className={styles.bgCircle2} />
      </div>

      <div className={`container ${styles.content}`}>
        {/* Badge halal */}
        <span className={styles.badge}>🌙 100% Halal</span>

        {/* Titre principal */}
        <h1 className={styles.titre}>
          C'est pas toi qui<br />
          <span className={styles.accent}>attends la pizza…</span><br />
          C'est la pizza qui<br />
          <span className={styles.accent}>t'attend&nbsp;!</span>
        </h1>

        <p className={styles.sous}>
          Pizza truck halal à Aulnay-sous-Bois &middot; Ouvert jusqu'à 3h du matin
        </p>

        {/* CTA */}
        <div className={styles.ctas}>
          <a href="#configurateur" className="btn-primary" style={{ fontSize: '1.1rem', padding: '16px 36px' }}>
            🍕 Composer ma pizza
          </a>
          <a href="#horaires" className="btn-secondary" style={{ color: 'var(--blanc)', borderColor: 'rgba(255,255,255,.5)' }}>
            📍 Nous trouver
          </a>
        </div>

        {/* Badges de confiance */}
        <div className={styles.badges}>
          <div className={styles.badgeItem}>
            <span>⚡</span>
            <span>Service rapide</span>
          </div>
          <div className={styles.badgeItem}>
            <span>🍕</span>
            <span>Four à gaz</span>
          </div>
          <div className={styles.badgeItem}>
            <span>❤️</span>
            <span>Depuis 2019</span>
          </div>
          <div className={styles.badgeItem}>
            <span>🌙</span>
            <span>Ouvert tard</span>
          </div>
        </div>
      </div>

      {/* Vague de bas */}
      <div className={styles.wave} aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
