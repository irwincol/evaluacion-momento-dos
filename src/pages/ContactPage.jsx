import ContactForm from "../components/ContactForm";
import ContactInfo from "../components/ContactInfo";
import SectionTitle from "../components/SectionTitle";

function ContactPage() {
  return (
    <section className="section section--inner-page">
      <div className="container">
        <SectionTitle
          title="CONTACTO"
          description="¿Tienes alguna pregunta? Nos encantaria escucharte"
        />

        <div className="contact-grid">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default ContactPage;
