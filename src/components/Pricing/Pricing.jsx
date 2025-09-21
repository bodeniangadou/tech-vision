import React from 'react';
import './Pricing.css';

const Pricing = () => {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-title">
          <h2>Des tarifs adaptés à vos besoins</h2>
          <p>Choisissez l'offre qui correspond le mieux à votre entreprise</p>
        </div>
        <div className="pricing-grid">
          <div className="pricing-card">
            <h3>Essentiel</h3>
            <div className="price">29€<span>/mois</span></div>
            <p>Parfait pour les petites entreprises</p>
            <ul className="pricing-features">
              <li><i className="fas fa-check"></i> Utilisateurs illimités</li>
              <li><i className="fas fa-check"></i> 20GB de stockage</li>
              <li><i className="fas fa-check"></i> Support prioritaire</li>
              <li><i className="fas fa-check"></i> Rapports de base</li>
              <li><i className="fas fa-times"></i> Analytics avancés</li>
            </ul>
            <a href="#contact" className="btn btn-outline">Choisir cet offre</a>
          </div>
          <div className="pricing-card featured">
            <h3>Professionnel</h3>
            <div className="price">79€<span>/mois</span></div>
            <p>Idéal pour les entreprises en croissance</p>
            <ul className="pricing-features">
              <li><i className="fas fa-check"></i> Utilisateurs illimités</li>
              <li><i className="fas fa-check"></i> 100GB de stockage</li>
              <li><i className="fas fa-check"></i> Support 24/7</li>
              <li><i className="fas fa-check"></i> Rapports avancés</li>
              <li><i className="fas fa-check"></i> Analytics avancés</li>
            </ul>
            <a href="#contact" className="btn">Choisir cet offre</a>
          </div>
          <div className="pricing-card">
            <h3>Enterprise</h3>
            <div className="price">Contactez-nous</div>
            <p>Solution sur mesure pour les grandes entreprises</p>
            <ul className="pricing-features">
              <li><i className="fas fa-check"></i> Utilisateurs illimités</li>
              <li><i className="fas fa-check"></i> Stockage illimité</li>
              <li><i className="fas fa-check"></i> Support dédié</li>
              <li><i className="fas fa-check"></i> Personnalisation avancée</li>
              <li><i className="fas fa-check"></i> Formation sur site</li>
            </ul>
            <a href="#contact" className="btn btn-outline">Contactez-nous</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;