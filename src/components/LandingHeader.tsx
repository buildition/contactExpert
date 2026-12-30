
import { useEffect, useState } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleSignup = () => {
    setMenuOpen(false);

    if (onGetStarted) {
      onGetStarted();
    } else {
      window.location.href = "/signup";
    }
  };

  const handleLogin = () => {
    setMenuOpen(false);
    onLogin();
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className="landing-header">

        {/* Mobile hamburger button */}
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Logo */}
        <Link to="/" className="landing-logo" onClick={closeMenu}>
          <img src={contactExpertLogo} alt="ContactExpert Logo" />
        </Link>

        {/* Desktop navigation */}
        <nav className="landing-nav">
          <Link
            to="/"
            className={activePage === "home" ? "active-nav" : ""}
          >
            Home
          </Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </nav>

        {/* Desktop actions */}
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

        {/* Desktop download button */}
        <div className="hero-actions">
          <InstallAppButton />
        </div>
      </header>

      {/* Mobile drawer overlay */}
      <div
        className={`mobile-menu-overlay ${menuOpen ? "show" : ""}`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      />

      {/* Mobile left drawer */}
      <aside className={`mobile-menu-drawer ${menuOpen ? "open" : ""}`}>

        <div className="mobile-drawer-header">
          <img
            src={contactExpertLogo}
            alt="ContactExpert"
          />

          <button
            type="button"
            className="mobile-menu-close"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            &times;
          </button>
        </div>

        <nav className="mobile-drawer-nav">

          <Link
            to="/"
            className={activePage === "home" ? "active" : ""}
            onClick={closeMenu}
          >
            Home
          </Link>

          <Link to="/about" onClick={closeMenu}>
            About Us
          </Link>

          <Link to="/contact" onClick={closeMenu}>
            Contact Us
          </Link>

        </nav>

        <div className="mobile-drawer-actions">

          <button
            type="button"
            className="drawer-login-btn"
            onClick={handleLogin}
          >
            Login
          </button>

          <button
            type="button"
            className="drawer-signup-btn"
            onClick={handleSignup}
          >
            Sign Up
          </button>

        </div>

        <div className="mobile-drawer-download">
          <InstallAppButton />
        </div>

        <div className="mobile-drawer-footer">
          Local Services. Just a Click Away!
        </div>

      </aside>
    </>
  );
}

export default LandingHeader;
