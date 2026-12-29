
import contactExpertLogo from "../assets/images/ContactExpert_Logo.png";
import InstallAppButton from "../pages/InstallAppButton";
import { Link } from "react-router-dom";
import "./LandingHeader.css";

type LandingHeaderProps = {
  onLogin: () => void;
  onGetStarted?: () => void;
  activePage?: "home" | "none";
};

function LandingHeader({
  onLogin,
  onGetStarted,
  activePage = "home",
}: LandingHeaderProps) {
  const handleSignup = () => {
    if (onGetStarted) {
      onGetStarted();
    } else {
      window.location.href = "/signup";
    }
  };

  return (
    <header className="landing-header">
      <Link to="/" className="landing-logo">
        <img src={contactExpertLogo} alt="ContactExpert Logo" />
      </Link>

      <nav className="landing-nav">
        <Link to="/" className={activePage === "home" ? "active-nav" : ""}>
          Home
        </Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact Us</Link>
      </nav>

      <div className="landing-header-actions">
        <button
          type="button"
          className="login-btn"
          onClick={onLogin}
        >
          Login
        </button>

        <button
          type="button"
          className="signup-btn"
          onClick={handleSignup}
        >
          Sign Up
        </button>
      </div>

      <div className="hero-actions">
        <InstallAppButton />
      </div>
    </header>
  );
}

export default LandingHeader;
