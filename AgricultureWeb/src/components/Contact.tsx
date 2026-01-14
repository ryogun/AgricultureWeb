
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section className="section-padding">
      <div className="container">
        <div style={{
          display: 'flex', 
          flexWrap: 'wrap', 
          padding: '0', 
          overflow: 'hidden', 
          background: 'white', 
          borderRadius: '40px', 
          boxShadow: 'none'
        }}>
          <style>{`
            .home-form-control {
              width: 100%; 
              background: #f9f8f4; 
              border: 1px solid #e4e2d9; 
              border-radius: 12px;
              padding: 18px 25px; 
              color: var(--dark); 
              font-family: var(--font-main);
              font-size: 1rem; 
              outline: none; 
              transition: var(--transition);
            }
            .home-form-control:focus {
              border-color: var(--primary);
              background: white;
            }
            .home-form-control::placeholder {
              color: #a4a39d;
            }
          `}</style>
          
          {/* Map Side */}
          <div style={{flex: '1', minWidth: '350px', height: '600px'}}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.01911248!2d-122.4194!3d37.7749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzI5LjYiTiAxMjLCsDI1JzA5LjgiVw!5e0!3m2!1sen!2sus!4v1625470000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, display: 'block' }} 
              allowFullScreen={true} 
              loading="lazy"
              title="Google Map"
            ></iframe>
          </div>

          {/* Form Side */}
          <div style={{flex: '1', minWidth: '350px', padding: '70px 60px', background: '#ffffff'}}>
            <span className="handwriting">Contact us</span>
            <h2 style={{fontSize: '3rem', fontWeight: '800', marginBottom: '40px', color: '#1F1E17'}}>
              Write a Message
            </h2>
            
            <form className="flex-column" style={{gap: '20px'}}>
              <div className="grid grid-2" style={{gap: '20px'}}>
                <input type="text" placeholder="Name" className="home-form-control" />
                <input type="email" placeholder="Email Address" className="home-form-control" />
              </div>
              <textarea 
                placeholder="Write a Message" 
                rows={6} 
                className="home-form-control" 
                style={{resize: 'none'}}
              ></textarea>
              <div style={{marginTop: '10px'}}>
                <button 
                  className="btn" 
                  style={{
                    padding: '20px 45px', 
                    fontSize: '1.1rem', 
                    borderRadius: '15px'
                  }}
                  onClick={(e) => e.preventDefault()}
                >
                  Send a Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
