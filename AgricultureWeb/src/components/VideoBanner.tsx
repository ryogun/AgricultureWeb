
import React from 'react';

const PlayIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
);

const VideoBanner: React.FC = () => {
  return (
    <section className="section-padding" style={{
      position: 'relative',
      background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1600&q=80")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      height: '500px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      color: 'white'
    }}>
      <div className="container">
        <div style={{
          width: '100px', 
          height: '100px', 
          background: 'white', 
          color: 'var(--primary)', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          margin: '0 auto 40px',
          cursor: 'pointer',
          boxShadow: 'none'
        }}>
          <PlayIcon />
        </div>
        <h2 style={{fontSize: '3rem', maxWidth: '800px', margin: '0 auto'}}>
          ECO-Friendly Products can be Made from Scratch
        </h2>
      </div>
    </section>
  );
};

export default VideoBanner;
