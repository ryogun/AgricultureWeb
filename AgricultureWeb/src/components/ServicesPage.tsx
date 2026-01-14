
import React from 'react';

const TractorIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m10 11 11 .9c.6 0 .9.5.8 1.1l-.8 5.4c-.1.5-.6.6-1.1.6H10"/><path d="M4 11V9c0-1.1.9-2 2-2h4"/><path d="M7 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/><path d="M18 13a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/><path d="M10 15H7"/></svg>
);

export interface ServicesPageProps {
  onServiceClick: (id: string) => void;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ onServiceClick }) => {
  return (
    <div className="services-page">
      <style>{`
        .services-banner {
          height: 450px;
          background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=80');
          background-size: cover;
          background-position: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: white;
          text-align: center;
        }
        .services-banner h1 { font-size: 4.5rem; color: white; margin-bottom: 10px; }
        .breadcrumb { font-weight: 700; letter-spacing: 2px; font-size: 0.9rem; opacity: 0.8; }

        .service-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 25px;
          padding: 100px 0;
        }
        .s-card {
          text-align: center;
          cursor: pointer;
        }
        .s-card-img-wrap {
          position: relative;
          height: 320px;
          margin-bottom: 30px;
          border-radius: 15px;
          overflow: hidden;
        }
        .s-card-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .s-card:hover .s-card-img-wrap img {
          transform: scale(1.1);
        }
        .s-icon-box {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--secondary);
          color: white;
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
        }
        .s-read-more {
          position: absolute;
          bottom: 0;
          right: 0;
          background: var(--primary);
          color: white;
          padding: 8px 15px;
          font-size: 0.75rem;
          font-weight: 800;
          text-decoration: none;
          border-top-left-radius: 10px;
        }
        .s-card h3 { font-size: 1.4rem; font-weight: 800; margin-top: 10px; }

        .logos-section {
          background: #f9f8f4;
          padding: 60px 0;
          border-top: 1px solid #eee;
          border-bottom: 1px solid #eee;
        }
        .logo-item {
          opacity: 0.4;
          font-weight: 900;
          font-size: 1.5rem;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .promo-video-section {
          position: relative;
          padding: 120px 0 250px;
          background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1592919016383-407399c27f3d?auto=format&fit=crop&w=1600&q=80');
          background-size: cover;
          background-position: center;
          color: white;
        }
        .promo-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
        }
        .play-btn-wrap {
          display: flex;
          align-items: center;
          gap: 20px;
          justify-content: flex-end;
        }
        .play-circle {
          width: 80px;
          height: 80px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
        }
        
        .floating-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          position: absolute;
          bottom: -100px;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 1280px;
          padding: 0 20px;
        }
        .f-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          color: var(--dark);
        }
        .f-card-header {
          padding: 20px;
          text-align: center;
          font-weight: 800;
        }
        .f-card img {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .healthy-food {
          padding: 220px 0 120px;
        }
        .healthy-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 80px;
          align-items: center;
        }
        .healthy-img {
          width: 100%;
          height: 600px;
          object-fit: cover;
          border-radius: 300px 300px 0 300px;
        }
        .feature-boxes {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 40px;
        }
        .feature-box {
          padding: 30px 20px;
          border-radius: 15px;
          color: white;
          text-align: center;
          font-weight: 700;
        }

        .green-bar {
          background: var(--primary);
          padding: 50px 0;
          color: white;
        }

        @media (max-width: 991px) {
          .service-grid, .promo-grid, .floating-cards, .healthy-grid, .feature-boxes {
            grid-template-columns: 1fr;
          }
          .floating-cards { position: relative; bottom: 0; transform: none; left: 0; margin-top: 50px; }
          .healthy-food { padding: 100px 0; }
        }
      `}</style>

      <section className="services-banner">
        <div className="breadcrumb">HOME / SERVICES</div>
        <h1>Services</h1>
      </section>

      <div className="container">
        <div className="service-grid">
          {[
            { id: 'agriculture', title: 'Agriculture Products', img: 'src/components/agriculture.jpg' },
            { id: 'organic', title: 'Organic Products', img: 'src/components/organic1.jpg' },
            { id: 'vegetables', title: 'Fresh Vegetables', img: 'src/components/freshvagetable.jpg' },
            { id: 'dairy', title: 'Dairy Products', img: 'src/components/dairy.jpg' }
          ].map((s, i) => (
            <div key={i} className="s-card" onClick={() => onServiceClick(s.id)}>
              <div className="s-card-img-wrap">
                <img src={s.img} alt={s.title} />
                <div className="s-icon-box"><TractorIcon /></div>
                <div className="s-read-more">Read More</div>
              </div>
              <h3>{s.title}</h3>
            </div>
          ))}
        </div>
      </div>

      <section className="logos-section">
        <div className="container flex-between" style={{flexWrap: 'wrap', gap: '40px'}}>
          <div className="logo-item">WHEAT</div>
          <div className="logo-item">agro</div>
          <div className="logo-item">THE FERN</div>
          <div className="logo-item">NATURAL RICES</div>
          <div className="logo-item">AGRIC</div>
        </div>
      </section>

      <section className="promo-video-section">
        <div className="container">
          <div className="promo-grid">
            <h2 style={{fontSize: '3.8rem', fontWeight: '800', lineHeight: '1.1'}}>
              Agriculture Matters to the Future of Development
            </h2>
            <div className="play-btn-wrap">
               <span className="handwriting" style={{fontSize: '1.5rem', marginBottom: 0}}>Watch our video</span>
               <div className="play-circle">
                 <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
               </div>
            </div>
          </div>
        </div>

        <div className="floating-cards">
          {[
            { title: 'Quality Standards', img: 'src/components/qualitystandard.jpg' },
            { title: 'Organic Farming', img: 'src/components/organicfarming.jpg' },
            { title: 'Agriculture Products', img: ' src/components/agriculture.jpg' }
          ].map((f, i) => (
            <div key={i} className="f-card">
              <div className="f-card-header">{f.title}</div>
              <img src={f.img} alt={f.title} />
            </div>
          ))}
        </div>
      </section>

      <section className="healthy-food container">
        <div className="healthy-grid">
          <img src="src/components/healthyfood.jpg" className="healthy-img" alt="Farmer" />
          <div className="content">
            <span className="handwriting">What We Do</span>
            <h2 style={{fontSize: '3.5rem', marginBottom: '25px'}}>Healthy Food for Good Growth</h2>
            <p style={{color: 'var(--gray)', marginBottom: '20px', lineHeight: '1.8'}}>
              Lorem ipsum dolor sit amet nsectetur cing elit. Suspe ndisse suscipit sagittis leo sit met entum estibu dignissim posuere cubilia durae. Leo sit met entum cubilia crae onec.
            </p>
            <p style={{color: 'var(--gray)', marginBottom: '40px', lineHeight: '1.8'}}>
              Lorem ipsum dolor sit amet adipiscing elit. Nulla placerat posuere dui. Pellentesque venenatis sem non lacus ac auctor.
            </p>
            
            <div className="feature-boxes">
              <div className="feature-box" style={{background: 'var(--primary)'}}>
                Harvesting
              </div>
              <div className="feature-box" style={{background: '#88C442'}}>
                Maintenance
              </div>
              <div className="feature-box" style={{background: 'var(--secondary)'}}>
                Fencing
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="green-bar">
        <div className="container flex-between" style={{flexWrap: 'wrap', gap: '30px'}}>
           <div style={{maxWidth: '800px'}}>
             <span className="handwriting" style={{color: '#F7C35F', fontSize: '1.4rem'}}>Agriculture Market Leaders</span>
             <h3 style={{fontSize: '2.5rem', color: 'white'}}>We're popular in agriculture market globally</h3>
           </div>
           <button className="btn" style={{background: '#F7C35F', color: 'var(--dark)'}}>Discover More</button>
        </div>
      </section>

    </div>
  );
};

export default ServicesPage;
