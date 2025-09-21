import React from 'react';
import './CTA.css';

const CTA = () => {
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
    <section className="cta">
      <div className="container">
        <h2>Prêt à transformer votre entreprise ?</h2>
        <p>Rejoignez les milliers d'entreprises qui utilisent déjà TechVision et constatez par vous-même la différence.</p>
        <button className="btn btn-secondary" onClick={() => handleScrollClick('#contact')}>Commencer gratuitement</button>
      </div>
    </section>
  );
};

export default CTA;