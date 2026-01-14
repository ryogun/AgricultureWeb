
import React, { useEffect, useRef } from 'react';

// Declare L from script tag in index.html
declare var L: any;

const ContactPage: React.FC = () => {
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    // Pastikan Leaflet (L) tersedia dan elemen map ada
    const initMap = () => {
      const container = document.getElementById('leaflet-map');
      
      if (container && typeof L !== 'undefined' && !mapInstanceRef.current) {
        // 1. Fix Leaflet Default Icon issue
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
          iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
          shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        });

        // 2. Inisialisasi Map (Koordinat Melbourne: -37.824, 144.963)
        const map = L.map('leaflet-map', {
          scrollWheelZoom: false,
          zoomControl: true
        }).setView([-37.824, 144.963], 13);
        
        mapInstanceRef.current = map;

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);

        L.marker([-37.824, 144.963]).addTo(map)
          .bindPopup('<b>Agrios HQ</b><br>380 St Kilda Road, Melbourne.')
          .openPopup();

        // 3. FORCE RE-SIZE: Memastikan peta tidak blank saat pertama kali render
        setTimeout(() => {
          map.invalidateSize();
        }, 300);
      }
    };

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="contact-page">
      <style>{`
        .contact-banner {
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
        .contact-banner h1 { font-size: 4rem; color: white; font-weight: 800; margin-top: 15px; }
        .breadcrumb { font-weight: 700; font-size: 0.85rem; opacity: 0.8; letter-spacing: 1.5px; text-transform: uppercase; }

        .info-cards {
          padding: 80px 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        .info-card {
          padding: 50px 30px;
          border-radius: 20px;
          color: white;
          text-align: center;
          transition: transform 0.3s;
        }
        .info-card:hover { transform: translateY(-5px); }
        .info-card h3 { font-size: 2.2rem; margin-bottom: 15px; font-family: var(--font-accent); color: white; }
        .info-card p { font-size: 1rem; line-height: 1.6; opacity: 0.95; }
        .info-card.about { background-color: #4BAF47; }
        .info-card.contact { background-color: #C1D63F; color: var(--dark); }
        .info-card.contact h3 { color: var(--dark); }
        .info-card.address { background-color: #F7C35F; color: var(--dark); }
        .info-card.address h3 { color: var(--dark); }

        .form-section {
          background-color: #F9F8F4;
          padding-bottom: 120px;
          padding-top: 20px;
        }
        
        .contact-box {
          display: flex;
          align-items: stretch;
          flex-wrap: wrap;
          background: #ffffff;
          border-radius: 40px;
          overflow: hidden;
          margin-top: -60px;
          position: relative;
          z-index: 10;
          box-shadow: 0 15px 50px rgba(0,0,0,0.08);
        }
        
        .map-container {
          flex: 1;
          min-width: 450px;
          position: relative;
          background: #e5e3df;
        }
        
        #leaflet-map {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          height: 100%;
          width: 100%;
        }
        
        .form-container {
          flex: 1;
          min-width: 450px;
          padding: 80px 60px;
          background: #fbfbf4;
          background-image: url('https://www.transparenttextures.com/patterns/pinstriped-suit.png');
        }
        
        .form-container .handwriting { color: var(--secondary); font-size: 2rem; margin-bottom: 5px; }
        .form-container h2 { font-size: 3.5rem; margin-bottom: 40px; color: var(--dark); font-weight: 800; line-height: 1.1; }
        
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
        
        /* FIXED: Added color and border for visibility */
        .input-field {
          background: white;
          border: 1px solid #e4e2d9;
          padding: 22px 25px;
          border-radius: 15px;
          font-family: inherit;
          font-size: 1rem;
          outline: none;
          width: 100%;
          color: var(--dark);
          font-weight: 500;
          transition: border-color 0.3s ease;
        }
        .input-field:focus {
          border-color: var(--primary);
        }
        .input-field::placeholder {
          color: #a4a39d;
        }

        .textarea-field {
          background: white;
          border: 1px solid #e4e2d9;
          padding: 22px 25px;
          border-radius: 15px;
          font-family: inherit;
          font-size: 1rem;
          outline: none;
          width: 100%;
          height: 200px;
          resize: none;
          margin-bottom: 30px;
          color: var(--dark);
          font-weight: 500;
          transition: border-color 0.3s ease;
        }
        .textarea-field:focus {
          border-color: var(--primary);
        }
        .textarea-field::placeholder {
          color: #a4a39d;
        }
        
        .submit-btn {
          background: var(--primary);
          color: white;
          border: none;
          padding: 20px 45px;
          border-radius: 15px;
          font-weight: 800;
          font-size: 1.1rem;
          cursor: pointer;
          transition: 0.3s;
        }
        .submit-btn:hover { background: var(--dark); transform: translateY(-3px); }

        @media (max-width: 991px) {
          .info-cards { grid-template-columns: 1fr; padding: 40px 20px; }
          .contact-box { flex-direction: column; margin-top: 0; border-radius: 20px; }
          .map-container, .form-container { min-width: 100%; flex: none; }
          .map-container { height: 400px; }
          #leaflet-map { position: relative; height: 400px; }
          .form-row { grid-template-columns: 1fr; }
          .contact-banner h1 { font-size: 2.8rem; }
          .form-container { padding: 40px 25px; }
          .form-container h2 { font-size: 2.5rem; }
        }
      `}</style>

      <section className="contact-banner">
        <div className="breadcrumb">HOME / CONTACT</div>
        <h1>Contact</h1>
      </section>

      <div className="container">
        <div className="info-cards">
          <div className="info-card about">
            <h3>About</h3>
            <p>Lorem ipsum is simply free text used by copytypinh refreshing. Neque porro est qui</p>
          </div>
          <div className="info-card contact">
            <h3>Contact</h3>
            <p>+1- (246) 333-0079</p>
            <p>support@agrios.com</p>
            <p>Mon - Fri: 7:00 am - 6:00 pm</p>
          </div>
          <div className="info-card address">
            <h3>Address</h3>
            <p>380 St Kilda Road Golden Street, Melbourne, Victoria, Australia</p>
          </div>
        </div>
      </div>

      <section className="form-section">
        <div className="container">
          <div className="contact-box">
            <div className="map-container">
               <div id="leaflet-map"></div>
            </div>
            
            <div className="form-container">
              <span className="handwriting">Contact us</span>
              <h2>Write a Message</h2>
              
              <form onSubmit={e => e.preventDefault()}>
                <div className="form-row">
                  <input type="text" placeholder="Name" className="input-field" required />
                  <input type="email" placeholder="Email Address" className="input-field" required />
                </div>
                <textarea placeholder="Write a Message" className="textarea-field" required></textarea>
                <button type="submit" className="submit-btn">Send a Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
