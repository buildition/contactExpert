
import { useNavigate } from "react-router-dom";
import LandingHeader from "../components/LandingHeader";
import Footer from "../components/Footer";
import "./ContactUs.css";

function ContactUs() {
  const navigate = useNavigate();

  return (
    <div className="contact-us-page">
      <LandingHeader
        onLogin={() => navigate("/login")}
        activePage="none"
      />

      <main className="contact-us-container">
        <div className="contact-us-heading">
          <h1>Contact Us</h1>
          <p>
            We'd love to hear from you! Get in touch with us
            for any questions, feedback, or assistance.
          </p>
        </div>

        <div className="contact-us-content">
          <div className="contact-info-card">
            <div className="contact-info-icon">
              <i className="fa-solid fa-location-dot">📍</i>
            </div>
            <h2>Our Address</h2>
            <p>
              Block No. 833, Contact Expert, RAI TOWER,
              near Kasturchand Park, Tent Line, Mohan Nagar,
              Nagpur, Maharashtra 440001
            </p>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">
              <i className="fa-solid fa-phone">📞</i>
            </div>
            <h2>Mobile Number</h2>
            <a href="tel:+919356714486">
              +91 9356714486
            </a>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">
              <i className="fa-solid fa-envelope">✉️</i>
            </div>
            <h2>Email Address</h2>
            <a href="mailto:support.expertcontact@gmail.com">
              support.expertcontact@gmail.com
            </a>
          </div>
        </div>

        <div className="contact-us-note">
          <h2>We're Here to Help!</h2>
          <p>
            Have a question or need assistance with ContactExpert?
            Feel free to call or email us. Our team will be happy
            to assist you.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ContactUs;
