import { useNavigate } from "react-router-dom";
import LandingHeader from "../components/LandingHeader";
import Footer from "../components/Footer";
import "./AboutUs.css";

type AboutUsProps = {
  user?: {
    name: string;
    profession: string;
  };
  onLogout?: () => void;
  pendingRequestCount?: number;
};

function AboutUs({
  user,
  onLogout,
  pendingRequestCount = 0,
}: AboutUsProps) {
  const navigate = useNavigate();

  return (
    <div className="about-us-page">
        <LandingHeader
          onLogin={() => navigate("/login")}
          onGetStarted={() => navigate("/signup")}
          user={user}
          onLogout={onLogout}
          onProfileClick={() => navigate("/profile")}
          onPrivacyClick={() => navigate("/privacy")}
          onAcceptedContactsClick={() => navigate("/accepted-contacts")}
          onNotificationClick={() => navigate("/pending-requests")}
          pendingRequestCount={pendingRequestCount}
          activePage="none"
        />

      <main>
        {/* About Hero */}
        <section className="about-hero">
          <div className="about-hero-content">
            <span className="about-tag">ABOUT CONTACTEXPERT</span>
            <h1>
              Connecting People with
              <span> Trusted Local Experts</span>
            </h1>
            <p>
              ContactExpert makes it easier to discover and connect
              with local service providers. Our goal is to bring
              customers and professionals closer through a simple,
              convenient, and accessible platform.
            </p>
          </div>
        </section>

        {/* Who We Are */}
        <section className="about-section who-we-are">
          <div className="about-section-content">
            <div className="about-section-text">
              <span className="about-tag">WHO WE ARE</span>
              <h2>Your Local Service Connection Platform</h2>
              <p>
                ContactExpert is a platform designed to help people
                find local professionals and service providers for
                their everyday needs.
              </p>
              <p>
                Whether you are looking for a plumber, electrician,
                carpenter, cook, maid, painter, driver, or other
                local professional, ContactExpert helps you discover
                service providers and connect with them directly.
              </p>
              <p>
                We believe finding the right person for a service
                should be simple, quick, and convenient.
              </p>
            </div>

            <div className="about-highlight-box">
              <div className="about-highlight-icon">🤝</div>
              <h3>Local Services. Just a Click Away!</h3>
              <p>
                Bringing customers and local service professionals
                closer through easy discovery and direct communication.
              </p>
            </div>
          </div>
        </section>

        {/* Vision and Mission */}
        <section className="vision-mission-section">
          <div className="about-section-heading">
            <span className="about-tag">OUR PURPOSE</span>
            <h2>Our Vision &amp; Mission</h2>
            <p>
              Building better connections between people and local
              service professionals.
            </p>
          </div>

          <div className="vision-mission-grid">
            <div className="vision-mission-card">
              <div className="vision-mission-icon">🌟</div>
              <h3>Our Vision</h3>
              <p>
                To become a trusted and accessible platform that
                connects people with local service professionals,
                making it easier for everyone to find the right
                expertise whenever they need it.
              </p>
              <p>
                We envision a connected community where local
                professionals can increase their visibility and
                people can discover services with confidence.
              </p>
            </div>

            <div className="vision-mission-card">
              <div className="vision-mission-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                Our mission is to simplify the process of finding
                and connecting with local service providers through
                an easy-to-use digital platform.
              </p>
              <p>
                We aim to provide convenient service discovery,
                direct communication, privacy-conscious contact
                options, and opportunities for professionals to
                showcase their services.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="why-choose-section">
          <div className="about-section-heading">
            <span className="about-tag">WHY CONTACTEXPERT</span>
            <h2>Why Choose ContactExpert?</h2>
            <p>
              Making local service discovery easier and more convenient.
            </p>
          </div>

          <div className="why-choose-grid">
            <div className="why-choose-card">
              <div className="why-choose-icon">🔎</div>
              <h3>Easy Discovery</h3>
              <p>
                Find local professionals based on the service
                you are looking for and your location.
              </p>
            </div>

            <div className="why-choose-card">
              <div className="why-choose-icon">📞</div>
              <h3>Direct Contact</h3>
              <p>
                Connect directly with service providers to
                discuss your requirements.
              </p>
            </div>

            <div className="why-choose-card">
              <div className="why-choose-icon">🔒</div>
              <h3>Privacy Options</h3>
              <p>
                Manage your contact visibility with available
                privacy settings and contact request options.
              </p>
            </div>

            <div className="why-choose-card">
              <div className="why-choose-icon">💼</div>
              <h3>Professional Visibility</h3>
              <p>
                Give local professionals an opportunity to
                showcase their services and reach more people.
              </p>
            </div>
          </div>
        </section>

        {/* Closing Section */}
        <section className="about-cta-section">
          <h2>Let's Build Better Local Connections!</h2>
          <p>
            Whether you need a service or want to showcase your
            professional skills, ContactExpert is here to help
            you connect.
          </p>
          <button
            type="button"
            onClick={() => navigate("/signup")}
          >
            Get Started
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default AboutUs;
