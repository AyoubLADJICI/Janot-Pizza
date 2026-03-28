import { useEffect } from 'react';
import styles from './Avis.module.css';

export default function Avis() {
  useEffect(() => {
    // Charge le script Elfsight une seule fois
    if (!document.querySelector('script[src="https://elfsightcdn.com/platform.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://elfsightcdn.com/platform.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section id="avis" className={`section-pad ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">⭐ Avis clients</span>
          <h2 className="section-titre">Ce que disent nos clients</h2>
          <p className="section-sous-titre">
            Des centaines de clients satisfaits. Découvrez leurs avis Google vérifiés.
          </p>
        </div>

        {/* Widget Elfsight Google Reviews */}
        <div className={styles.widgetWrapper}>
          <div
            className="elfsight-app-a43fd893-14f0-4a3c-92f9-47e6919242ec"
            data-elfsight-app-lazy
          />
        </div>
      </div>
    </section>
  );
}