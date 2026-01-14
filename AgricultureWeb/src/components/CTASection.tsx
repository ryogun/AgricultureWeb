
import React from 'react';

const FeatureIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
  </svg>
);

const CTASection: React.FC = () => {
  return (
    <section className="section-padding" style={{ paddingBottom: '120px' }}>
      <div className="container">
        <div className="cta-card">
          <style>{`
            .cta-card {
              background: var(--primary);
              border-radius: 50px;
              display: grid;
              grid-template-columns: 1.2fr 0.8fr;
              overflow: hidden;
              position: relative;
              min-height: 500px;
              box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
            }
            .cta-content {
              padding: 80px;
              color: white;
              position: relative;
              z-index: 2;
              display: flex;
              flex-direction: column;
              justify-content: center;
            }
            .cta-image-side {
              background: #F9F8F4;
              display: flex;
              align-items: center;
              justify-content: center;
              position: relative;
              overflow: hidden;
            }
            .featured-circle-img {
              width: 400px;
              height: 400px;
              border-radius: 50%;
              object-fit: cover;
              border: 15px solid white;
              position: relative;
              z-index: 2;
              box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            }
            .blob {
              position: absolute;
              border-radius: 50%;
              z-index: 1;
            }
            .blob-1 {
              width: 300px;
              height: 300px;
              background: rgba(75, 175, 71, 0.08);
              top: -50px;
              right: -50px;
            }
            .blob-2 {
              width: 250px;
              height: 250px;
              background: rgba(247, 195, 95, 0.1);
              bottom: -30px;
              left: -30px;
            }
            .cta-features {
              display: flex;
              gap: 30px;
              margin-top: 40px;
            }
            .feature-item {
              display: flex;
              flex-direction: column;
              align-items: flex-start;
              gap: 10px;
            }
            .feature-icon-wrap {
              width: 50px;
              height: 50px;
              background: rgba(255, 255, 255, 0.2);
              border-radius: 12px;
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .feature-label {
              font-weight: 700;
              font-size: 0.9rem;
              text-transform: uppercase;
              letter-spacing: 1px;
            }
            @media (max-width: 1100px) {
              .cta-card { grid-template-columns: 1fr; }
              .cta-content { padding: 60px 40px; text-align: center; align-items: center; }
              .cta-features { justify-content: center; }
              .cta-image-side { height: 450px; padding: 40px; }
              .featured-circle-img { width: 300px; height: 300px; }
            }
            @media (max-width: 600px) {
              .cta-features { flex-direction: column; gap: 20px; }
              .feature-item { align-items: center; }
              .cta-content h2 { font-size: 2.5rem; }
            }
          `}</style>

          <div className="cta-content">
            <span className="handwriting" style={{ color: 'var(--secondary)', marginBottom: '10px' }}>
              We're Leader in Agriculture
            </span>
            <h2 style={{ color: 'white', fontSize: '3.5rem', marginBottom: '25px', lineHeight: '1.1' }}>
              Built the best agriculture market
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.1rem', marginBottom: '35px', maxWidth: '600px' }}>
              We are dedicated to providing the highest quality organic products through sustainable farming practices that respect nature and our community.
            </p>
            
            <div className="cta-features">
              <div className="feature-item">
                <div className="feature-icon-wrap"><FeatureIcon /></div>
                <span className="feature-label">Healthy Food</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon-wrap"><FeatureIcon /></div>
                <span className="feature-label">Organic Goods</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon-wrap"><FeatureIcon /></div>
                <span className="feature-label">Fresh Harvest</span>
              </div>
            </div>
          </div>

          <div className="cta-image-side">
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" 
              alt="Fresh Organic Vegetables" 
              className="featured-circle-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
