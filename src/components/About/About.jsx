import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>Une solution conçue pour les entreprises modernes</h2>
            <p>TechVision est né de la volonté de simplifier les processus complexes tout en offrant des fonctionnalités puissantes accessibles à tous.</p>
            <p>Notre plateforme intègre les dernières avancées en intelligence artificielle et en analyse de données pour vous offrir une expérience unique.</p>
            <p>Rejoignez les milliers d'entreprises qui nous font déjà confiance et transformez votre façon de travailler.</p>
            <a href="#contact" className="btn">Essayer gratuitement</a>
          </div>
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80" alt="Équipe TechVision" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;