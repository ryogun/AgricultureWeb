
import React from 'react';

const TractorIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m10 11 11 .9c.6 0 .9.5.8 1.1l-.8 5.4c-.1.5-.6.6-1.1.6H10"/><path d="M4 11V9c0-1.1.9-2 2-2h4"/><path d="M7 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/><path d="M18 13a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/><path d="M10 15H7"/></svg>
);

const ChevronRight = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
);

const CheckCircle = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '10px'}}><polyline points="20 6 9 17 4 12"/></svg>
);

interface ServiceDetailPageProps {
  serviceId: string;
  onCategoryClick: (id: string) => void;
}

const servicesData: Record<string, any> = {
  agriculture: {
    title: 'Agriculture Products',
    breadcrumb: 'AGRICULTURE PRODUCTS',
    mainImg: 'src/components/agriculture.jpg',
    benefitsImg: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=500&q=80',
    subImg: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c12e8c?auto=format&fit=crop&w=500&q=80'
  },
  organic: {
    title: 'Organic Products',
    breadcrumb: 'ORGANIC PRODUCTS',
    mainImg: 'src/components/organic1.jpg',
    benefitsImg: 'https://images.unsplash.com/photo-1515023115689-589c33041d3c?auto=format&fit=crop&w=500&q=80',
    subImg: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80'
  },
  vegetables: {
    title: 'Fresh Vegetables',
    breadcrumb: 'FRESH VEGETABLES',
    mainImg: 'src/components/freshvagetable.jpg',
    benefitsImg: 'src/components/freshvagetable1.jpg',
    subImg: 'https://images.unsplash.com/photo-1592919016383-407399c27f3d?auto=format&fit=crop&w=500&q=80'
  },
  dairy: {
    title: 'Dairy Products',
    breadcrumb: 'DAIRY PRODUCTS',
    mainImg: 'src/components/dairy.jpg',
    benefitsImg: 'src/components/dairy1.jpg',
    subImg: 'https://images.unsplash.com/photo-1515023115689-589c33041d3c?auto=format&fit=crop&w=500&q=80'
  }
};

