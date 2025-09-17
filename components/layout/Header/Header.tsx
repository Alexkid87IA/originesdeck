'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className="container">
        <nav className={styles.nav}>
          <Link href="/" className={styles.logo}>
            Origines Media
          </Link>
          
          <div className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ''}`}>
            <Link href="/" className={styles.link}>Accueil</Link>
            <Link href="/deck" className={styles.link}>Investment Deck</Link>
            <Link href="/about" className={styles.link}>À propos</Link>
            <Link href="/contact" className={styles.link}>Contact</Link>
            <Link href="/legal" className={styles.link}>Mentions légales</Link>
          </div>

          <button 
            className={styles.menuToggle}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </div>
    </header>
  );
}