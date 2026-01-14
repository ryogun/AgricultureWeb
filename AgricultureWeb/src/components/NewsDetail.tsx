
import React from 'react';

interface NewsDetailProps {
  newsId: string;
  onNewsClick: (id: string) => void;
}

const newsContent: Record<string, any> = {
  'food-production': {
    title: 'Bringing Food Production Back To Cities',
    date: '5 July, 2022',
    img: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1200&q=80',
    content: 'There are many variations of passages of lorem ipsum available but the majority have suffered alteration in some form by injected humor or random word which don\'t look even slightly believable. It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.'
  },
  'smart-irrigation': {
    title: 'The Future of Farming, Smart Irrigation Solutions',
    date: '5 July, 2022',
    img: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80',
    content: 'Smart irrigation systems are revolutionizing how we use water in agriculture. By utilizing sensors and real-time data, farmers can optimize water usage, reduce waste, and improve crop yields significantly. This technology is crucial for sustainable development in regions facing water scarcity.'
  },
  'agronomy-sciences': {
    title: 'Agronomy and Relation to Other Sciences',
    date: '5 July, 2022',
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    content: 'Agronomy is the science and technology of producing and using plants for food, fuel, fiber, and land reclamation. It integrates aspects of biology, chemistry, economics, ecology, earth science, and genetics. Understanding these relationships is vital for modern farming success.'
  }
};

const NewsDetail: React.FC<NewsDetailProps> = ({ newsId, onNewsClick }) => {
  const data = newsContent[newsId] || newsContent['food-production'];

  return (
    <div className="news-detail-page">
      <style>{`
        .nd-banner {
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
        .nd-banner h1 { font-size: 4rem; color: white; font-weight: 800; }
        .breadcrumb { font-weight: 700; font-size: 0.85rem; opacity: 0.8; letter-spacing: 1.5px; }

        .nd-layout {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: 50px;
          padding: 100px 0;
        }

        .nd-main-img {
          width: 100%;
          height: 550px;
          object-fit: cover;
          border-radius: 20px;
          margin-bottom: 30px;
        }

        .nd-meta { display: flex; gap: 20px; color: var(--primary); font-weight: 700; margin-bottom: 20px; }
        .nd-title { font-size: 2.8rem; font-weight: 800; margin-bottom: 25px; line-height: 1.2; }
        .nd-text { color: var(--gray); line-height: 2; font-size: 1.1rem; margin-bottom: 40px; }

        .comment-form { margin-top: 60px; border-top: 1px solid #eee; padding-top: 60px; }
        .comment-form h3 { font-size: 2rem; margin-bottom: 30px; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
        
        .form-input { 
          width: 100%; 
          padding: 18px 25px; 
          border-radius: 12px; 
          border: 1px solid #eee; 
          background: #f9f8f4; 
          font-family: inherit; 
          font-size: 1rem; 
          color: var(--dark); /* Perbaikan warna teks menjadi hitam */
          outline: none;
          transition: border-color 0.3s;
        }
        .form-input:focus { border-color: var(--primary); }

        .form-textarea { 
          width: 100%; 
          padding: 18px 25px; 
          border-radius: 12px; 
          border: 1px solid #eee; 
          background: #f9f8f4; 
          font-family: inherit; 
          font-size: 1rem; 
          color: var(--dark); /* Perbaikan warna teks menjadi hitam */
          height: 180px; 
          resize: none; 
          margin-bottom: 20px; 
          outline: none;
          transition: border-color 0.3s;
        }
        .form-textarea:focus { border-color: var(--primary); }
        
        .form-input::placeholder, .form-textarea::placeholder { color: #a4a39d; }

        .sidebar-widget { background: #f9f8f4; padding: 40px; border-radius: 20px; margin-bottom: 40px; }
        .widget-title { font-size: 1.4rem; font-weight: 800; margin-bottom: 30px; position: relative; padding-bottom: 15px; }
        .widget-title::after { content: ''; position: absolute; bottom: 0; left: 0; width: 40px; height: 3px; background: var(--primary); }

        .latest-post-item { display: flex; gap: 20px; margin-bottom: 25px; align-items: center; cursor: pointer; }
        .latest-post-img { width: 80px; height: 80px; border-radius: 12px; object-fit: cover; }
        .latest-post-content h5 { font-size: 1rem; font-weight: 800; margin-bottom: 5px; }
        .latest-post-content span { font-size: 0.8rem; color: var(--primary); font-weight: 700; }

        @media (max-width: 991px) {
          .nd-layout { grid-template-columns: 1fr; }
          .nd-banner h1 { font-size: 3rem; }
          .nd-main-img { height: 350px; }
        }
      `}</style>

      <section className="nd-banner">
        <div className="breadcrumb">HOME / LATEST NEWS</div>
        <h1>Latest News</h1>
      </section>

      <div className="container nd-layout">
        <main className="nd-content">
          <img src={data.img} className="nd-main-img" alt={data.title} />
          <div className="nd-meta">
            <span>Admin</span>
            <span>/</span>
            <span>{data.date}</span>
            <span>/</span>
            <span>2 Comments</span>
          </div>
          <h2 className="nd-title">{data.title}</h2>
          <div className="nd-text">
            <p>{data.content}</p>
            <p style={{marginTop: '20px'}}>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
          </div>

          <div className="comment-form">
            <h3>Leave a Comment</h3>
            <div className="form-grid">
              <input type="text" className="form-input" placeholder="Your Name" />
              <input type="email" className="form-input" placeholder="Email Address" />
            </div>
            <textarea className="form-textarea" placeholder="Write a message"></textarea>
            <button className="btn">Send a Message</button>
          </div>
        </main>

        <aside className="sidebar">
          <div className="sidebar-widget">
            <h4 className="widget-title">Latest Posts</h4>
            {Object.entries(newsContent).map(([id, post]: [string, any]) => (
              <div key={id} className="latest-post-item" onClick={() => onNewsClick(id)}>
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
            <ul style={{listStyle: 'none'}}>
              {['Agriculture', 'Farming', 'Gardening', 'Organic'].map(cat => (
                <li key={cat} style={{padding: '12px 0', borderBottom: '1px solid #eee', fontWeight: '700', cursor: 'pointer'}}>{cat}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default NewsDetail;
