import React from 'react';
import './Features.css';

const Features = () => {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-title">
          <h2>Fonctionnalités puissantes</h2>
          <p>Découvrez les outils innovants qui transformeront votre façon de travailler</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/3135/3135754.png" 
                alt="Analyses avancées" 
                onError={(e) => {
                  e.target.src = 'https://placehold.co/100x100/4e6bff/ffffff?text=📊';
                }}
              />
            </div>
            <h3>Analyses avancées</h3>
            <p>Obtenez des insights précieux grâce à nos tableaux de bord personnalisables et nos rapports détaillés.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" 
                alt="Automatisation intelligente" 
                onError={(e) => {
                  e.target.src = 'https://placehold.co/100x100/4e6bff/ffffff?text=🤖';
                }}
              />
            </div>
            <h3>Automatisation intelligente</h3>
            <p>Automatisez vos processus répétitifs et concentrez-vous sur ce qui compte vraiment pour votre business.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/1006/1006771.png" 
                alt="Sécurité de pointe" 
                onError={(e) => {
                  e.target.src = 'https://placehold.co/100x100/4e6bff/ffffff?text=🔒';
                }}
              />
            </div>
            <h3>Sécurité de pointe</h3>
            <p>Protégez vos données avec notre système de sécurité multi-couches et nos protocoles de chiffrement avancés.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;