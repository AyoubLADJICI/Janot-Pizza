import { useState } from 'react';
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!champs.nom || !champs.email || !champs.message) {
      setErreur('Merci de remplir les champs obligatoires (nom, e-mail, message).');
      return;
    }
    setErreur('');
    // Ici on simule l'envoi — à connecter à un backend / Formspree / EmailJS
    console.log('Formulaire envoyé :', champs);
    setEnvoye(true);
    setChamps(champVide());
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
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className={styles.cardContact}>
                <span className={styles.cardIco}>📘</span>
                <div>
                  <strong>Facebook</strong>
                  <span>Janot Pizza</span>
                </div>
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className={styles.cardContact}>
                <span className={styles.cardIco}>📸</span>
                <div>
                  <strong>Instagram</strong>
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
                    />
                  </div>
                  <div className={styles.champ}>
                    <label className={styles.label}>Prénom</label>
                    <input
                      name="prenom"
                      className={styles.input}
                      value={champs.prenom}
                      onChange={maj}
                      placeholder="Marie"
                    />
                  </div>
                </div>

                {/* Ligne 2 */}
                <div className={styles.ligne2}>
                  <div className={styles.champ}>
                    <label className={styles.label}>Téléphone</label>
                    <input
                      name="telephone"
                      type="tel"
                      className={styles.input}
                      value={champs.telephone}
                      onChange={maj}
                      placeholder="06 xx xx xx xx"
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
                    />
                  </div>
                </div>

                {/* Sujet */}
                <div className={styles.champ}>
                  <label className={styles.label}>Sujet</label>
                  <select name="sujet" className={styles.input} value={champs.sujet} onChange={maj}>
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
                  />
                </div>

                {erreur && <p className={styles.erreur}>{erreur}</p>}

                <button className="btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                  📨 Envoyer le message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
