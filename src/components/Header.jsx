import { useState } from "react";
import logo from "../assets/logo_black.svg";
import styles from "./Header.module.css";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={styles.header}>
      <div className={styles['header-brand']}>
        <img src={logo} alt="Tu Office Logo" className={styles['logo-icon']}/>
        <h1>Tu Office</h1>
      </div>

      <button 
        className={`${styles.hamburger} ${isMenuOpen ? styles.active : ""}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={`${styles.nav} ${isMenuOpen ? styles.active : ""}`}>
        <ul>
          <li onClick={() => setIsMenuOpen(false)}>Espacios</li>
          <li onClick={() => setIsMenuOpen(false)}>Reservas</li>
          <li onClick={() => setIsMenuOpen(false)}>Contacto</li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;