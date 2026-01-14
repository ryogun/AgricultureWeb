
import React from 'react';

const ShareIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>
);

const Team: React.FC = () => {
  const farmers = [
    { name: 'Kevin Smith', role: 'Chief Farmer', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
    { name: 'Jessica Brown', role: 'Organic Expert', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80' },
    { name: 'David Martin', role: 'Production Manager', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80' },
  ];

  return (
    <section className="section-padding">
      <div className="container">
        <div style={{textAlign: 'center', marginBottom: '70px'}}>
          <p className="handwriting">Team Members</p>
          <h2 style={{fontSize: '3rem', fontWeight: '800'}}>Meet Our Farmers</h2>
        </div>

        <div className="grid grid-3" style={{alignItems: 'stretch'}}>
          {farmers.map((farmer, index) => (
            <div key={index} className="card" style={{
              position: 'relative', 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column',
              background: 'transparent',
              boxShadow: 'none'
            }}>
              <div className="card-img" style={{
                height: '480px', 
                borderRadius: '30px', 
                overflow: 'hidden', 
                boxShadow: 'none',
                flexShrink: 0
              }}>
                <img 
                  src={farmer.image} 
                  alt={farmer.name} 
                  style={{width: '100%', height: '100%', objectFit: 'cover'}}
                />
              </div>
              <div style={{
                position: 'relative', 
                marginTop: '-60px', 
                marginLeft: '20px', 
                marginRight: '20px', 
                background: 'white', 
                padding: '25px', 
                borderRadius: '20px', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                boxShadow: 'none',
                zIndex: 2,
                transition: 'var(--transition)'
              }}>
                <div>
                  <h4 style={{fontSize: '1.3rem', fontWeight: '800', marginBottom: '5px'}}>{farmer.name}</h4>
                  <p style={{color: 'var(--primary)', fontWeight: '700', fontSize: '0.95rem'}}>{farmer.role}</p>
                </div>
                <div style={{
                  background: 'var(--primary)', 
                  color: 'white', 
                  width: '45px', 
                  height: '45px', 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  cursor: 'pointer',
                  transition: '0.3s'
                }}>
                  <ShareIcon size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
