import { useState, useEffect } from 'react';
import styles from './Hero.module.css';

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

export default function Hero() {
  const [ouvert, setOuvert]     = useState(estOuvert());
  const [countdown, setCountdown] = useState(prochainChangement());

  useEffect(() => {
    const id = setInterval(() => {
      setOuvert(estOuvert());
      setCountdown(prochainChangement());
    }, 30000);
    return () => clearInterval(id);
  }, []);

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
        <div className={styles.layout}>

          {/* ── Colonne gauche ── */}
          <div className={styles.colGauche}>
            {/* Badge statut */}
            <div className={`${styles.statutBadge} ${ouvert ? styles.ouvert : styles.ferme}`}>
              <span className={`${styles.statutDot} ${ouvert ? styles.dotOuvert : styles.dotFerme}`} />
              <span className={styles.statutTexte}>
                {ouvert ? 'Ouvert maintenant' : 'Fermé en ce moment'}
              </span>
              <span className={styles.statutHoraire}>
                {ouvert ? `· Ferme ${countdown}` : `· Ouvre ${countdown}`}
              </span>
            </div>

            {/* Titre */}
            <h1 className={styles.titre}>
              <span className={styles.ligneBlanche}>C'est pas toi qui</span><br />
              <span className={styles.ligneDegrade}>attends la pizza…</span><br />
              <span className={styles.ligneBlanche}>C'est la pizza qui</span><br />
              <span className={styles.ligneDegrade}>t'attend&nbsp;!</span>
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

            {/* Badges confiance */}
            <div className={styles.badges}>
              <div className={styles.badgeItem}><span>⚡</span><span>Service rapide</span></div>
              <div className={styles.badgeItem}><span>🍕</span><span>Four à gaz</span></div>
              <div className={styles.badgeItem}><span>🌙</span><span>100% Halal</span></div>
              <div className={styles.badgeItem}><span>❤️</span><span>Depuis 2019</span></div>
            </div>
          </div>

          {/* ── Colonne droite : encadré YouTube ── */}
          <div className={styles.colDroite}>
            <div className={styles.youtubeCard}>
              {/* Badge "Vu sur YouTube" */}
              <div className={styles.ytBadge}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#FF0000" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                Vu sur YouTube
              </div>

              {/* Vidéo intégrée */}
              <div className={styles.ytEmbed}>
                <iframe
                  src="https://www.youtube.com/embed/6Jyi7_BRRrc"
                  title="Janot Pizza — FlorianOnAir VLOG 1587"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Citation */}
              <div className={styles.citation}>
                <span className={styles.citationGuillemet}>"</span>
                <p className={styles.citationTexte}>
                  La pâte c'est comme une plante, il faut lui donner de l'amour ❤️
                </p>
                <div className={styles.citationAuteur}>
                  <span className={styles.citationNom}>Janot Tartar</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Vague */}
      <div className={styles.wave} aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#0A0A0A" />
        </svg>
      </div>
    </section>
  );
}