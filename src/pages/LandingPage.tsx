
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";
import LandingHeader from "../components/LandingHeader";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";

const popularServices = [
  { name: "Plumber", icon: "🚰" },
  { name: "Electrician", icon: "⚡" },
  { name: "Maid", icon: "🧹" },
  { name: "Cook", icon: "👨‍🍳" },
  { name: "Laundry", icon: "🧺" },
  { name: "Milkman", icon: "🥛" },
  { name: "Security Guard", icon: "🛡️" },
  { name: "Pujari", icon: "🛕" },
  { name: "Carpenter", icon: "🔧" },
  { name: "Painter", icon: "🖌️" },
  { name: "Driver", icon: "🚘" },
];

const categories = [
  { name: "Household Services", description: "Maid, Cook, Laundry", icon: "🏠" },
  { name: "Home Repair", description: "Plumber, Electrician", icon: "🛠️" },
  { name: "Daily Needs", description: "Milk, Grocery, Water", icon: "🛒" },
  { name: "Security", description: "Guard, Watchman", icon: "🛡️" },
  { name: "Religious Services", description: "Pandit, Pujari", icon: "🪷" },
  { name: "Healthcare", description: "Doctor, Nurse", icon: "❤️" },
  { name: "Family Care", description: "Babysitter, Caretaker", icon: "👶" },
  { name: "Vehicle Services", description: "Driver, Mechanic", icon: "🚙" },
  { name: "Education", description: "Tutor, Teacher", icon: "🎓" },
  { name: "Beauty & Personal Care", description: "Barber, Beautician", icon: "✂️" },
  { name: "Food & Catering", description: "Tiffin, Cook", icon: "🍴" },
  { name: "Events", description: "Photographer, Decorator", icon: "🎉" },
];

type LandingPageProps = {
  onGetStarted: () => void;
  onLogin: () => void;
};

function LandingPage({
  onGetStarted,
  onLogin,
}: LandingPageProps) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  // const [language, setLanguage] = useState("English");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = new URLSearchParams({
      search,
      location,
    });

    window.location.href = `/experts?${params.toString()}`;
  };

  const handleServiceClick = (service: string) => {
    window.location.href = `/experts?search=${encodeURIComponent(service)}`;
  };

  return (
    <div className="landing-page">

      {/* HEADER */}
      <LandingHeader
        onLogin={onLogin}
        onGetStarted={onGetStarted}
        activePage="home"
      />

      {/* HERO SECTION */}
      <section className="landing-hero">
        <div className="hero-content">
          <h1>
            Find the Right Expert
            <span>Near You</span>
          </h1>

          <p className="hero-description">
            Connect directly with trusted local service providers.
          </p>

          <SearchBar />

          <div className="hero-features">
            <span>🛡️ Trusted Professionals</span>
            <span>🤝 Direct Contact</span>
            <span>⭐ Quality Services</span>
          </div>
        </div>

        {/* <div className="hero-visual">
          <div className="hero-tagline">
            Local Services.
            <br />
            Just a Click Away!
          </div>

          <div className="family-illustration">
            <div className="family-circle">
              <span>👨‍👩‍👧</span>
            </div>
          </div>
        </div> */}
      </section>

      {/* POPULAR SERVICES */}
      <section className="landing-section popular-section">
        <h2 className="section-heading">Popular Services</h2>

        <div className="popular-services">
          {popularServices.map((service) => (
            <button
              type="button"
              className="service-card"
              key={service.name}
              onClick={() => handleServiceClick(service.name)}
            >
              <span className="service-icon">{service.icon}</span>
              <span>{service.name}</span>
            </button>
          ))}

          <a href="/categories" className="view-all-card">
            <span>⠿</span>
            View All
            <span>→</span>
          </a>
        </div>
      </section>

      {/* BROWSE CATEGORIES + EXPERT BANNER */}
      <section className="landing-section browse-section">
        <div className="browse-categories">
          <div className="section-title-row">
            <h2 className="section-heading">Browse Categories</h2>
            <a href="/categories">View All Categories →</a>
          </div>

          <div className="categories-grid">
            {categories.map((category) => (
              <a
                href={`/categories?name=${encodeURIComponent(category.name)}`}
                className="category-card"
                key={category.name}
              >
                <span className="category-icon">{category.icon}</span>
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="expert-banner">
          <div className="expert-banner-content">
            <h2>Are you a Service Provider?</h2>
            <p>
              Register your business and connect directly with customers
              in your area.
            </p>
            <a href="/register-expert" className="expert-register-btn">
              Register as an Expert →
            </a>
          </div>

          <div className="expert-banner-icon">👷</div>
        </div>
      </section>

      {/* Reusable Footer */}
      <Footer />

    </div>
  );
}

export default LandingPage;
