import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-title">
          <h2>Ils nous font confiance</h2>
          <p>Découvrez les témoignages de nos clients satisfaits</p>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <p className="testimonial-text">"TechVision a révolutionné notre façon de travailler. Nous avons augmenté notre productivité de 40% en seulement 3 mois."</p>
            <div className="testimonial-author">
              <div className="author-image">
                <img 
                  src="https://placehold.co/100x100/4e6bff/ffffff?text=PM" 
                  alt="Pierre Martin" 
                />
              </div>
              <div className="author-info">
                <h4>Pierre Martin</h4>
                <p>Directeur Marketing, InnovTech</p>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-text">"L'interface intuitive et les fonctionnalités avancées nous ont permis de réduire nos coûts opérationnels de 25%."</p>
            <div className="testimonial-author">
              <div className="author-image">
                <img 
                  src="https://placehold.co/100x100/ff6b6b/ffffff?text=SL" 
                  alt="Sophie Leroux" 
                />
              </div>
              <div className="author-info">
                <h4>Sophie Leroux</h4>
                <p>CEO, DigitalSolutions</p>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-text">"La transition vers TechVision s'est faite en douceur et leur équipe de support est toujours disponible pour nous aider."</p>
            <div className="testimonial-author">
              <div className="author-image">
                <img 
                  src="https://placehold.co/100x100/34c759/ffffff?text=TD" 
                  alt="Thomas Dubois" 
                />
              </div>
              <div className="author-info">
                <h4>Thomas Dubois</h4>
                <p>Directeur Technique, Proxima</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;