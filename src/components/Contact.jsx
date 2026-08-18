import { useInView } from '../hooks/useInView';
import './Contact.css';

export default function Contact() {
  const [ref, inView] = useInView();

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className={`container contact__inner reveal ${inView ? 'visible' : ''}`}>
        <div className="contact__main">
          <p className="eyebrow">Visit Us</p>
          <div className="divider-line" />
          <h2 className="section-heading">Make your celebration extraordinary</h2>
          <p className="contact__text">
            Visit our showroom to experience our full collection in person. Our team
            is ready to help you curate the perfect display for your celebration.
          </p>
          <div className="contact__actions">
            <a href="tel:+919876543210" className="btn btn-primary">
              Contact Us
            </a>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Visit Our Store
            </a>
          </div>
        </div>

        <div className="contact__details">
          <div className="contact__detail">
            <span className="contact__label">Phone</span>
            <a href="tel:+919876543210">+91 98765 43210</a>
          </div>
          <div className="contact__detail">
            <span className="contact__label">WhatsApp</span>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
            >
              Message us
            </a>
          </div>
          <div className="contact__detail">
            <span className="contact__label">Location</span>
            <address>
              42 Festival Road, Sivakasi
              <br />
              Tamil Nadu 626123, India
            </address>
          </div>
          <div className="contact__detail">
            <span className="contact__label">Hours</span>
            <p>
              Mon – Sat: 9:00 AM – 8:00 PM
              <br />
              Sun: 10:00 AM – 6:00 PM
            </p>
          </div>
          <div className="contact__detail">
            <span className="contact__label">Follow</span>
            <div className="contact__social">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                YouTube
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
