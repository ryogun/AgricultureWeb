
import React, { useState } from 'react';

const ChevronDownIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
);
const ChevronUpIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
);

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "How do you ensure organic quality?", a: "We follow strict guidelines and perform regular soil testing to ensure no chemical pesticides are used in our farms. Every product is certified by organic standards agencies." },
    { q: "Do you offer delivery to cities?", a: "Yes, we have a dedicated fast delivery network that brings fresh products from our farms directly to your doorstep in major cities within 24 hours of harvest." },
    { q: "Can I visit your farms for a tour?", a: "Absolutely! We encourage farm tours every weekend so you can see exactly where and how your food is being grown naturally. Please book in advance through our contact page." }
  ];

  return (
    <section className="section-padding" style={{background: '#F9F8F4'}}>
      <div className="container">
        <div style={{textAlign: 'center', marginBottom: '60px'}}>
          <p className="handwriting">Questions & Answers</p>
          <h2 style={{fontSize: '3rem', fontWeight: '800'}}>Frequently Asked Questions</h2>
        </div>

        <div style={{maxWidth: '850px', margin: '0 auto'}}>
          {faqs.map((faq, i) => (
            <div key={i} style={{
              background: 'white', 
              marginBottom: '20px', 
              borderRadius: '20px', 
              overflow: 'hidden',
              boxShadow: 'none',
              border: openIndex === i ? '1px solid var(--primary)' : '1px solid #eee',
              transition: 'var(--transition)'
            }}>
              <div 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                style={{
                  padding: '25px 35px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  userSelect: 'none',
                  background: openIndex === i ? 'rgba(75, 175, 71, 0.03)' : 'transparent'
                }}
              >
                <span style={{
                  fontSize: '1.25rem', 
                  fontWeight: '700', 
                  color: openIndex === i ? 'var(--primary)' : 'var(--dark)',
                  transition: '0.3s'
                }}>
                  {faq.q}
                </span>
                <div style={{
                  color: openIndex === i ? 'var(--primary)' : 'var(--gray)',
                  transition: '0.3s'
                }}>
                  {openIndex === i ? <ChevronUpIcon /> : <ChevronDownIcon />}
                </div>
              </div>
              <div style={{
                maxHeight: openIndex === i ? '200px' : '0',
                overflow: 'hidden',
                transition: 'all 0.4s ease-in-out',
                opacity: openIndex === i ? 1 : 0
              }}>
                <div style={{
                  padding: '0 35px 30px',
                  color: 'var(--gray)',
                  fontSize: '1.1rem',
                  lineHeight: '1.8'
                }}>
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
