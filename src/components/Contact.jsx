import { useState } from 'react';
import { FaFacebook, FaInstagram, FaSnapchatGhost } from 'react-icons/fa';
import styles from './Contact.module.css';

const SUJETS = [
  'Demande d\'information',
  'Commande événementielle',
  'Prise de contact',
  'Autre',
];

const champVide = () => ({
  nom: '', prenom: '', telephone: '', email: '',
  sujet: '', date: '', lieu: '', nbPersonnes: '',
  budget: '', message: '',
});

export default function Contact() {
  const [champs, setChamps] = useState(champVide());
  const [envoye, setEnvoye] = useState(false);
  const [erreur, setErreur] = useState('');

  const estEvenement = champs.sujet === 'Commande événementielle';

  const maj = (e) => setChamps((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const [envoi, setEnvoi] = useState('idle'); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!champs.nom || !champs.prenom || !champs.telephone || !champs.email || !champs.sujet || !champs.message) {
      setErreur('Merci de remplir tous les champs obligatoires.');
      return;
    }
    setErreur('');
    setEnvoi('loading');

    try {
      const res = await fetch('https://formspree.io/f/xlgojegj', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          nom:        champs.nom,
          prenom:     champs.prenom,
          telephone:  champs.telephone,
          email:      champs.email,
          sujet:      champs.sujet,
          date:       champs.date,
          lieu:       champs.lieu,
          nbPersonnes: champs.nbPersonnes,
          budget:     champs.budget,
          message:    champs.message,
        }),
      });

      if (res.ok) {
        setEnvoi('idle');
        setEnvoye(true);
        setChamps(champVide());
      } else {
        setEnvoi('error');
        setErreur("Une erreur s'est produite. Veuillez réessayer ou nous appeler directement.");
      }
    } catch {
      setEnvoi('error');
      setErreur("Impossible d'envoyer le message. Vérifiez votre connexion.");
    }
  };

  return (
    <section id="contact" className={`section-pad ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          {/* Intro */}
          <div className={styles.intro}>
            <span className="section-tag">✉️ Contact</span>
            <h2 className="section-titre">On vous répond vite</h2>
            <p className="section-sous-titre">
              Demande d'information, événement, devis… Écrivez-nous, on revient vers vous rapidement.
            </p>

            <div className={styles.cardsContact}>
              <a href="tel:0621000406" className={styles.cardContact}>
                <span className={styles.cardIco}>📱</span>
                <div>
                  <strong>Téléphone</strong>
                  <span>06 21 00 04 06</span>
                </div>
              </a>
              <a href="mailto:brahim.ladjici@gmail.com" className={styles.cardContact}>
                <span className={styles.cardIco}>✉️</span>
                <div>
                  <strong>E-mail</strong>
                  <span>brahim.ladjici@gmail.com</span>
                </div>
              </a>
              <a href="https://www.facebook.com/janotpizza" target="_blank" rel="noopener noreferrer" className={styles.cardContact}>
                <span className={styles.cardIco}>
                  <FaFacebook size={22} color="#1877F2" />
                </span>
                <div>
                  <strong>Facebook</strong>
                  <span>Janot Pizza</span>
                </div>
              </a>
              <a href="https://www.instagram.com/janotpizza" target="_blank" rel="noopener noreferrer" className={styles.cardContact}>
                <span className={styles.cardIco}>
                  <FaInstagram size={22} color="#E1306C" />
                </span>
                <div>
                  <strong>Instagram</strong>
                  <span>@janotpizza</span>
                </div>
              </a>
              <a href="https://www.snapchat.com/add/janotpizza" target="_blank" rel="noopener noreferrer" className={styles.cardContact}>
                <span className={styles.cardIco}>
                  <FaSnapchatGhost size={22} color="#FFFC00" />
                </span>
                <div>
                  <strong>Snapchat</strong>
                  <span>@janotpizza</span>
                </div>
              </a>
            </div>
          </div>

          {/* Formulaire */}
          <div className={styles.formWrapper}>
            {envoye ? (
              <div className={styles.succes}>
                <span className={styles.succesIco}>✅</span>
                <h3>Message envoyé !</h3>
                <p>Merci pour votre message. Nous vous répondrons dans les plus brefs délais.</p>
                <button
                  className="btn-primary"
                  onClick={() => setEnvoye(false)}
                  type="button"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                {/* Ligne 1 */}
                <div className={styles.ligne2}>
                  <div className={styles.champ}>
                    <label className={styles.label}>Nom <span className={styles.req}>*</span></label>
                    <input
                      name="nom"
                      className={styles.input}
                      value={champs.nom}
                      onChange={maj}
                      placeholder="Dupont"
                      required
                    />
                  </div>
                  <div className={styles.champ}>
                    <label className={styles.label}>Prénom <span className={styles.req}>*</span></label>
                    <input
                      name="prenom"
                      className={styles.input}
                      value={champs.prenom}
                      onChange={maj}
                      placeholder="Karim"
                      required
                    />
                  </div>
                </div>

                {/* Ligne 2 */}
                <div className={styles.ligne2}>
                  <div className={styles.champ}>
                    <label className={styles.label}>Téléphone <span className={styles.req}>*</span></label>
                    <input
                      name="telephone"
                      type="tel"
                      className={styles.input}
                      value={champs.telephone}
                      onChange={maj}
                      placeholder="06 xx xx xx xx"
                      required
                    />
                  </div>
                  <div className={styles.champ}>
                    <label className={styles.label}>E-mail <span className={styles.req}>*</span></label>
                    <input
                      name="email"
                      type="email"
                      className={styles.input}
                      value={champs.email}
                      onChange={maj}
                      placeholder="exemple@mail.com"
                      required
                    />
                  </div>
                </div>

                {/* Sujet */}
                <div className={styles.champ}>
                  <label className={styles.label}>Sujet <span className={styles.req}>*</span></label>
                  <select name="sujet" className={styles.input} value={champs.sujet} onChange={maj} required>
                    <option value="">Choisir un sujet</option>
                    {SUJETS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Champs événement */}
                {estEvenement && (
                  <>
                    <div className={styles.ligne2}>
                      <div className={styles.champ}>
                        <label className={styles.label}>Date de l'événement</label>
                        <input
                          name="date"
                          type="date"
                          className={styles.input}
                          value={champs.date}
                          onChange={maj}
                        />
                      </div>
                      <div className={styles.champ}>
                        <label className={styles.label}>Lieu</label>
                        <input
                          name="lieu"
                          className={styles.input}
                          value={champs.lieu}
                          onChange={maj}
                          placeholder="Ville / salle"
                        />
                      </div>
                    </div>
                    <div className={styles.ligne2}>
                      <div className={styles.champ}>
                        <label className={styles.label}>Nombre de personnes</label>
                        <input
                          name="nbPersonnes"
                          type="number"
                          min="1"
                          className={styles.input}
                          value={champs.nbPersonnes}
                          onChange={maj}
                          placeholder="50"
                        />
                      </div>
                      <div className={styles.champ}>
                        <label className={styles.label}>Budget approximatif</label>
                        <input
                          name="budget"
                          className={styles.input}
                          value={champs.budget}
                          onChange={maj}
                          placeholder="ex : 500€"
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* Message */}
                <div className={styles.champ}>
                  <label className={styles.label}>Message <span className={styles.req}>*</span></label>
                  <textarea
                    name="message"
                    className={`${styles.input} ${styles.textarea}`}
                    value={champs.message}
                    onChange={maj}
                    placeholder="Votre message..."
                    rows={5}
                    required
                  />
                </div>

                {erreur && <p className={styles.erreur}>{erreur}</p>}

                <button
                  className="btn-primary"
                  type="submit"
                  disabled={envoi === 'loading'}
                  style={{ width: '100%', justifyContent: 'center', padding: '14px', opacity: envoi === 'loading' ? .6 : 1 }}
                >
                  {envoi === 'loading' ? '⏳ Envoi en cours…' : '📨 Envoyer le message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}