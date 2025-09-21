import React from 'react';
import './Footer.css';

const Footer = () => {
  const handleScrollClick = (sectionId) => {
    const section = document.querySelector(sectionId);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>TechVision</h4>
            <p>Solutions innovantes pour transformer votre entreprise et booster votre productivité.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Liens rapides</h4>
            <ul className="footer-links">
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleScrollClick('.hero'); }}>Accueil</a></li>
              <li><a href="#features" onClick={(e) => { e.preventDefault(); handleScrollClick('#features'); }}>Fonctionnalités</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); handleScrollClick('#about'); }}>À propos</a></li>
              <li><a href="#pricing" onClick={(e) => { e.preventDefault(); handleScrollClick('#pricing'); }}>Tarifs</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); handleScrollClick('#contact'); }}>Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <ul className="footer-links">
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Centre d'aide</a></li>
              <li><a href="#">Conditions d'utilisation</a></li>
              <li><a href="#">Politique de confidentialité</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Newsletter</h4>
            <p>Abonnez-vous à notre newsletter pour recevoir nos actualités et offres spéciales.</p>
            <form>
              <div className="form-group">
                <input type="email" className="form-control" placeholder="Votre email" required />
              </div>
              <button type="submit" className="btn">S'abonner</button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2023 TechVision. Tous droits réservés.</p>
        </div>
        </div>
    </footer>
  );
};

export default Footer;