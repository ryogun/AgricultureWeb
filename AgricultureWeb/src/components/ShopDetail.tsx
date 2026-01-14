
import React, { useState, useEffect } from 'react';

interface Review {
  name: string;
  date: string;
  rating: number;
  text: string;
  img: string;
}

interface ShopDetailProps {
  productId: string;
  onAddToCart: (product: any, quantity: number) => void;
}

const StarIcon = ({ filled = true, onClick }: { filled?: boolean; onClick?: () => void }) => (
  <svg 
    width="14" 
    height="14" 
    viewBox="0 0 24 24" 
    fill={filled ? "var(--secondary)" : "#ddd"} 
    onClick={onClick}
    style={{ cursor: onClick ? 'pointer' : 'default' }}
  >
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
);

const productsData: Record<string, any> = {
  'apples': { id: 'apples', name: 'Apples', price: '$50.00', img: 'src/components/apples.jpg', category: 'Agriculture' },
  'bananas': { id: 'bananas', name: 'Bananas', price: '$20.00', img: 'src/components/bananas.jpg', category: 'Farming' },
  'carrot': { id: 'carrot', name: 'Carrot', price: '$50.00', img: 'src/components/carrot.jpg', category: 'Fresh Vegetables' },
  'garlic': { id: 'garlic', name: 'Garlic', price: '$20.00', img: 'src/components/garlic.jpg', category: 'Agriculture' },
  'grapes': { id: 'grapes', name: 'Grapes', price: '$100.00', img: 'src/components/grapes.jpg', category: 'Harvest' },
  'lettuce': { id: 'lettuce', name: 'Lettuce', price: '$30.00', img: 'src/components/lettuce.jpg', category: 'Organic Food' },
  'onions': { id: 'onions', name: 'Onions', price: '$20.00', img: 'src/components/onions.jpg', category: 'Fresh Vegetables' },
  'potatos': { id: 'potatos', name: 'Potatos', price: '$30.00', img: 'src/components/potatos.jpg', category: 'Agriculture' },
  'red-grapes': { id: 'red-grapes', name: 'Red Grapes', price: '$100.00', img: 'src/components/red grapes.jpg', category: 'Organic Food' },
};

