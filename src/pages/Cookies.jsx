import styles from './MentionsLegales.module.css';
import cookieStyles from './Cookies.module.css';

export default function Cookies() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>

        <div className={styles.header}>
          <h1 className={styles.titre}>Politique de cookies</h1>
          <p className={styles.date}>Dernière mise à jour : <span className={styles.aCompleter}>[À COMPLÉTER — date]</span></p>
        </div>

        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>1. C'est quoi un cookie ?</h2>
          <p>Un cookie est un petit fichier texte déposé sur votre ordinateur ou smartphone lorsque vous visitez un site web. Il permet au site de mémoriser des informations sur votre visite (préférences, session, etc.).</p>
          <p>Les cookies ne peuvent pas contenir de virus et ne peuvent pas accéder à vos fichiers personnels.</p>
        </div>

        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>2. Les cookies utilisés sur ce site</h2>

          <h3 className={styles.sousTitre}>🟢 Cookies strictement nécessaires</h3>
          <p>Ces cookies sont indispensables au bon fonctionnement du site. Ils ne collectent aucune donnée personnelle et ne peuvent pas être désactivés.</p>
          <div className={cookieStyles.table}>
            <div className={cookieStyles.row + ' ' + cookieStyles.head}>
              <span>Cookie</span><span>Origine</span><span>Durée</span><span>Utilité</span>
            </div>
            <div className={cookieStyles.row}>
              <span>Session</span><span>janotpizza.fr</span><span>Session</span><span>Fonctionnement du site</span>
            </div>
          </div>

          <h3 className={styles.sousTitre}>🟡 Cookies de services tiers</h3>
          <p>Ces cookies sont déposés par des services tiers intégrés au site. Ils peuvent collecter des données selon leurs propres politiques de confidentialité.</p>
          <div className={cookieStyles.table}>
            <div className={cookieStyles.row + ' ' + cookieStyles.head}>
              <span>Service</span><span>Origine</span><span>Durée</span><span>Politique</span>
            </div>
            <div className={cookieStyles.row}>
              <span>YouTube</span>
              <span>google.com</span>
              <span>jusqu'à 2 ans</span>
              <span><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Voir →</a></span>
            </div>
            <div className={cookieStyles.row}>
              <span>Elfsight (Avis Google)</span>
              <span>elfsight.com</span>
              <span>1 an</span>
              <span><a href="https://elfsight.com/privacy-policy/" target="_blank" rel="noopener noreferrer">Voir →</a></span>
            </div>
          </div>
          <p style={{marginTop: '12px'}}>
            <strong>YouTube</strong> dépose des cookies lorsque vous visionnez ou interagissez avec la vidéo intégrée sur la page d'accueil. Ces cookies peuvent être utilisés par Google pour personnaliser les publicités sur d'autres sites.
          </p>
          <p>
            <strong>Elfsight</strong> dépose des cookies pour afficher les avis Google de Janot Pizza. Ces données sont utilisées uniquement pour le fonctionnement du widget.
          </p>
        </div>

        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>3. Comment gérer vos cookies ?</h2>
          <p>Vous pouvez à tout moment choisir de désactiver les cookies en modifiant les paramètres de votre navigateur :</p>
          <ul className={styles.liste}>
            <li><strong>Google Chrome</strong> → Paramètres → Confidentialité et sécurité → Cookies</li>
            <li><strong>Firefox</strong> → Paramètres → Vie privée et sécurité → Cookies</li>
            <li><strong>Safari</strong> → Préférences → Confidentialité → Cookies</li>
            <li><strong>Edge</strong> → Paramètres → Cookies et autorisations de site</li>
          </ul>
          <p style={{marginTop: '12px'}}>⚠️ La désactivation des cookies tiers peut empêcher l'affichage de la vidéo YouTube et du widget d'avis.</p>
        </div>

        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>4. Mise à jour de cette politique</h2>
          <p>Cette politique de cookies peut être mise à jour à tout moment pour refléter les changements apportés au site ou à la réglementation en vigueur. La date de dernière mise à jour est indiquée en haut de page.</p>
        </div>

        <div className={styles.footer}>
          <a href="/" className={styles.retour}>← Retour à l'accueil</a>
        </div>

      </div>
    </div>
  );
}