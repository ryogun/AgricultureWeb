
import React from 'react';

interface ProjectDetailPageProps {
  projectId: string;
  onProjectClick: (id: string) => void;
}

const TwitterIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
);
const FacebookIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
);
const PinterestIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.965 1.406-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.261 7.929-7.261 4.164 0 7.398 2.967 7.398 6.93 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.622 0 12-5.378 12-12s-5.378-12-12-12z"/></svg>
);
const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.584-.071 4.85c-.055 1.17-.249 1.805-.415 2.227-.217.562-.477.96-.896 1.382-.42.419-.819.679-1.381.896-.422.164-1.057.36-2.227.413-1.266.057-1.646.07-4.85.07s-3.584-.015-4.85-.071c-1.17-.055-1.805-.249-2.227-.415-.562-.217-.96-.477-1.382-.896-.419-.42-.679-.819-.896-1.381-.164-.422-.36-1.057-.413-2.227-.057-1.266-.07-1.646-.07-4.85s.015-3.584.071-4.85c.055-1.17.249-1.805.415-2.227.217-.562.477-.96.896-1.382.42-.419.819-.679 1.381-.896.422-.164 1.057-.36 2.227-.413 1.266-.057 1.646-.07 4.85-.07zM12 5.837a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
);

const projectsData: Record<string, any> = {
  'easy-harvesting': {
    title: 'Easy Harvesting',
    breadcrumb: 'EASY HARVESTING',
    mainImg: 'src/components/easy harvesting.jpg',
    service: 'Agriculture',
    farmer: 'Mike Hardson',
    duration: '4.5 Months',
    location: 'Broklyn, New York'
  },
  'agriculture-farming': {
    title: 'Agriculture Farming',
    breadcrumb: 'AGRICULTURE FARMING',
    mainImg: 'src/components/agriculture.jpg',
    service: 'Farming',
    farmer: 'Kevin Smith',
    duration: '6 Months',
    location: 'Austin, Texas'
  },
  'ecological-farming': {
    title: 'Ecological Farming',
    breadcrumb: 'ECOLOGICAL FARMING',
    mainImg: 'src/components/ecologicalfarming.jpg',
    service: 'Organic',
    farmer: 'Jessica Brown',
    duration: '3 Months',
    location: 'Portland, Oregon'
  },
  'organic-solutions': {
    title: 'Organic Solutions',
    breadcrumb: 'ORGANIC SOLUTIONS',
    mainImg: 'src/components/organicsolution.jpg',
    service: 'Consulting',
    farmer: 'David Martin',
    duration: '5 Months',
    location: 'Chicago, Illinois'
  },
  'fresh-products': {
    title: 'Fresh Products',
    breadcrumb: 'FRESH PRODUCTS',
    mainImg: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    service: 'Distribution',
    farmer: 'Sarah Albert',
    duration: '12 Months',
    location: 'Seattle, Washington'
  },
  'healthy-food': {
    title: 'Healthy Food',
    breadcrumb: 'HEALTHY FOOD',
    mainImg: 'src/components/healthyfood.jpg',
    service: 'Retail',
    farmer: 'Bonnie Tolbet',
    duration: '8 Months',
    location: 'Miami, Florida'
  }
};

