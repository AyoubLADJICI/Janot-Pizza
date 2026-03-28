import styles from './MentionsLegales.module.css';

export default function Confidentialite() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>

        <div className={styles.header}>
          <h1 className={styles.titre}>Politique de confidentialité</h1>
          <p className={styles.date}>Dernière mise à jour : <span className={styles.aCompleter}>[À COMPLÉTER — date]</span></p>
        </div>

        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>1. Qui sommes-nous ?</h2>
          <p>Le site <strong>janotpizza.fr</strong> est édité par <span className={styles.aCompleter}>[À COMPLÉTER — Prénom Nom]</span>, pizza truck halal situé au 12 Rue Edgar Degas, 93600 Aulnay-sous-Bois.</p>
          <p>Pour toute question relative à vos données personnelles : <strong>brahim.ladjici@gmail.com</strong></p>
        </div>

        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>2. Quelles données collectons-nous ?</h2>
          <p>Nous collectons uniquement les données que vous nous transmettez volontairement via le formulaire de contact :</p>
          <ul className={styles.liste}>
            <li>Nom et prénom</li>
            <li>Adresse e-mail</li>
            <li>Numéro de téléphone</li>
            <li>Le contenu de votre message</li>
          </ul>
          <p style={{marginTop: '12px'}}>Nous ne collectons aucune donnée de navigation, aucun cookie de tracking et ne réalisons aucun profilage.</p>
        </div>

        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>3. Pourquoi utilisons-nous vos données ?</h2>
          <ul className={styles.liste}>
            <li><strong>Répondre à vos demandes</strong> — informations, devis événementiel, prise de contact</li>
            <li><strong>Vous recontacter</strong> par e-mail ou téléphone suite à votre message</li>
          </ul>
          <p style={{marginTop: '12px'}}>Vos données ne sont <strong>jamais vendues, louées ou transmises à des tiers</strong> à des fins commerciales.</p>
        </div>

        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>4. Combien de temps conservons-nous vos données ?</h2>
          <p>Vos données sont conservées pendant une durée maximale de <span className={styles.aCompleter}>[À COMPLÉTER — ex : 3 ans]</span> à compter de votre dernière prise de contact, puis sont supprimées.</p>
        </div>

        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>5. Vos droits</h2>
          <p>Conformément au RGPD, vous disposez des droits suivants :</p>
          <ul className={styles.liste}>
            <li><strong>Droit d'accès</strong> — savoir quelles données nous détenons sur vous</li>
            <li><strong>Droit de rectification</strong> — corriger des données inexactes</li>
            <li><strong>Droit à l'effacement</strong> — demander la suppression de vos données</li>
            <li><strong>Droit d'opposition</strong> — vous opposer au traitement de vos données</li>
            <li><strong>Droit à la portabilité</strong> — recevoir vos données dans un format lisible</li>
          </ul>
          <p style={{marginTop: '12px'}}>Pour exercer ces droits, contactez-nous à : <strong>brahim.ladjici@gmail.com</strong></p>
          <p>En cas de litige, vous pouvez saisir la <strong>CNIL</strong> (Commission Nationale de l'Informatique et des Libertés) sur <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" style={{color: 'var(--rouge)'}}>www.cnil.fr</a>.</p>
        </div>

        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>6. Sécurité</h2>
          <p>Nous mettons en œuvre les mesures techniques appropriées pour protéger vos données contre tout accès non autorisé, perte ou divulgation.</p>
        </div>

        <div className={styles.footer}>
          <a href="/" className={styles.retour}>← Retour à l'accueil</a>
        </div>

      </div>
    </div>
  );
}