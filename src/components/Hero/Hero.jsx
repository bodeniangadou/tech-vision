import React from 'react';
import './Hero.css';

const Hero = () => {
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
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Transformez votre entreprise avec nos solutions innovantes</h1>
            <p>Découvrez comment notre plateforme peut booster votre productivité, optimiser vos processus et accélérer votre croissance.</p>
            <div className="hero-buttons">
              <button className="btn" onClick={() => handleScrollClick('#contact')}>Commencer gratuitement</button>
              <button className="btn btn-outline" onClick={() => handleScrollClick('#about')}>En savoir plus</button>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80" 
              alt="Dashboard TechVision" 
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;