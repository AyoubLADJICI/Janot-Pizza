import styles from './MentionsLegales.module.css';

export default function MentionsLegales() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>

        <div className={styles.header}>
          <h1 className={styles.titre}>Mentions légales</h1>
          <p className={styles.date}>En vigueur au <span className={styles.aCompleter}>[À COMPLÉTER — date de mise en ligne]</span></p>
        </div>

        {/* 1. Éditeur */}
        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>1. Éditeur du site</h2>
          <p>Le présent site internet <strong>janotpizza.fr</strong> est édité par :</p>
          <ul className={styles.liste}>
            <li><strong>Nom et prénom :</strong> <span className={styles.aCompleter}>[À COMPLÉTER — ex : Brahim Ladjici]</span></li>
            <li><strong>Statut juridique :</strong> <span className={styles.aCompleter}>[À COMPLÉTER — ex : Auto-entrepreneur / Entreprise Individuelle]</span></li>
            <li><strong>Numéro SIRET :</strong> <span className={styles.aCompleter}>[À COMPLÉTER]</span></li>
            <li><strong>Adresse :</strong> 12 Rue Edgar Degas, 93600 Aulnay-sous-Bois</li>
            <li><strong>Téléphone :</strong> 06 21 00 04 06</li>
            <li><strong>E-mail :</strong> brahim.ladjici@gmail.com</li>
          </ul>
        </div>

        {/* 2. Directeur de publication */}
        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>2. Directeur de la publication</h2>
          <p>
            Le directeur de la publication est <span className={styles.aCompleter}>[À COMPLÉTER — nom et prénom]</span>, en qualité de responsable de l'activité Janot Pizza.
          </p>
        </div>

        {/* 3. Hébergeur */}
        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>3. Hébergement du site</h2>
          <p>Le site est hébergé par :</p>
          <ul className={styles.liste}>
            <li><strong>Société :</strong> <span className={styles.aCompleter}>[À COMPLÉTER — ex : Vercel Inc. / OVHcloud / Netlify]</span></li>
            <li><strong>Raison sociale :</strong> <span className={styles.aCompleter}>[À COMPLÉTER]</span></li>
            <li><strong>Adresse :</strong> <span className={styles.aCompleter}>[À COMPLÉTER]</span></li>
            <li><strong>Téléphone :</strong> <span className={styles.aCompleter}>[À COMPLÉTER]</span></li>
            <li><strong>Site web :</strong> <span className={styles.aCompleter}>[À COMPLÉTER — ex : https://vercel.com]</span></li>
          </ul>
        </div>

        {/* 4. Propriété intellectuelle */}
        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>4. Propriété intellectuelle</h2>
          <p>L'ensemble du contenu du site <strong>janotpizza.fr</strong> (textes, images, logo, graphismes, vidéos) est la propriété exclusive de Janot Pizza, sauf mentions contraires.</p>
          <p>Toute reproduction, représentation, modification ou adaptation de tout ou partie des éléments du site est interdite sans autorisation écrite préalable.</p>
          <p>La vidéo intégrée sur ce site est la propriété de la chaîne <strong>FlorianOnAir</strong> sur YouTube, intégrée dans le respect des conditions d'utilisation de la plateforme.</p>
          <p>Les photographies sont <span className={styles.aCompleter}>[À COMPLÉTER — ex : la propriété de Janot Pizza / réalisées par [nom photographe]]</span>.</p>
        </div>

        {/* 5. Données personnelles */}
        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>5. Données personnelles (RGPD)</h2>
          <p>Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification et de suppression des données vous concernant.</p>

          <h3 className={styles.sousTitre}>Données collectées</h3>
          <p>Via le formulaire de contact : nom, prénom, e-mail, téléphone et message. Ces données sont utilisées uniquement pour répondre à vos demandes et ne sont pas transmises à des tiers.</p>

          <h3 className={styles.sousTitre}>Durée de conservation</h3>
          <p>Les données sont conservées pendant <span className={styles.aCompleter}>[À COMPLÉTER — ex : 3 ans]</span> à compter de votre dernière prise de contact.</p>

          <h3 className={styles.sousTitre}>Exercer vos droits</h3>
          <p>Pour toute demande : <strong>brahim.ladjici@gmail.com</strong></p>
        </div>

        {/* 6. Cookies */}
        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>6. Cookies</h2>
          <p>Le site utilise des cookies techniques nécessaires à son fonctionnement (widget Elfsight, intégration YouTube). Ces cookies ne collectent aucune donnée personnelle à des fins publicitaires.</p>
          <p>Vous pouvez désactiver les cookies via les paramètres de votre navigateur, ce qui peut altérer certaines fonctionnalités.</p>
        </div>

        {/* 7. Responsabilité */}
        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>7. Limitation de responsabilité</h2>
          <p>Les informations présentes sur ce site (horaires, prix, ingrédients) sont données à titre indicatif et peuvent être modifiées sans préavis. Janot Pizza ne saurait être tenu responsable des dommages liés à l'utilisation du site.</p>
        </div>

        {/* 8. Droit applicable */}
        <div className={styles.bloc}>
          <h2 className={styles.blocTitre}>8. Droit applicable</h2>
          <p>Les présentes mentions légales sont soumises au droit français. En cas de litige, les tribunaux français seront seuls compétents.</p>
        </div>

        <div className={styles.footer}>
          <a href="/" className={styles.retour}>← Retour à l'accueil</a>
        </div>

      </div>
    </div>
  );
}