import ContactHero from '../views/contactViews/ContactHero';
import ContactForm from '../views/contactViews/ContactForm';
import ContactFaq from '../views/contactViews/ContactFaq';

const Contact = () => (
  <main>
    <ContactHero />
    <section className="section" style={{ paddingTop: '2rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
          <ContactForm />
        </div>
        <ContactFaq />
      </div>
    </section>
  </main>
);

export default Contact;
