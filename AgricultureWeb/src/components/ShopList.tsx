
import React from 'react';

interface ShopListProps {
  onProductClick: (id: string) => void;
  onAddToCart: (product: any) => void;
}

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--secondary)"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
);

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
);

const ShopList: React.FC<ShopListProps> = ({ onProductClick, onAddToCart }) => {
  const products = [
    { id: 'apples', name: 'Fresh Apples', price: '$50.00', img: 'src/components/apples.jpg', badge: 'Organic' },
    { id: 'bananas', name: 'Sweet Bananas', price: '$20.00', img: 'src/components/bananas.jpg', badge: 'Fresh' },
    { id: 'carrot', name: 'Organic Carrot', price: '$50.00', img: 'src/components/carrot.jpg', badge: 'Popular' },
    { id: 'garlic', name: 'White Garlic', price: '$20.00', img: 'src/components/garlic.jpg', badge: null },
    { id: 'grapes', name: 'Purple Grapes', price: '$100.00', img: 'src/components/grapes.jpg', badge: 'Sale' },
    { id: 'lettuce', name: 'Green Lettuce', price: '$30.00', img: 'src/components/lettuce.jpg', badge: 'Organic' },
    { id: 'onions', name: 'Red Onions', price: '$20.00', img: 'src/components/onions.jpg', badge: null },
    { id: 'potatos', name: 'Golden Potatoes', price: '$30.00', img: 'src/components/potatos.jpg', badge: 'Fresh' },
    { id: 'red-grapes', name: 'Red Grapes', price: '$100.00', img: 'src/components/red grapes.jpg', badge: 'Sale' },
  ];

  const handleAddToCart = (e: React.MouseEvent, p: any) => {
    e.stopPropagation();
    onAddToCart(p);
  };

  return (
    <div className="shop-page">
      <style>{`
        .shop-banner {
          height: 350px;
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
        .shop-banner h1 { font-size: 3.5rem; color: white; font-weight: 800; }
        .breadcrumb { font-weight: 700; font-size: 0.85rem; opacity: 0.8; letter-spacing: 1.5px; }

        .shop-container { display: grid; grid-template-columns: 300px 1fr; gap: 50px; padding: 100px 0; }
        
        .sidebar-widget { background: #f9f8f4; border-radius: 20px; padding: 30px; margin-bottom: 30px; }
        .widget-title { font-size: 1.4rem; font-weight: 800; margin-bottom: 25px; position: relative; padding-bottom: 10px; }
        .widget-title::after { content: ''; position: absolute; bottom: 0; left: 0; width: 35px; height: 3px; background: var(--primary); }

        .search-products { background: var(--secondary); padding: 15px 25px; border-radius: 12px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
        .search-products input { background: transparent; border: none; color: var(--dark); font-weight: 700; width: 80%; outline: none; }
        .search-products input::placeholder { color: var(--dark); opacity: 0.7; }

        .cat-list { list-style: none; }
        .cat-list li { padding: 12px 0; border-bottom: 1px solid rgba(0,0,0,0.05); display: flex; justify-content: space-between; align-items: center; font-weight: 600; color: var(--gray); cursor: pointer; transition: 0.3s; }
        .cat-list li:hover { color: var(--primary); padding-left: 5px; }
        .cat-list li:last-child { border-bottom: none; }

        .shop-top-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; }
        .sort-select { padding: 12px 20px; border-radius: 12px; border: 1px solid #eee; font-weight: 600; outline: none; color: var(--gray); background: white; cursor: pointer; }

        .product-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
        .product-card { 
          text-align: center; 
          cursor: pointer; 
          background: white;
          border-radius: 25px;
          transition: var(--transition);
        }
        
        .product-img-box { 
          background: #f1f0e9; 
          border-radius: 25px; 
          height: 380px; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          overflow: hidden; 
          margin-bottom: 20px; 
          position: relative; 
        }
        
        .product-img-box img { 
          width: 100%; 
          height: 100%; 
          object-fit: cover; 
          transition: transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1); 
        }
        
        .product-card:hover .product-img-box img { 
          transform: scale(1.1); 
        }
        
        .product-badge {
          position: absolute;
          top: 20px;
          left: 20px;
          background: var(--secondary);
          color: var(--dark);
          padding: 6px 15px;
          border-radius: 10px;
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          z-index: 2;
        }

        .cart-overlay {
          position: absolute;
          bottom: -60px;
          left: 0;
          width: 100%;
          background: var(--primary);
          color: white;
          padding: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-weight: 800;
          transition: 0.4s ease;
          z-index: 3;
        }
        
        .product-card:hover .cart-overlay {
          bottom: 0;
        }

        .product-info { padding: 5px 10px 20px; }
        .product-info h3 { font-size: 1.4rem; font-weight: 800; margin-bottom: 5px; color: var(--dark); transition: 0.3s; }
        .product-card:hover h3 { color: var(--primary); }
        .product-price { color: var(--primary); font-weight: 800; font-size: 1.1rem; }
        .star-box { margin-bottom: 10px; display: flex; justify-content: center; gap: 4px; }

        .pagination { display: flex; justify-content: center; gap: 12px; margin-top: 60px; }
        .page-node { width: 50px; height: 50px; border-radius: 15px; display: flex; align-items: center; justify-content: center; font-weight: 800; background: #f9f8f4; cursor: pointer; transition: 0.3s; }
        .page-node.active { background: var(--primary); color: white; }
        .page-node:hover:not(.active) { background: #eee; }

        @media (max-width: 1199px) {
          .product-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 991px) {
          .shop-container { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .product-grid { grid-template-columns: 1fr; }
          .product-img-box { height: 320px; }
        }
      `}</style>

      <section className="shop-banner">
        <div className="breadcrumb">HOME / SHOP</div>
        <h1>Our Shop</h1>
      </section>

      <div className="container shop-container">
        <aside className="shop-sidebar">
          <div className="search-products">
            <input type="text" placeholder="Search products..." />
            <span>🔍</span>
          </div>

          <div className="sidebar-widget">
            <h4 className="widget-title">Price Filter</h4>
            <div style={{ padding: '10px 0' }}>
              <div style={{ height: '4px', background: '#e4e2d9', position: 'relative', margin: '20px 0', borderRadius: '2px' }}>
                <div style={{ position: 'absolute', left: '0', right: '0', height: '100%', background: 'var(--primary)' }}></div>
                <div style={{ width: '16px', height: '16px', background: 'white', border: '3px solid var(--primary)', borderRadius: '50%', position: 'absolute', left: '0', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }}></div>
                <div style={{ width: '16px', height: '16px', background: 'white', border: '3px solid var(--primary)', borderRadius: '50%', position: 'absolute', right: '0', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }}></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
                <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--gray)' }}>Price: $20 — $100</span>
                <button style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '8px', fontWeight: '800', fontSize: '0.8rem', cursor: 'pointer' }}>Filter</button>
              </div>
            </div>
          </div>

          <div className="sidebar-widget">
            <h4 className="widget-title">Categories</h4>
            <ul className="cat-list">
              <li>Agriculture <span>(12)</span></li>
              <li>Farming <span>(08)</span></li>
              <li>Fresh Vegetables <span>(15)</span></li>
              <li>Harvest <span>(05)</span></li>
              <li>Organic Food <span>(20)</span></li>
            </ul>
          </div>
        </aside>

        <main className="shop-main">
          <div className="shop-top-bar">
            <span style={{ fontWeight: '600', color: 'var(--gray)' }}>Showing 1–9 of 10 results</span>
            <select className="sort-select">
              <option>Default sorting</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest Items</option>
            </select>
          </div>

          <div className="product-grid">
            {products.map(p => (
              <div key={p.id} className="product-card" onClick={() => onProductClick(p.id)}>
                <div className="product-img-box">
                  {p.badge && <div className="product-badge">{p.badge}</div>}
                  <img src={p.img} alt={p.name} />
                  <div className="cart-overlay" onClick={(e) => handleAddToCart(e, p)}>
                    <CartIcon />
                    <span>ADD TO CART</span>
                  </div>
                </div>
                <div className="product-info">
                  <div className="star-box">
                    <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                  </div>
                  <h3>{p.name}</h3>
                  <div className="product-price">{p.price}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="pagination">
            <div className="page-node active">1</div>
            <div className="page-node">2</div>
            <div className="page-node">→</div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ShopList;
