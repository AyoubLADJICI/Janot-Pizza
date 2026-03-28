import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const LIENS = [
  { href: '#configurateur', label: 'Commander' },
  { href: '#horaires',      label: 'Horaires' },
  { href: '#avis',          label: 'Avis' },
  { href: '#faq',           label: 'FAQ' },
  { href: '#contact',       label: 'Contact' },
];

export default function Navbar({ onOuvrirPanier, nbArticles, total }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo */}
        <a href="#accueil" className={styles.logo}>
          <span className={styles.logoIcone}>🍕</span>
          <span className={styles.logoTexte}>Janot<strong>Pizza</strong></span>
        </a>

        {/* Liens desktop */}
        <ul className={styles.liens}>
          {LIENS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={styles.lien}>{l.label}</a>
            </li>
          ))}
        </ul>

        {/* Bouton panier dans la navbar */}
        <button
          className={styles.panierBtn}
          onClick={onOuvrirPanier}
          type="button"
          aria-label="Voir mon panier"
        >
          <span className={styles.panierIco}>🛒</span>
          {nbArticles > 0 && (
            <span className={styles.panierBadge}>{nbArticles}</span>
          )}
          <span className={styles.panierTotal}>{total}€</span>
        </button>

        {/* Burger mobile */}
        <button
          className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {LIENS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={styles.mobileLien}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <button
            className={`btn-primary ${styles.mobilePanierBtn}`}
            onClick={() => { setMenuOpen(false); onOuvrirPanier(); }}
            type="button"
          >
            🛒 Mon panier · {total}€
          </button>
        </div>
      )}
    </nav>
  );
}