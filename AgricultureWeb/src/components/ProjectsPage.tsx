
import React from 'react';

interface ProjectsPageProps {
  onProjectClick: (id: string) => void;
}

const ProjectsPage: React.FC<ProjectsPageProps> = ({ onProjectClick }) => {
  const projects = [
    { id: 'easy-harvesting', title: 'Easy Harvesting', img: 'src/components/easy harvesting.jpg' },
    { id: 'agriculture-farming', title: 'Agriculture Farming', img: 'src/components/agriculture.jpg' },
    { id: 'ecological-farming', title: 'Ecological Farming', img: 'src/components/ecologicalfarming.jpg' },
    { id: 'organic-solutions', title: 'Organic Solutions', img: 'src/components/organicsolution.jpg' },
    { id: 'fresh-products', title: 'Fresh Products', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80' },
    { id: 'healthy-food', title: 'Healthy Food', img: 'src/components/healthyfood.jpg' }
  ];

  return (
    <div className="projects-page">
      <style>{`
        .projects-banner {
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
        .projects-banner h1 { 
            font-size: 4.5rem; 
            color: white; 
            margin-bottom: 10px; 
            font-weight: 800;
        }
        .breadcrumb { 
            font-weight: 700; 
            letter-spacing: 2px; 
            font-size: 0.9rem; 
            opacity: 0.8; 
            text-transform: uppercase;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          padding: 100px 0;
        }
        
        .p-card {
          position: relative;
          height: 600px;
          border-radius: 15px;
          overflow: hidden;
          cursor: pointer;
        }
        
        .p-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        
        .p-card:hover img {
          transform: scale(1.1);
        }
        
        .p-card-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 45%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 40px;
          color: white;
        }
        
        .p-card-title {
          font-size: 2rem;
          font-weight: 800;
          line-height: 1.2;
          color: white;
        }

        @media (max-width: 991px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 767px) {
          .projects-grid {
            grid-template-columns: 1fr;
            padding: 60px 20px;
          }
          .projects-banner h1 { font-size: 3rem; }
          .p-card { height: 450px; }
        }
      `}</style>

      <section className="projects-banner">
        <div className="breadcrumb">HOME / PROJECTS</div>
        <h1>Projects</h1>
      </section>

      <div className="container">
        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.id} className="p-card" onClick={() => onProjectClick(p.id)}>
              <img src={p.img} alt={p.title} />
              <div className="p-card-overlay">
                <h3 className="p-card-title">{p.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
