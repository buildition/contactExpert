import contactLinkWhiteLogo from "../assets/images/ContactExpert_White_Logo.png";
import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
      <footer className="landing-footer">
        <Link to="/" className="footer-logo">
          <img src={contactLinkWhiteLogo} alt="ContactExpert Logo" />
        </Link>

        <nav className="footer-links">
          <Link to="/">Home</Link>
          <span>|</span>
          <Link to="/signup">Register</Link>
          <span>|</span>
          <Link to="/about">About Us</Link>
          <span>|</span>
          <Link to="/contact">Contact Us</Link>
          <span>|</span>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <span>|</span>
          <Link to="/terms">Terms & Conditions</Link>
        </nav>


        <div className="footer-social">
          {/* Facebook */}
          {/* <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 21v-8h3l.5-4H15V7c0-1.2.4-2 2-2h2V1.5C18 1.3 17 1 15.5 1 12.5 1 11 2.8 11 6v3H8v4h3v8z" />
            </svg>
          </a> */}

          {/* YouTube */}
          <a href="https://www.youtube.com/@ContactExpertIndia" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="5" width="20" height="14" rx="4" />
              <path d="m10 9 5 3-5 3z" />
            </svg>
          </a>

          {/* WhatsApp */}
          <a href="https://wa.me/919356714486" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5Z" />
              <path d="M8.5 8.2c.3-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2.1 2 .2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.6.5-1-.1-2.1-.6-3.4-1.5-1.2-.8-2.2-2-2.8-3.1-.5-1-.7-1.9-.4-2.5z" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/contactexpert.in?utm_source=qr&lqvp=MW41cDc0OXdwNXZwOA=="
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>


        {/* <div className="footer-languages">
          <span>Available in:</span>
          <div>
            <button onClick={() => setLanguage("English")}>English</button>
            <button onClick={() => setLanguage("हिन्दी")}>हिन्दी</button>
            <button onClick={() => setLanguage("मराठी")}>मराठी</button>
          </div>
        </div> */}
      </footer>
  );
}

export default Footer;