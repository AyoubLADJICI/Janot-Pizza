import styles from './Avis.module.css';

const AVIS = [
  {
    id: 1,
    nom: 'Karim B.',
    note: 5,
    date: 'il y a 2 semaines',
    texte: 'Franchement top ! La pizza était croustillante, bien garnie et le service ultra rapide. Je recommande les yeux fermés.',
    avatar: 'K',
  },
  {
    id: 2,
    nom: 'Sarah M.',
    note: 5,
    date: 'il y a 1 mois',
    texte: 'Le meilleur pizza truck du 93 ! La base crème fraîche avec poulet tikka, c\'est une tuerie. On revient chaque semaine.',
    avatar: 'S',
  },
  {
    id: 3,
    nom: 'Mohamed L.',
    note: 5,
    date: 'il y a 3 semaines',
    texte: 'Pizzas halal de qualité, à un bon prix. Janot est toujours souriant et généreux. L\'ambiance est top.',
    avatar: 'M',
  },
  {
    id: 4,
    nom: 'Fatou D.',
    note: 5,
    date: 'il y a 5 jours',
    texte: 'Ouvert très tard, c\'est idéal ! J\'ai commandé via le configurateur SMS, c\'est vraiment pratique et original.',
    avatar: 'F',
  },
  {
    id: 5,
    nom: 'Romain T.',
    note: 4,
    date: 'il y a 2 mois',
    texte: 'Très bonne pizza, la pâte est bien cuite et les ingrédients sont frais. On sent que c\'est fait avec passion.',
    avatar: 'R',
  },
  {
    id: 6,
    nom: 'Yasmine A.',
    note: 5,
    date: 'il y a 1 semaine',
    texte: 'Incroyable ! Depuis que j\'ai découvert Janot Pizza, je ne commande plus ailleurs. Les suppléments Boursin, un régal.',
    avatar: 'Y',
  },
];

function Etoiles({ note }) {
  return (
    <div className={styles.etoiles}>
      {[1,2,3,4,5].map((i) => (
        <span key={i} className={i <= note ? styles.etoilePleine : styles.etoileVide}>★</span>
      ))}
    </div>
  );
}

export default function Avis() {
  return (
    <section id="avis" className={`section-pad ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className="section-tag">⭐ Avis clients</span>
            <h2 className="section-titre">Ce que disent nos clients</h2>
            <p className="section-sous-titre">
              Plus de 200 avis 5 étoiles sur Google. Rejoignez la famille Janot !
            </p>
          </div>
          <div className={styles.scoreMoyen}>
            <span className={styles.scoreNote}>4.9</span>
            <Etoiles note={5} />
            <span className={styles.scoreCount}>+200 avis Google</span>
          </div>
        </div>

        <div className={styles.grille}>
          {AVIS.map((avis) => (
            <div key={avis.id} className={styles.carte}>
              <div className={styles.carteHeader}>
                <div className={styles.avatar}>{avis.avatar}</div>
                <div>
                  <div className={styles.nom}>{avis.nom}</div>
                  <div className={styles.date}>{avis.date}</div>
                </div>
                <div className={styles.googleLogo}>G</div>
              </div>
              <Etoiles note={avis.note} />
              <p className={styles.texte}>"{avis.texte}"</p>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            📝 Voir tous les avis Google
          </a>
        </div>
      </div>
    </section>
  );
}
