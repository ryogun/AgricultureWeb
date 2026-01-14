
import React from 'react';
import type { CartItem } from '../App';

interface CartPageProps {
  cart: CartItem[];
  onUpdateQty: (id: string, newQty: number) => void;
  onRemove: (id: string) => void;
  onNavigate: (page: any) => void;
}

const CartPage: React.FC<CartPageProps> = ({ cart, onUpdateQty, onRemove, onNavigate }) => {
  const parsePrice = (priceStr: string) => parseFloat(priceStr.replace('$', '')) || 0;
  
  const subtotal = cart.reduce((sum, item) => sum + (parsePrice(item.price) * item.qty), 0);
  const total = subtotal; // Bisa ditambah pajak/ongkir di sini nanti

  return (
    <div className="cart-page">
      <style>{`
        .cart-banner {
          height: 350px;
          background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1920&q=80');
          background-size: cover;
          background-position: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: white;
          text-align: center;
        }
        .cart-banner h1 { font-size: 3.5rem; color: white; font-weight: 800; }
        .breadcrumb { font-weight: 700; font-size: 0.85rem; opacity: 0.8; letter-spacing: 1.5px; text-transform: uppercase; }

        .cart-content { padding: 100px 0; }
        
        .empty-cart-state {
          text-align: center;
          padding: 80px 0;
        }
        .empty-cart-state h2 { font-size: 2.5rem; margin-bottom: 20px; color: var(--dark); }
        .empty-cart-state p { color: var(--gray); font-size: 1.2rem; margin-bottom: 40px; }

        .cart-table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 60px;
        }
        .cart-table th {
          text-align: left;
          padding: 20px;
          border-bottom: 1px solid #eee;
          color: var(--dark);
          font-weight: 800;
          font-size: 1.1rem;
        }
        .cart-table td {
          padding: 30px 20px;
          border-bottom: 1px solid #eee;
          vertical-align: middle;
        }

        .product-col { display: flex; align-items: center; gap: 20px; }
        .cart-item-img {
          width: 100px;
          height: 100px;
          border-radius: 15px;
          object-fit: cover;
          background: #f9f8f4;
        }
        .cart-item-name { font-weight: 800; font-size: 1.1rem; color: var(--dark); }

        .qty-controls {
          display: flex;
          align-items: center;
          background: #f9f8f4;
          border-radius: 12px;
          width: fit-content;
          padding: 5px;
        }
        .qty-btn {
          width: 35px;
          height: 35px;
          border: none;
          background: white;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 800;
          color: var(--dark);
          transition: 0.3s;
        }
        .qty-btn:hover { background: var(--primary); color: white; }
        .qty-val { width: 40px; text-align: center; font-weight: 800; color: var(--dark); }

        .remove-btn {
          color: #ff4d4d;
          background: transparent;
          border: none;
          cursor: pointer;
          font-weight: 800;
          font-size: 1.5rem;
          transition: 0.3s;
        }
        .remove-btn:hover { transform: scale(1.2); }

        .cart-summary {
          max-width: 450px;
          margin-left: auto;
          background: #f9f8f4;
          padding: 40px;
          border-radius: 30px;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
          font-weight: 600;
          color: var(--gray);
        }
        .total-row {
          display: flex;
          justify-content: space-between;
          margin-top: 20px;
          padding-top: 20px;
          border-top: 2px solid #e4e2d9;
          font-weight: 800;
          font-size: 1.5rem;
          color: var(--dark);
        }
        .checkout-btn {
          width: 100%;
          background: var(--primary);
          color: white;
          border: none;
          padding: 20px;
          border-radius: 15px;
          font-weight: 800;
          font-size: 1.1rem;
          margin-top: 30px;
          cursor: pointer;
          transition: 0.3s;
        }
        .checkout-btn:hover { background: var(--dark); transform: translateY(-3px); }

        @media (max-width: 768px) {
          .cart-table thead { display: none; }
          .cart-table tr { display: flex; flex-direction: column; padding: 20px 0; }
          .cart-table td { padding: 10px 0; border: none; }
          .product-col { flex-direction: column; text-align: center; }
          .qty-controls { margin: 0 auto; }
          .cart-summary { margin: 0 auto; }
        }
      `}</style>

      <section className="cart-banner">
        <div className="breadcrumb">HOME / SHOP / CART</div>
        <h1>Your Cart</h1>
      </section>

      <div className="container cart-content">
        {cart.length === 0 ? (
          <div className="empty-cart-state">
            <h2>Your cart is empty</h2>
            <p>No products saved in your cart yet. Let's find something healthy!</p>
            <button className="btn" onClick={() => onNavigate('shop')}>Return To Shop</button>
          </div>
        ) : (
          <>
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cart.map(item => (
                  <tr key={item.id}>
                    <td>
                      <div className="product-col">
                        <img src={item.img} alt={item.name} className="cart-item-img" />
                        <span className="cart-item-name">{item.name}</span>
                      </div>
                    </td>
                    <td style={{ fontWeight: '700' }}>{item.price}</td>
                    <td>
                      <div className="qty-controls">
                        <button className="qty-btn" onClick={() => onUpdateQty(item.id, item.qty - 1)}>-</button>
                        <span className="qty-val">{item.qty}</span>
                        <button className="qty-btn" onClick={() => onUpdateQty(item.id, item.qty + 1)}>+</button>
                      </div>
                    </td>
                    <td style={{ fontWeight: '800', color: 'var(--primary)' }}>
                      ${(parsePrice(item.price) * item.qty).toFixed(2)}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button className="remove-btn" onClick={() => onRemove(item.id)}>×</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="cart-summary">
              <h3 style={{ marginBottom: '25px', fontSize: '1.6rem', fontWeight: '800' }}>Cart Totals</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>Free Shipping</span>
              </div>
              <div className="total-row">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;
