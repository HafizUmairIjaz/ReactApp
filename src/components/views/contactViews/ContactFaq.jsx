import { useState } from 'react';

const FAQS = [
  { q: 'How long does shipping take?', a: 'Standard shipping takes 3–5 business days. Express shipping delivers within 24 hours for orders over $99.' },
  { q: 'What is your return policy?', a: 'We offer a 30-day hassle-free return policy. All products must be in original condition with packaging.' },
  { q: 'Are all products genuine?', a: 'Yes! Every product is sourced directly from manufacturers or authorized distributors with full warranties.' },
  { q: 'Do you offer price matching?', a: 'We match prices from major authorized retailers. Contact our support team with proof of the lower price.' },
  { q: 'How do I track my order?', a: 'Once shipped, you\'ll receive a tracking email. You can also check your order status in your account dashboard.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, Apple Pay, Google Pay, and buy-now-pay-later options.' },
];

const ContactFaq = () => {
  const [open, setOpen] = useState(null);

  return (
    <div style={{ marginTop: '4rem' }}>
      <div className="section-header">
        <p className="section-eyebrow">Quick Answers</p>
        <h2 className="section-title" style={{ fontSize: '2rem' }}>FAQ</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(400px,1fr))', gap: '1rem' }}>
        {FAQS.map((f, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: `1px solid ${open === i ? 'var(--accent)' : 'var(--border)'}`, borderRadius: 'var(--radius)', overflow: 'hidden', transition: 'all var(--transition)' }}>
            <button onClick={() => setOpen(open === i ? null : i)} style={{ width: '100%', padding: '1.25rem', background: 'none', border: 'none', color: 'var(--text)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', textAlign: 'left', gap: '1rem' }}>
              <span>{f.q}</span>
              <span style={{ color: 'var(--accent)', transition: 'transform 0.3s', transform: open === i ? 'rotate(45deg)' : 'none', flexShrink: 0, fontSize: '1.2rem' }}>+</span>
            </button>
            {open === i && (
              <div style={{ padding: '0 1.25rem 1.25rem', color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.7 }}>{f.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactFaq;
