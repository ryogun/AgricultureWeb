
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container about-grid">
        <style>{`
          .about-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 60px;
            align-items: center;
          }
          @media (max-width: 991px) {
            .about-grid { grid-template-columns: 1fr; }
          }
        `}</style>
        <div className="about-image">
          <div style={{position: 'relative', width: '100%', borderRadius: '30px', overflow: 'hidden', boxShadow: 'none'}}>
            <img 
              src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80" 
              alt="Healthy farm crops" 
              style={{width: '100%', display: 'block', height: '600px', objectFit: 'cover'}}
            />
            <div style={{
              position: 'absolute', bottom: '30px', right: '30px', 
              background: 'var(--primary)', color: 'white', padding: '25px', 
              borderRadius: '20px', textAlign: 'center', boxShadow: 'none'
            }}>
              <h4 style={{fontSize: '2rem', color: 'white'}}>25+</h4>
              <p style={{fontSize: '0.9rem', fontWeight: 'bold'}}>Years Experience</p>
            </div>
          </div>
        </div>
        
        <div className="about-content">
          <span className="handwriting">Get to Know us</span>
          <h2 className="section-title">Leader in Agriculture Market</h2>
          <p style={{color: 'var(--gray)', fontSize: '1.1rem', marginBottom: '40px'}}>
            We provide the best organic solutions for your farming needs. Our commitment to quality ensures that you get the most natural and healthy products for your family and customers.
          </p>
          
          <div className="grid grid-2" style={{gap: '20px', marginBottom: '40px'}}>
            <div style={{background: 'var(--light)', padding: '25px', borderRadius: '20px'}}>
              <h4 style={{fontSize: '1.1rem', marginBottom: '10px'}}>Modern Agriculture</h4>
              <p style={{fontSize: '0.95rem', color: 'var(--gray)'}}>Using the latest sustainable farming technology.</p>
            </div>
            <div style={{background: 'var(--light)', padding: '25px', borderRadius: '20px'}}>
              <h4 style={{fontSize: '1.1rem', marginBottom: '10px'}}>Organic Products</h4>
              <p style={{fontSize: '0.95rem', color: 'var(--gray)'}}>Certified and 100% natural organic food.</p>
            </div>
          </div>

          <button className="btn">Learn More About Us</button>
        </div>
      </div>
    </section>
  );
};

export default About;