const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceId, onCategoryClick }) => {
  const data = servicesData[serviceId] || servicesData.agriculture;

  return (
    <div className="service-detail-page">
      <style>{`
        .sd-banner {
          height: 400px;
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
        .sd-banner h1 { font-size: 4rem; color: white; }
        .breadcrumb { font-weight: 700; font-size: 0.85rem; opacity: 0.8; letter-spacing: 1px; }

        .sd-layout {
          display: grid;
          grid-template-columns: 350px 1fr;
          gap: 50px;
          padding: 100px 0;
        }

        /* Sidebar */
        .sd-sidebar { display: flex; flex-direction: column; gap: 40px; }
        .sidebar-widget { background: #f9f8f4; padding: 40px; border-radius: 20px; }
        .sidebar-title { font-size: 1.4rem; font-weight: 800; margin-bottom: 25px; border-left: 4px solid var(--primary); padding-left: 15px; }
        
        .category-list { list-style: none; }
        .category-list li {
          padding: 15px 0;
          border-bottom: 1px solid #e4e2d9;
          cursor: pointer;
          font-weight: 700;
          transition: 0.3s;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .category-list li:hover, .category-list li.active { color: var(--primary); }
        .category-list li:last-child { border-bottom: none; }

        .help-widget {
          background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1595841696660-501cff32658a?auto=format&fit=crop&w=500&q=80');
          background-size: cover;
          padding: 60px 40px;
          border-radius: 20px;
          text-align: center;
          color: white;
        }
        .help-widget h3 { color: white; font-size: 1.8rem; margin-bottom: 15px; }
        .phone-num { font-size: 1.6rem; color: white; font-weight: 800; display: block; margin: 20px 0; }

        /* Main Content */
        .sd-main-img {
          width: 100%;
          height: 500px;
          object-fit: cover;
          border-radius: 25px;
          margin-bottom: 40px;
        }
        .icon-overlay {
          position: absolute;
          bottom: 30px;
          right: 30px;
          background: var(--secondary);
          color: white;
          width: 70px;
          height: 70px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .sd-content h2 { font-size: 2.5rem; margin-bottom: 25px; }
        .sd-content p { color: var(--gray); margin-bottom: 25px; line-height: 1.8; }

        .benefits-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin: 40px 0;
        }
        .benefits-img { width: 100%; height: 300px; object-fit: cover; border-radius: 20px; }
        .check-list { list-style: none; }
        .check-list li { margin-bottom: 12px; font-weight: 700; display: flex; align-items: center; font-size: 0.95rem; }

        .accordion-item {
          background: #f9f8f4;
          padding: 20px 30px;
          border-radius: 15px;
          margin-bottom: 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 800;
        }
        .acc-btn {
          background: var(--primary);
          color: white;
          width: 45px;
          height: 45px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 991px) {
          .sd-layout { grid-template-columns: 1fr; }
          .sd-banner h1 { font-size: 2.5rem; }
          .benefits-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="sd-banner">
        <div className="breadcrumb">HOME / {data.breadcrumb}</div>
        <h1>Services</h1>
      </section>

      <div className="container sd-layout">
        <aside className="sd-sidebar">
          <div className="sidebar-widget">
            <h4 className="sidebar-title">Categories</h4>
            <ul className="category-list">
              <li className={serviceId === 'agriculture' ? 'active' : ''} onClick={() => onCategoryClick('agriculture')}>
                Agriculture Products <ChevronRight size={14} />
              </li>
              <li className={serviceId === 'organic' ? 'active' : ''} onClick={() => onCategoryClick('organic')}>
                Organic Products <ChevronRight size={14} />
              </li>
              <li className={serviceId === 'vegetables' ? 'active' : ''} onClick={() => onCategoryClick('vegetables')}>
                Fresh Vegetables <ChevronRight size={14} />
              </li>
              <li className={serviceId === 'dairy' ? 'active' : ''} onClick={() => onCategoryClick('dairy')}>
                Dairy Products <ChevronRight size={14} />
              </li>
              <li onClick={() => onCategoryClick('agriculture')}>
                Harvest <ChevronRight size={14} />
              </li>
            </ul>
          </div>

          <div className="help-widget">
            <h3>Need Help?</h3>
            <p style={{color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem'}}>Speak with a human to filling out a form? call corporate office and we will connect you with a team member help.</p>
            <span className="phone-num">+92 (000) -9630</span>
            <button className="btn" style={{background: 'var(--secondary)', color: 'var(--dark)', width: '100%'}}>Start Shopping Now</button>
          </div>
        </aside>

        <main className="sd-content">
          <div style={{position: 'relative'}}>
            <img src={data.mainImg} alt={data.title} className="sd-main-img" />
            <div className="icon-overlay"><TractorIcon size={35} /></div>
          </div>
          
          <h2>{data.title}</h2>
          <p>Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelites port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the ndustry standard dummy text ever since the 1500s.</p>
          <p>It has survived not only five centuries. Lorem Ipsum is simply dummy text of the new design printng and type setting Ipsum take a look at our round. When an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.</p>

          <div className="benefits-grid">
            <img src={data.benefitsImg} className="benefits-img" alt="Benefits" />
            <div>
              <h3 style={{marginBottom: '15px'}}>Our Benefits</h3>
              <p style={{fontSize: '0.95rem', marginBottom: '20px'}}>It has survived not only five centuries em simply dummy text. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.</p>
              <ul className="check-list">
                <li><CheckCircle /> Nsectetur cing elit.</li>
                <li><CheckCircle /> Suspendisse suscipit sagittis leo.</li>
                <li><CheckCircle /> Entum estibulum dignissim posuere.</li>
                <li><CheckCircle /> Lorem Ipsum on the tend to repeat.</li>
              </ul>
            </div>
          </div>

          <div className="accordions">
            <div className="accordion-item">
              World's hottest destinations for vegans
              <div className="acc-btn"><ChevronRight size={18} /></div>
            </div>
            <div className="accordion-item" style={{background: 'white', border: '1px solid #eee'}}>
              <div>
                <div style={{marginBottom: '15px'}}>Let's grow naturally and live naturally</div>
                <p style={{fontSize: '0.9rem', color: 'var(--gray)', fontWeight: '400', lineHeight: '1.6'}}>Suspendisse finibus urna mauris, vitae consequat quam vel. Vestibulum leo ligula, molestie ullamcorper vulputate vitae sodales commodo nisl. Nulla facilisi. Pellentesque est metus many of some form.</p>
              </div>
              <div className="acc-btn" style={{background: '#CDDC39'}}><ChevronRight size={18} /></div>
            </div>
            <div className="accordion-item">
              Best vegetables for your healthy hair
              <div className="acc-btn" style={{background: '#CDDC39'}}><ChevronRight size={18} /></div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ServiceDetailPage;
