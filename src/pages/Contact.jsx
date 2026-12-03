import PageBanner from "../components/PageBanner.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import ContactForm from "../components/pages/ContactForm.jsx";

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=London%20Eye&t=&z=12&ie=UTF8&iwloc=&output=embed";
const MAP_OPEN_URL = "https://www.google.com/maps/search/?api=1&query=London+Eye";

export default function Contact() {
  return (
    <>
      <PageBanner title="Contact" />
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionTitle script="Contact" title="Send Your Message" />
          </Reveal>

          <div className="row gy-4 align-items-stretch">
            <Reveal dir="left" className="col-lg-6">
              <ContactForm />
            </Reveal>

            <Reveal dir="right" className="col-lg-6">
              <div className="contact-map">
                <iframe
                  title="Lokasi TripZap"
                  src={MAP_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="contact-map-card">
                  <strong>London Eye</strong>
                  <span>Riverside Building, County Hall, Westminster Bridge Rd, London SE1 7PB, UK</span>
                  <a href={MAP_OPEN_URL} target="_blank" rel="noreferrer">
                    <i className="fa-solid fa-diamond-turn-right" /> Open in Maps
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
