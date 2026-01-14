
import React from 'react';

const Blog: React.FC = () => {
  const posts = [
    {
      title: 'Bringing Food Production Back To Cities',
      date: 'July 5, 2022',
      image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80',
      category: 'Agriculture'
    },
    {
      title: 'The Future of Farming, Smart Irrigation Solutions',
      date: 'July 5, 2022',
      image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
      category: 'Farming'
    },
    {
      title: 'How To Make Organic Fertilizers At Home',
      date: 'July 5, 2022',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
      category: 'Gardening'
    },
    {
      title: 'Sustainable Modern Agriculture Techniques',
      date: 'August 12, 2022',
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
      category: 'Harvest'
    }
  ];

  return (
    <section className="section-padding" style={{ background: '#fff' }}>
      <style>{`
        .blog-header {
          text-align: center;
          margin-bottom: 60px;
          position: relative;
        }
        
        /* Memperbaiki bubble gardening agar tidak menimpa teks */
        .header-badge {
          display: inline-block;
          background: var(--secondary);
          color: var(--dark);
          padding: 4px 12px;
          border-radius: 10px;
          font-size: 0.75rem;
          font-weight: 800;
          margin-bottom: 10px;
          text-transform: uppercase;
        }

        /* Container geser (slider) */
        .blog-slider {
          display: flex;
          gap: 30px;
          overflow-x: auto;
          padding: 20px 0 40px;
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE/Edge */
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
        }
        .blog-slider::-webkit-scrollbar {
          display: none; /* Chrome/Safari */
        }

        .blog-card-custom {
          min-width: 400px;
          height: 500px;
          border-radius: 30px;
          overflow: hidden;
          position: relative;
          flex-shrink: 0;
          scroll-snap-align: start;
          cursor: pointer;
          transition: var(--transition);
        }
        
        .blog-card-custom:hover {
          transform: translateY(-10px);
        }

        .blog-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s ease;
        }

        .blog-card-custom:hover .blog-card-img {
          transform: scale(1.1);
        }

        /* Overlay gelap agar teks putih terbaca jelas */
        .blog-card-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 40px;
          color: white;
          z-index: 2;
        }

        .blog-card-category {
          position: absolute;
          top: 30px;
          left: 30px;
          background: var(--secondary);
          color: var(--dark);
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          z-index: 3;
        }

        .blog-card-meta {
          display: flex;
          gap: 10px;
          font-size: 0.85rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8); /* Teks meta jadi putih transparan */
          margin-bottom: 12px;
        }

        .blog-card-title {
          font-size: 1.8rem;
          font-weight: 800;
          color: white; /* Judul putih */
          line-height: 1.2;
          margin-bottom: 25px;
          transition: 0.3s;
        }

        .blog-card-custom:hover .blog-card-title {
          color: var(--primary);
        }

        .blog-card-link {
          color: var(--primary);
          font-weight: 800;
          text-decoration: none;
          text-transform: uppercase;
          font-size: 0.9rem;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        @media (max-width: 600px) {
          .blog-card-custom {
            min-width: 300px;
            height: 400px;
          }
          .blog-card-title {
            font-size: 1.4rem;
          }
        }
      `}</style>

      <div className="container">
        <div className="blog-header">
          <div className="header-badge">Gardening</div>
          <br />
          <span className="handwriting">From the Blog</span>
          <h2 className="section-title">News & Articles</h2>
        </div>

        <div className="blog-slider">
          {posts.map((post, index) => (
            <div key={index} className="blog-card-custom">
              <div className="blog-card-category">{post.category}</div>
              <img src={post.image} alt={post.title} className="blog-card-img" />
              
              <div className="blog-card-overlay">
                <div className="blog-card-meta">
                  <span>By Admin</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="blog-card-title">{post.title}</h3>
                <div className="blog-card-link">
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

export default Blog;
