import { useState } from 'react';
import { FAQ_DATA } from '../data/menuData.js';
import styles from './FAQ.module.css';

function ItemFAQ({ question, reponse, index }) {
  const [ouvert, setOuvert] = useState(false);

  return (
    <div className={`${styles.item} ${ouvert ? styles.itemOuvert : ''}`}>
      <button
        className={styles.question}
        onClick={() => setOuvert((v) => !v)}
        type="button"
        aria-expanded={ouvert}
      >
        <span className={styles.numero}>{String(index + 1).padStart(2, '0')}</span>
        <span className={styles.questionTexte}>{question}</span>
        <span className={styles.icone}>{ouvert ? '−' : '+'}</span>
      </button>
      {ouvert && (
        <div className={styles.reponse}>
          <p>{reponse}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className={`section-pad ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <span className="section-tag">❓ FAQ</span>
            <h2 className="section-titre">Questions fréquentes</h2>
            <p className="section-sous-titre">
              Tout ce que vous devez savoir avant de passer commande chez Janot Pizza.
            </p>
            <div className={styles.contact}>
              <p>Vous ne trouvez pas la réponse ?</p>
              <a href="#contact" className="btn-secondary" style={{ marginTop: 12 }}>
                ✉️ Contactez-nous
              </a>
            </div>
          </div>

          <div className={styles.liste}>
            {FAQ_DATA.map((item, i) => (
              <ItemFAQ key={i} index={i} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
