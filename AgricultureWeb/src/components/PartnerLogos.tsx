
import React from 'react';

const PartnerLogos: React.FC = () => {
  const logos = ['WHEAT', 'agro', 'THE FERN', 'NATURAL RICES', 'AGRIC'];

  return (
    <section style={{background: 'var(--secondary)', padding: '60px 0'}}>
      <div className="container">
        <div className="flex-center" style={{flexWrap: 'wrap', gap: '60px'}}>
          {logos.map((logo, index) => (
            <div key={index} style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              fontSize: '1.8rem', fontWeight: '800', opacity: '0.6', cursor: 'pointer'
            }}>
               <div style={{width: '35px', height: '35px', borderRadius: '50%', border: '3px solid currentColor', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px'}}>A</div>
               {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnerLogos;
