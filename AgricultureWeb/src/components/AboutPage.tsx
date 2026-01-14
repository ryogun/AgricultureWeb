
import React from 'react';
import VideoBanner from '../components/VideoBanner';
import Team from '../components/Team';

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '12px'}}><polyline points="20 6 9 17 4 12"/></svg>
);

const AboutPage: React.FC = () => {
  return (
    <div className="about-page">
      <style>{`
        .about-banner {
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
        .about-banner h1 {
          font-size: 4.5rem;
          color: white;
          margin-bottom: 10px;
        }
        .breadcrumb {
          font-weight: 700;
          letter-spacing: 2px;
          font-size: 0.9rem;
          opacity: 0.8;
        }

        .about-intro {
          padding: 120px 0;
        }
        .intro-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }
        .image-stack {
          position: relative;
          height: 550px;
        }
        .img-main {
          width: 80%;
          height: 450px;
          object-fit: cover;
          border-radius: 30px;
          position: absolute;
          top: 0;
          right: 0;
          z-index: 1;
        }
        .img-sub {
          width: 65%;
          height: 350px;
          object-fit: cover;
          border-radius: 30px;
          position: absolute;
          bottom: 0;
          left: 0;
          z-index: 2;
          border: 15px solid white;
        }
        .accent-box {
          position: absolute;
          top: 150px;
          left: 30px;
          width: 100px;
          height: 100px;
          background: var(--secondary);
          border-radius: 20px;
          z-index: 0;
        }

        .stats-bar {
          background: #1F1E17;
          color: white;
          padding: 40px 0;
          display: flex;
          justify-content: space-around;
          flex-wrap: wrap;
        }
        .stat-item {
          text-align: center;
          padding: 20px;
          min-width: 200px;
        }
        .stat-item span {
          display: block;
          font-weight: 800;
          font-size: 1.1rem;
          letter-spacing: 1px;
        }

        .testimonials {
          padding: 120px 0;
          background-image: url('https://www.transparenttextures.com/patterns/cubes.png');
          background-color: #fcfcfc;
        }
        .testi-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-top: 50px;
        }
        .testi-card {
          background: white;
          padding: 50px;
          border-radius: 30px;
          display: flex;
          gap: 30px;
          position: relative;
        }
        .testi-img {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
        }
        .testi-content p {
          color: var(--gray);
          font-style: italic;
          line-height: 1.8;
          margin-bottom: 20px;
        }
        .testi-info h4 { font-size: 1.2rem; }
        .testi-info span { color: var(--gray); font-size: 0.9rem; font-weight: 600; }
        .testi-icon {
          position: absolute;
          bottom: 40px;
          right: 40px;
          width: 40px;
          height: 40px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 900;
        }

        @media (max-width: 991px) {
          .intro-grid, .testi-grid { grid-template-columns: 1fr; }
          .about-banner h1 { font-size: 3rem; }
          .image-stack { height: 450px; margin-bottom: 50px; }
        }
      `}</style>

      {/* 1. Header Banner */}
      <section className="about-banner">
        <div className="breadcrumb">HOME / ABOUT</div>
        <h1>About</h1>
      </section>

      {/* 2. Overlapping About Section */}
      <section className="about-intro container">
        <div className="intro-grid">
          <div className="image-stack">
            <div className="accent-box"></div>
            <img 
              src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80" 
              className="img-main" 
              alt="Farm field" 
            />
            <img 
              src="https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?auto=format&fit=crop&w=800&q=80" 
              className="img-sub" 
              alt="Farmer" 
            />
          </div>
          <div className="content">
            <span className="handwriting">Get to Know us</span>
            <h2 style={{fontSize: '3.5rem', marginBottom: '25px'}}>The Best Agriculture Market</h2>
            <p style={{color: 'var(--primary)', fontWeight: '700', fontSize: '1.2rem', marginBottom: '20px'}}>
              There are many variations of passa of lorem available, but the majority have suffered alteration.
            </p>
            <p style={{color: 'var(--gray)', marginBottom: '30px', lineHeight: '1.8'}}>
              There are many variations of passages of lorem ipsum available but the majority have suffered alteration in some form by injected humor or random word which don't look even.
            </p>
            <ul style={{listStyle: 'none', marginBottom: '40px'}}>
              <li className="flex" style={{marginBottom: '15px', fontWeight: '700'}}><CheckIcon /> Suspendisse suscipit sagittis leo</li>
              <li className="flex" style={{marginBottom: '15px', fontWeight: '700'}}><CheckIcon /> Entum estibulum dignissim posuere</li>
              <li className="flex" style={{marginBottom: '15px', fontWeight: '700'}}><CheckIcon /> Lorem ipsum on the tend to repeat</li>
            </ul>
            <button className="btn" style={{padding: '18px 45px'}}>Discover More</button>
          </div>
        </div>
      </section>

      {/* 3. Video Banner (Reused) */}
      <VideoBanner />

      {/* 4. Stats Bar */}
      <section className="stats-bar">
        <div className="container flex-between" style={{flexWrap: 'wrap', width: '100%'}}>
          <div className="stat-item"><span>Agriculture Products</span></div>
          <div className="stat-item"><span>Projects Completed</span></div>
          <div className="stat-item"><span>Satisfied Clients</span></div>
          <div className="stat-item"><span>Experts Farmers</span></div>
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="testimonials">
        <div className="container">
          <div style={{textAlign: 'center'}}>
            <span className="handwriting">Our Testimonials</span>
            <h2 style={{fontSize: '3.5rem'}}>What They Say</h2>
          </div>
          <div className="testi-grid">
            {[
              { name: 'Bonnie Tolbet', role: 'Customer', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' },
              { name: 'Sarah Albert', role: 'Customer', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80' }
            ].map((t, i) => (
              <div key={i} className="testi-card">
                <img src={t.img} className="testi-img" alt={t.name} />
                <div className="testi-content">
                  <p>There are many variations of passage of available but the majority have suffered alteration in some form by injected humor or randomized.</p>
                  <div className="testi-info">
                    <h4>{t.name}</h4>
                    <span>{t.role}</span>
                  </div>
                </div>
                <div className="testi-icon">,,</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Team Members (Reused) */}
      <Team />
    </div>
  );
};

export default AboutPage;
