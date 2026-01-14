
import React from 'react';

const Projects: React.FC = () => {
  const projects = [
    { id: 1, title: 'Organic Solution', category: 'Agriculture' },
    { id: 2, title: 'Harvest Innovation', category: 'Farming' },
    { id: 3, title: 'Smart Irrigation', category: 'Technology' },
    { id: 4, title: 'Sustainable Dairy', category: 'Dairy' }
  ];
  
  return (
    <section className="section-padding">
      <div className="container">
        <div className="flex-between" style={{flexWrap: 'wrap', gap: '20px', marginBottom: '50px'}}>
          <div style={{maxWidth: '500px'}}>
            <span className="handwriting">Our Recent Work</span>
            <h2 className="section-title" style={{margin: 0}}>Recently Completed Projects</h2>
          </div>
          <p className="text-gray" style={{maxWidth: '500px', fontSize: '1.1rem'}}>
            We take pride in our sustainable farming projects that help local communities grow organic food using modern techniques.
          </p>
        </div>

        <div className="flex" style={{gap: '30px', overflowX: 'auto', paddingBottom: '30px', scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
          {projects.map((p) => (
            <div key={p.id} className="card" style={{minWidth: '380px', flexShrink: 0, border: 'none', boxShadow: 'none', background: 'transparent'}}>
              <div className="card-img" style={{height: '450px', borderRadius: '30px', marginBottom: '25px', boxShadow: 'none'}}>
                <img 
                    src={`https://images.unsplash.com/photo-${1500382017468 + p.id}?auto=format&fit=crop&w=800&q=80`} 
                    alt={p.title}
                    style={{width: '100%', height: '100%', objectFit: 'cover'}}
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/600/800?random=${p.id}`; }}
                />
              </div>
              <div style={{padding: '0 10px'}}>
                <span style={{color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '8px'}}>{p.category}</span>
                <h4 style={{fontSize: '1.8rem', fontWeight: '800'}}>{p.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