const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ projectId, onProjectClick }) => {
  const data = projectsData[projectId] || projectsData['easy-harvesting'];
  
  const similarProjects = [
    { id: 'agriculture-farming', title: 'Agriculture Farming', img: 'src/components/agriculture.jpg' },
    { id: 'ecological-farming', title: 'Ecological Farming', img: 'src/components/ecologicalfarming.jpg' },
    { id: 'organic-solutions', title: 'Organic Solutions', img: 'src/components/organicsolution.jpg' },
    { id: 'fresh-products', title: 'Fresh Products', img: 'src/components/freshvagetable.jpg' }
  ];

  return (
    <div className="project-detail-page">
      <style>{`
        .pd-banner {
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
        .pd-banner h1 { font-size: 4rem; color: white; font-weight: 800; }
        .breadcrumb { font-weight: 700; font-size: 0.85rem; opacity: 0.8; letter-spacing: 1.5px; margin-bottom: 5px; }

        .pd-content-section { padding: 100px 0; }
        .pd-main-img {
          width: 100%;
          height: 600px;
          object-fit: cover;
          border-radius: 20px;
          margin-bottom: 60px;
        }

        .pd-layout {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 60px;
        }

        .pd-text-content h2 { font-size: 2.8rem; margin-bottom: 25px; font-weight: 800; }
        .pd-text-content p { color: var(--gray); line-height: 1.8; margin-bottom: 25px; }
        .pd-bold-list { list-style: none; margin-bottom: 40px; }
        .pd-bold-list li { font-weight: 800; font-size: 1.1rem; color: var(--dark); margin-bottom: 12px; }

        .pd-challenges h3 { font-size: 2rem; margin-bottom: 30px; font-weight: 800; }
        .pd-challenges-list { list-style: none; margin-bottom: 30px; }
        .pd-challenges-list li { font-weight: 800; margin-bottom: 15px; color: var(--dark); font-size: 1rem; }

        .pd-sidebar-box {
          background: white;
          border: 1px solid #eee;
          border-radius: 20px;
          padding: 40px;
        }
        .pd-info-item { margin-bottom: 25px; }
        .pd-info-label { display: block; color: var(--gray); font-size: 0.85rem; font-weight: 600; margin-bottom: 5px; }
        .pd-info-value { display: block; color: var(--dark); font-size: 1.1rem; font-weight: 800; }

        .pd-socials { display: flex; gap: 15px; margin-top: 30px; border-top: 1px solid #eee; padding-top: 30px; }
        .pd-social-btn {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          background: #f9f8f4;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--dark);
          transition: 0.3s;
          cursor: pointer;
        }
        .pd-social-btn:hover { background: var(--primary); color: white; }

        .similar-projects-section { padding: 100px 0; background: #fcfcfc; text-align: center; }
        .similar-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 25px;
          margin-top: 50px;
        }
        .similar-card {
          position: relative;
          height: 480px;
          border-radius: 20px;
          overflow: hidden;
          cursor: pointer;
        }
        .similar-card img { width: 100%; height: 100%; object-fit: cover; transition: 0.6s ease; }
        .similar-card:hover img { transform: scale(1.1); }
        .similar-card-overlay {
          position: absolute;
          bottom: 0; left: 0; width: 100%; height: 50%;
          background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
          display: flex;
          align-items: flex-end;
          padding: 30px;
          color: white;
          text-align: left;
        }
        .similar-card-overlay h4 { color: white; font-size: 1.4rem; font-weight: 800; }

        @media (max-width: 991px) {
          .pd-layout, .similar-grid { grid-template-columns: 1fr; }
          .pd-banner h1 { font-size: 3rem; }
          .pd-main-img { height: 400px; }
        }
      `}</style>

      {/* Banner */}
      <section className="pd-banner">
        <div className="breadcrumb">HOME / {data.breadcrumb}</div>
        <h1>Projects</h1>
      </section>

      {/* Main Content */}
      <div className="container pd-content-section">
        <img src={data.mainImg} alt={data.title} className="pd-main-img" />

        <div className="pd-layout">
          <div className="pd-text-content">
            <h2>{data.title}</h2>
            <p>Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelites port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem ipsum is simply dummy text of the printing and typesetting industry.</p>
            
            <ul className="pd-bold-list">
              <li>Biophilia is the idea that humans possess an innate tendency to seek connections with nature.</li>
              <li>The term translates</li>
            </ul>

            <p>The term translates When an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. Aelites port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            
            <p>Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelites port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem ipsum is simply dummy text of the printing and typesetting industry.</p>

            <div className="pd-challenges">
              <h3>Challenges</h3>
              <ul className="pd-challenges-list">
                <li>Nemo enim ipsam voluptatem quia voluptas.</li>
                <li>Accusamus et iusto odio dignissimos ducimus.</li>
                <li>Nam liberto tempore, cum soluta nobis est elidend.</li>
                <li>Accusamus et iusto odio dignissimos ducimus.</li>
              </ul>
              <p>When an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
            </div>
          </div>

          <aside className="pd-sidebar">
            <div className="pd-sidebar-box">
              <div className="pd-info-item">
                <span className="pd-info-label">Services:</span>
                <span className="pd-info-value">{data.service}</span>
              </div>
              <div className="pd-info-item">
                <span className="pd-info-label">Farmer:</span>
                <span className="pd-info-value">{data.farmer}</span>
              </div>
              <div className="pd-info-item">
                <span className="pd-info-label">Duration:</span>
                <span className="pd-info-value">{data.duration}</span>
              </div>
              <div className="pd-info-item">
                <span className="pd-info-label">Location:</span>
                <span className="pd-info-value">{data.location}</span>
              </div>

              <div className="pd-socials">
                <div className="pd-social-btn"><TwitterIcon /></div>
                <div className="pd-social-btn"><FacebookIcon /></div>
                <div className="pd-social-btn"><PinterestIcon /></div>
                <div className="pd-social-btn"><InstagramIcon /></div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Similar Projects Section */}
      <section className="similar-projects-section">
        <div className="container">
          <span className="handwriting">Recently Completed</span>
          <h2 style={{fontSize: '3.5rem', fontWeight: '800'}}>Similar Projects</h2>
          
          <div className="similar-grid">
            {similarProjects.map((proj) => (
              <div key={proj.id} className="similar-card" onClick={() => onProjectClick(proj.id)}>
                <img src={proj.img} alt={proj.title} />
                <div className="similar-card-overlay">
                  <h4>{proj.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetailPage;
