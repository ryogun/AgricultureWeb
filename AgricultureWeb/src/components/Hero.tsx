
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="flex-column flex-center" style={{ width: '100%' }}>
          <span className="handwriting animate-up" style={{ animationDelay: '0.1s' }}>
            Welcome to Agrios
          </span>
          <h1 className="animate-up" style={{ animationDelay: '0.3s' }}>
            For Lovers of <span style={{color: 'var(--primary)'}}>Healthy</span><br />
            Organic Food
          </h1>
          <p className="animate-up" style={{ 
            animationDelay: '0.5s', 
            fontSize: 'clamp(1rem, 2vw, 1.2rem)', 
            maxWidth: '750px', 
            marginBottom: '40px',
            opacity: '0.9',
            marginRight: 'auto',
            marginLeft: 'auto'
          }}>
            We provide high-quality organic products directly from our sustainable farms to ensure your health and satisfaction.
          </p>
          <div className="animate-up" style={{ animationDelay: '0.7s' }}>
            <button className="btn">Discover More</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
