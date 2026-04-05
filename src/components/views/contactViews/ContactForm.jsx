import { useState } from 'react';
import { useToast } from '../../../context/ToastContext';

const CONTACT_CARDS = [
  { icon: '📧', title: 'Email Us', value: 'support@devhub.io', sub: 'We reply within 2 hours' },
  { icon: '📞', title: 'Call Us', value: '+1 (800) DEV-HUB1', sub: 'Mon–Fri, 9am–6pm EST' },
  { icon: '📍', title: 'Visit Us', value: '123 Tech Avenue, SF, CA 94105', sub: 'Open by appointment' },
];

const ContactForm = () => {
  const { showToast } = useToast();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    if (!form.firstName || !form.email || !form.subject || !form.message) {
      showToast('Please fill in all required fields', 'error'); return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
    showToast('Message sent successfully!', 'success');
  };

  return (
    <>
      {/* Info column */}
      <div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text)' }}>How to Reach Us</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          {CONTACT_CARDS.map(c => (
            <div key={c.title} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.25rem', display: 'flex', alignItems: 'flex-start', gap: 12, transition: 'all var(--transition)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}>
              <div style={{ width: 44, height: 44, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>{c.icon}</div>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 2, fontSize: '0.9rem' }}>{c.title}</div>
                <div style={{ color: 'var(--accent)', fontSize: '0.85rem', marginBottom: 2 }}>{c.value}</div>
                <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{c.sub}</div>
              </div>
            </div>
          ))}
        </div>
        <div>
          <h4 style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--muted)', marginBottom: 12 }}>Follow Us</h4>
          <div style={{ display: 'flex', gap: 8 }}>
            {['𝕏', 'in', 'IG', 'YT'].map(s => (
              <a key={s} href="/#" style={{ width: 40, height: 40, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', textDecoration: 'none', fontWeight: 700, fontSize: '0.85rem', transition: 'all var(--transition)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)'; }}>
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Form column */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
        {sent ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
            <h3 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Message Sent!</h3>
            <p style={{ color: 'var(--muted)' }}>We'll get back to you within 24 hours.</p>
            <button className="btn btn-outline" style={{ marginTop: '1.5rem' }} onClick={() => { setSent(false); setForm({ firstName: '', lastName: '', email: '', subject: '', message: '' }); }}>Send Another</button>
          </div>
        ) : (
          <>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', background: 'linear-gradient(90deg,var(--accent),var(--accent2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Send a Message</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">First Name *</label>
                  <input className="form-control" placeholder="John" value={form.firstName} onChange={e => set('firstName', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name *</label>
                  <input className="form-control" placeholder="Doe" value={form.lastName} onChange={e => set('lastName', e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input type="email" className="form-control" placeholder="john@example.com" value={form.email} onChange={e => set('email', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Subject *</label>
                <select className="form-control" value={form.subject} onChange={e => set('subject', e.target.value)}>
                  <option value="">Select a topic...</option>
                  {['Order Support', 'Product Inquiry', 'Return & Refund', 'Technical Support', 'Partnership', 'Other'].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Message *</label>
                <textarea className="form-control" rows={5} placeholder="Tell us how we can help you..." value={form.message} onChange={e => set('message', e.target.value)} />
              </div>
              <button className="btn btn-primary w-full" style={{ justifyContent: 'center' }} onClick={handleSubmit} disabled={loading}>
                {loading ? '⏳ Sending...' : '📨 Send Message'}
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default ContactForm;
