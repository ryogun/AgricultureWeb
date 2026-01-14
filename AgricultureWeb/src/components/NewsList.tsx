
import React from 'react';

interface NewsListProps {
  onNewsClick: (id: string) => void;
}

const NewsList: React.FC<NewsListProps> = ({ onNewsClick }) => {
  const newsItems = [
    {
      id: 'food-production',
      title: 'Bringing Food Production Back To Cities',
      date: '5 July, 2022',
      img: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80',
      excerpt: 'There are many variations of passages of lorem ipsum available but the majority have suffered alteration in some form by injected humor or random word which don\'t look even.'
    },
    {
      id: 'smart-irrigation',
      title: 'The Future of Farming, Smart Irrigation Solutions',
      date: '5 July, 2022',
      img: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
      excerpt: 'There are many variations of passages of lorem ipsum available but the majority have suffered alteration in some form by injected humor or random word which don\'t look even.'
    },
    {
      id: 'agronomy-sciences',
      title: 'Agronomy and Relation to Other Sciences',
      date: '5 July, 2022',
      img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
      excerpt: 'There are many variations of passages of lorem ipsum available but the majority have suffered alteration in some form by injected humor or random word which don\'t look even.'
    }
  ];

  return (
    <div className="news-list-page">
      <style>{`
        .news-banner {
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
        .news-banner h1 { font-size: 4rem; color: white; font-weight: 800; }
        .breadcrumb { font-weight: 700; font-size: 0.85rem; opacity: 0.8; letter-spacing: 1.5px; }

        .news-layout {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: 50px;
          padding: 100px 0;
        }

        .blog-post { margin-bottom: 60px; }
        .blog-img-box {
          position: relative;
          height: 450px;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 30px;
        }
        .blog-img-box img { width: 100%; height: 100%; object-fit: cover; transition: 0.5s; cursor: pointer; }
        .blog-img-box:hover img { transform: scale(1.05); }
        .date-badge {
          position: absolute;
          bottom: 20px;
          left: 20px;
          background: var(--primary);
          color: white;
          padding: 10px 20px;
          border-radius: 12px;
          font-weight: 800;
          font-size: 0.9rem;
        }

        .blog-meta { display: flex; gap: 20px; color: var(--primary); font-weight: 700; margin-bottom: 15px; }
        .blog-title { font-size: 2.2rem; font-weight: 800; margin-bottom: 20px; cursor: pointer; transition: 0.3s; }
        .blog-title:hover { color: var(--primary); }
        .blog-excerpt { color: var(--gray); line-height: 1.8; margin-bottom: 25px; }
        .read-more { color: var(--dark); font-weight: 800; text-decoration: none; border-bottom: 2px solid var(--primary); padding-bottom: 5px; cursor: pointer; }

        .sidebar-widget { background: #f9f8f4; padding: 40px; border-radius: 20px; margin-bottom: 40px; }
        .widget-title { font-size: 1.4rem; font-weight: 800; margin-bottom: 30px; position: relative; padding-bottom: 15px; }
        .widget-title::after { content: ''; position: absolute; bottom: 0; left: 0; width: 40px; height: 3px; background: var(--primary); }

        .search-box { position: relative; }
        .search-box input { width: 100%; padding: 18px 25px; border-radius: 12px; border: none; background: white; font-weight: 600; }
        .search-btn { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: var(--secondary); border: none; padding: 10px; border-radius: 10px; cursor: pointer; }

        .latest-post-item { display: flex; gap: 20px; margin-bottom: 25px; align-items: center; cursor: pointer; }
        .latest-post-img { width: 80px; height: 80px; border-radius: 12px; object-fit: cover; }
        .latest-post-content h5 { font-size: 1rem; font-weight: 800; margin-bottom: 5px; }
        .latest-post-content span { font-size: 0.8rem; color: var(--primary); font-weight: 700; }

        .category-list { list-style: none; }
        .category-list li { padding: 12px 0; border-bottom: 1px solid #eee; font-weight: 700; cursor: pointer; transition: 0.3s; }
        .category-list li:hover { color: var(--primary); }

        .tag-cloud { display: flex; flex-wrap: wrap; gap: 10px; }
        .tag-item { background: white; padding: 8px 20px; border-radius: 10px; font-size: 0.85rem; font-weight: 700; cursor: pointer; transition: 0.3s; }
        .tag-item:hover { background: var(--primary); color: white; }

        .pagination { display: flex; gap: 10px; margin-top: 50px; }
        .page-num { width: 45px; height: 45px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: 800; cursor: pointer; background: #f9f8f4; transition: 0.3s; }
        .page-num.active { background: var(--primary); color: white; }

        @media (max-width: 991px) {
          .news-layout { grid-template-columns: 1fr; }
          .news-banner h1 { font-size: 3rem; }
        }
      `}</style>

      <section className="news-banner">
        <div className="breadcrumb">HOME / OUR BLOG</div>
        <h1>Our Blog</h1>
      </section>

      <div className="container news-layout">
        <main className="news-content">
          {newsItems.map(item => (
            <article key={item.id} className="blog-post">
              <div className="blog-img-box" onClick={() => onNewsClick(item.id)}>
                <img src={item.img} alt={item.title} />
                <div className="date-badge">{item.date}</div>
              </div>
              <div className="blog-meta">
                <span>Admin</span>
                <span>/</span>
                <span>2 Comments</span>
              </div>
              <h2 className="blog-title" onClick={() => onNewsClick(item.id)}>{item.title}</h2>
              <p className="blog-excerpt">{item.excerpt}</p>
              <div className="read-more" onClick={() => onNewsClick(item.id)}>READ MORE</div>
            </article>
          ))}

          <div className="pagination">
            <div className="page-num active">1</div>
            <div className="page-num">2</div>
            <div className="page-num">→</div>
          </div>
        </main>

        <aside className="sidebar">
          <div className="sidebar-widget">
            <div className="search-box">
              <input type="text" placeholder="Search..." />
              <button className="search-btn">🔍</button>
            </div>
          </div>

          <div className="sidebar-widget">
            <h4 className="widget-title">Latest Posts</h4>
            {newsItems.map(post => (
              <div key={post.id} className="latest-post-item" onClick={() => onNewsClick(post.id)}>
                <img src={post.img} className="latest-post-img" alt="" />
                <div className="latest-post-content">
                  <h5>{post.title}</h5>
                  <span>{post.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="sidebar-widget">
            <h4 className="widget-title">Categories</h4>
            <ul className="category-list">
              <li>Agriculture</li>
              <li>Farming</li>
              <li>Gardening</li>
              <li>Organic</li>
            </ul>
          </div>

          <div className="sidebar-widget">
            <h4 className="widget-title">Tags</h4>
            <div className="tag-cloud">
              <span className="tag-item">Agriculture</span>
              <span className="tag-item">Farming</span>
              <span className="tag-item">Organic</span>
              <span className="tag-item">Harvest</span>
              <span className="tag-item">Dairy</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default NewsList;
