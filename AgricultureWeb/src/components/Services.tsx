
import React from 'react';

const TractorIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m10 11 11 .9c.6 0 .9.5.8 1.1l-.8 5.4c-.1.5-.6.6-1.1.6H10"/><path d="M4 11V9c0-1.1.9-2 2-2h4"/><path d="M7 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/><path d="M18 13a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/><path d="M10 15H7"/></svg>
);
const SproutIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5 8-6.4 8-12"/><path d="M13 6.17a2 2 0 0 1 4 0 2 2 0 0 1-4 0z"/><path d="m13 10-3-3"/><path d="M14 20c-5.5-2.5-8-6.4-8-12"/><path d="M7 6.17a2 2 0 0 1 4 0 2 2 0 0 1-4 0z"/><path d="m11 10 3-3"/></svg>
);
const MilkIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2h8"/><path d="M9 2v2.71a2 2 0 0 1-.58 1.42L6 8.54a2 2 0 0 0-.58 1.42V20a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V9.96a2 2 0 0 0-.58-1.42l-2.42-2.41A2 2 0 0 1 15 4.71V2"/><path d="M6 12h12"/></svg>
);

interface ServicesProps {
  onServiceClick: (id: string) => void;
}

const Services: React.FC<ServicesProps> = ({ onServiceClick }) => {
  const services = [
    {
      id: 'agriculture',
      title: 'Agriculture Products',
      icon: <TractorIcon />,
      image: 'src/components/agriculture.jpg',
      description: 'Lorem ipsum is simply free available. Aenean leo quam. Pellentesque semornare vestibulum.'
    },
    {
      id: 'organic',
      title: 'Organic Products',
      icon: <SproutIcon />,
      image: 'src/components/organic1.jpg',
      description: 'Lorem ipsum is simply free available. Aenean leo quam. Pellentesque semornare vestibulum.'
    },
    {
      id: 'dairy',
      title: 'Dairy Products',
      icon: <MilkIcon />,
      image: 'src/components/dairy.jpg',
      description: 'Lorem ipsum is simply free available. Aenean leo quam. Pellentesque semornare vestibulum.'
    }
  ];

  return (
    <section className="section-padding" style={{background: '#F9F8F4'}}>
      <style>{`
        .services-header {
          text-align: center;
          margin-bottom: 70px;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        .service-card {
          background: white;
          border-radius: 30px;
          overflow: hidden;
          transition: var(--transition);
          cursor: pointer;
          position: relative;
          display: flex;
          flex-direction: column;
        }
        .service-card:hover {
          transform: translateY(-10px);
        }
        .service-img-container {
          width: 100%;
          height: 280px;
          overflow: hidden;
          position: relative;
        }
        .service-img-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .service-card:hover .service-img-container img {
          transform: scale(1.1);
        }
        .service-icon-box {
          background: var(--primary);
          color: white;
          width: 70px;
          height: 70px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: absolute;
          top: 245px; /* Sesuaikan agar pas di tengah garis potong */
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
          box-shadow: 0 10px 20px rgba(75, 175, 71, 0.2);
          transition: 0.3s;
        }
        .service-card:hover .service-icon-box {
          background: var(--dark);
        }
        .service-body {
          padding: 60px 30px 40px;
          text-align: center;
          flex-grow: 1;
        }
        .service-body h3 {
          font-size: 1.6rem;
          font-weight: 800;
          margin-bottom: 15px;
          transition: 0.3s;
        }
        .service-card:hover h3 {
          color: var(--primary);
        }
        .service-body p {
          color: var(--gray);
          line-height: 1.7;
          font-size: 1rem;
          margin-bottom: 25px;
        }
        .read-more-link {
          color: var(--primary);
          font-weight: 800;
          text-transform: uppercase;
          font-size: 0.85rem;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        @media (max-width: 991px) {
          .services-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 767px) {
          .services-grid { grid-template-columns: 1fr; }
          .service-body { padding: 50px 20px 35px; }
        }
      `}</style>

      <div className="container">
        <div className="services-header">
          <span className="handwriting">Our Services</span>
          <h2 className="section-title">What We Offer</h2>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card" 
              onClick={() => onServiceClick(service.id)}
            >
              <div className="service-img-container">
                <img src={service.image} alt={service.title} />
              </div>
              <div className="service-icon-box">
                {service.icon}
              </div>
              <div className="service-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="read-more-link">
                  Read More <span>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