const ShopDetail: React.FC<ShopDetailProps> = ({ productId, onAddToCart }) => {
  const [qty, setQty] = useState(1);
  const [userRating, setUserRating] = useState(0);
  const [reviews, setReviews] = useState<Review[]>([
    {
      name: 'Kevin Martin',
      date: 'July 10, 2022',
      rating: 5,
      text: 'It has survived not only five centuries, but also the leap into electronic typesetting unchanged.',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    }
  ]);

  const [formData, setFormData] = useState({
    review: '',
    name: '',
    email: '',
    saveInfo: false
  });

  const data = productsData[productId] || productsData['carrot'];

  useEffect(() => {
    setQty(1);
    setUserRating(0);
    setFormData({ review: '', name: '', email: '', saveInfo: false });
    setReviews([
      {
        name: 'Kevin Martin',
        date: 'July 10, 2022',
        rating: 5,
        text: 'It has survived not only five centuries, but also the leap into electronic typesetting unchanged.',
        img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
      }
    ]);
  }, [productId]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.review || !formData.name || !formData.email || userRating === 0) {
      alert("Please fill all fields and select a rating.");
      return;
    }

    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('en-US', options);

    const newReview: Review = {
      name: formData.name,
      date: today,
      rating: userRating,
      text: formData.review,
      img: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=200&q=80'
    };

    setReviews(prev => [newReview, ...prev]);
    setFormData({ review: '', name: '', email: '', saveInfo: false });
    setUserRating(0);
  };

  return (
    <div className="shop-detail-page">
      <style>{`
        .sd-banner {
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
        .sd-banner h1 { font-size: 3.5rem; color: white; font-weight: 800; }
        .breadcrumb { font-weight: 700; font-size: 0.85rem; opacity: 0.8; letter-spacing: 1.5px; text-transform: uppercase; }

        .product-detail-wrap { padding: 100px 0; }
        .product-main { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; margin-bottom: 100px; }
        
        .product-gallery { background: #f9f8f4; border-radius: 20px; height: 600px; display: flex; align-items: center; justify-content: center; padding: 50px; }
        .product-gallery img { max-width: 100%; max-height: 100%; object-fit: contain; }

        .product-info h2 { font-size: 3rem; font-weight: 800; margin-bottom: 10px; }
        .price-row { display: flex; align-items: center; gap: 20px; margin-bottom: 15px; }
        .main-price { color: var(--primary); font-size: 1.8rem; font-weight: 800; }
        .rating-summary { color: var(--gray); font-size: 0.9rem; font-weight: 600; display: flex; align-items: center; gap: 5px; }

        .product-short-desc { color: var(--gray); line-height: 1.8; margin-bottom: 40px; }

        .purchase-controls { margin-bottom: 40px; }
        .qty-label { display: block; font-weight: 800; margin-bottom: 15px; font-size: 1.4rem; color: var(--dark); }
        .qty-box { display: flex; align-items: center; gap: 20px; margin-bottom: 40px; }
        .qty-input { 
          display: flex; 
          align-items: center; 
          background: #f9f8f4; 
          border-radius: 20px; 
          padding: 8px; 
          width: fit-content;
        }
        .qty-btn { 
          background: #f1f0e9; 
          color: #878680; 
          border: none; 
          width: 50px; 
          height: 50px; 
          border-radius: 15px; 
          font-size: 1.5rem; 
          font-weight: 800; 
          cursor: pointer; 
          transition: 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .qty-btn:hover { background: var(--primary); color: white; }
        .qty-input input { 
          background: transparent; 
          border: none; 
          width: 60px; 
          text-align: center; 
          font-weight: 800; 
          font-size: 1.2rem;
          color: var(--dark);
          outline: none;
        }

        .action-btns { display: flex; gap: 20px; }
        .cart-btn { 
          background: var(--primary); 
          color: white; 
          border: none; 
          padding: 20px 45px; 
          border-radius: 20px; 
          font-weight: 800; 
          font-size: 1.1rem;
          cursor: pointer; 
          transition: 0.3s; 
        }
        .cart-btn:hover { background: var(--dark); transform: translateY(-3px); }
        .wishlist-btn { 
          background: var(--secondary); 
          color: var(--dark); 
          border: none; 
          padding: 20px 45px; 
          border-radius: 20px; 
          font-weight: 800; 
          font-size: 1.1rem;
          cursor: pointer; 
          transition: 0.3s; 
        }
        .wishlist-btn:hover { background: #e0ac4e; transform: translateY(-3px); }

        .share-links { display: flex; align-items: center; gap: 15px; margin-top: 40px; padding-top: 40px; border-top: 1px solid #eee; }
        .share-label { font-weight: 800; color: var(--dark); }
        .social-dot { width: 35px; height: 35px; border-radius: 50%; background: #f9f8f4; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; cursor: pointer; transition: 0.3s; }
        .social-dot:hover { background: var(--primary); color: white; }

        .tabs-section { border-top: 1px solid #eee; padding-top: 80px; }
        .tab-title { font-size: 2.5rem; font-weight: 800; margin-bottom: 30px; }
        .tab-content { color: var(--gray); line-height: 2; margin-bottom: 60px; }

        .reviews-section { margin-top: 80px; }
        .review-item { display: flex; gap: 30px; margin-bottom: 40px; padding-bottom: 40px; border-bottom: 1px solid #f5f5f5; }
        .reviewer-img { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
        .review-body h4 { font-size: 1.2rem; font-weight: 800; margin-bottom: 5px; }
        .review-date { display: block; font-size: 0.85rem; color: var(--primary); font-weight: 700; margin-bottom: 15px; }
        .review-text { color: var(--gray); line-height: 1.8; }

        .add-review { background: white; border-radius: 20px; }
        .add-review h3 { font-size: 2rem; font-weight: 800; margin-bottom: 40px; }
        
        .rating-select { margin-bottom: 30px; }
        .rating-select span { display: block; font-weight: 700; margin-bottom: 10px; color: var(--gray); }
        .star-row { display: flex; gap: 5px; }
        
        .review-form { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .review-form textarea { 
          grid-column: span 2; 
          background: #f9f8f4; 
          border: none; 
          padding: 25px; 
          border-radius: 12px; 
          height: 180px; 
          resize: none; 
          font-family: inherit; 
          font-size: 1rem; 
          outline: none; 
          color: #000000; 
        }
        .review-form input:not([type="checkbox"]) { 
          background: #f9f8f4; 
          border: none; 
          padding: 18px 25px; 
          border-radius: 12px; 
          font-family: inherit; 
          font-size: 1rem; 
          outline: none; 
          color: #000000; 
        }
        
        .submit-review { background: var(--primary); color: white; border: none; padding: 18px 45px; border-radius: 12px; font-weight: 800; margin-top: 20px; cursor: pointer; transition: 0.3s; }
        .submit-review:hover { background: var(--dark); }

        @media (max-width: 991px) {
          .product-main { grid-template-columns: 1fr; gap: 40px; }
          .product-gallery { height: 400px; }
          .review-form { grid-template-columns: 1fr; }
          .review-form textarea { grid-column: span 1; }
        }
      `}</style>

      <section className="sd-banner">
        <div className="breadcrumb">HOME / SHOP / {data.category} / {data.name}</div>
        <h1>Our Shop</h1>
      </section>

      <div className="container product-detail-wrap">
        <div className="product-main">
          <div className="product-gallery">
            <img src={data.img} alt={data.name} />
          </div>

          <div className="product-info">
            <h2>{data.name}</h2>
            <div className="price-row">
              <span className="main-price">{data.price}</span>
              <div className="rating-summary">
                <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                <span>({reviews.length} Customer {reviews.length > 1 ? 'Reviews' : 'Review'})</span>
              </div>
            </div>

            <p className="product-short-desc">
              Aliquam hendrerit a augue insucipit. Etiam aliquam massa quis des mauris commodo venenatis ligula commodo leez sed blandit convallis dignissim onec vel pellentesque neque.
            </p>

            <div className="purchase-controls">
              <span className="qty-label">Choose Quantity</span>
              <div className="qty-box">
                <div className="qty-input">
                  <button className="qty-btn" onClick={() => setQty(Math.max(1, qty-1))}>-</button>
                  <input type="text" value={qty} readOnly />
                  <button className="qty-btn" onClick={() => setQty(qty+1)}>+</button>
                </div>
              </div>
              <div className="action-btns">
                <button 
                  className="cart-btn"
                  onClick={() => onAddToCart(data, qty)}
                >
                  Add to cart
                </button>
                <button className="wishlist-btn">Add to wishlist</button>
              </div>
            </div>

            <div className="share-links">
              <span className="share-label">Share with Friends</span>
              <div className="social-dot">F</div>
              <div className="social-dot">T</div>
              <div className="social-dot">I</div>
              <div className="social-dot">P</div>
            </div>
          </div>
        </div>

        <section className="tabs-section">
          <h3 className="tab-title">Description</h3>
          <div className="tab-content">
            <p>Lorem ipsum dolor sit amet sectetur adipisicin elit cras feuiat antesed ces condimentum viverra duis autue nim convallis id diam vitae duis egety dictum erosin dictum sem. Vivamus sed molestie sapien aliquam et facilis arcu dut molestie augue suspendisse sodales tortor nunced quiscto ligula posuere cursus keuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecated cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum ivamus sed molestie sapien.</p>
          </div>

          <div className="reviews-section">
            <h3 className="tab-title" style={{fontSize: '1.8rem'}}>{reviews.length} {reviews.length > 1 ? 'reviews' : 'review'} for {data.name}</h3>
            {reviews.map((rev, idx) => (
              <div key={idx} className="review-item">
                <img src={rev.img} className="reviewer-img" alt={rev.name} />
                <div className="review-body">
                  <h4>{rev.name}</h4>
                  <span className="review-date">{rev.date}</span>
                  <div className="star-box" style={{display: 'flex', gap: '5px', marginBottom: '15px'}}>
                     {[...Array(5)].map((_, i) => (
                       <StarIcon key={i} filled={i < rev.rating} />
                     ))}
                  </div>
                  <p className="review-text">{rev.text}</p>
                </div>
              </div>
            ))}

            <div className="add-review">
              <h3>Add a review</h3>
              
              <div className="rating-select">
                <span>Your rating</span>
                <div className="star-row">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <StarIcon 
                      key={star} 
                      filled={star <= userRating} 
                      onClick={() => setUserRating(star)} 
                    />
                  ))}
                </div>
              </div>

              <form className="review-form" onSubmit={handleSubmitReview}>
                <textarea 
                  name="review"
                  placeholder="Your Review..." 
                  value={formData.review}
                  onChange={handleInputChange}
                  required
                ></textarea>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Your Name" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email Address" 
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
                <button type="submit" className="submit-review">Submit Review</button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ShopDetail;
