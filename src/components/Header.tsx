
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import contactExpertLogo from "../assets/images/ContactExpert_Logo.png";
import InstallAppButton from "../pages/InstallAppButton";
import "./Header.css";

type HeaderProps = {
  onLogin: () => void;
  onGetStarted?: () => void;
  activePage?: "home" | "about" | "contact" | "none";

  // Logged-in user details
  user?: {
    name: string;
    profession: string;
  };

  onLogout?: () => void;
  onProfileClick?: () => void;
  onPrivacyClick?: () => void;
  onAcceptedContactsClick?: () => void;
  onNotificationClick?: () => void;
  pendingRequestCount?: number;
  profileLabel?: string;
};

function Header({
  onLogin,
  onGetStarted,
  activePage = "home",
  user,
  onLogout,
  onProfileClick,
  onPrivacyClick,
  onAcceptedContactsClick,
  onNotificationClick,
  pendingRequestCount = 0,
  profileLabel = "My Profile",
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const profileDropdownRef = useRef<HTMLDetailsElement>(null);
  const navigate = useNavigate();

  const isLoggedIn = Boolean(user);
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const dropdown = profileDropdownRef.current;

      if (dropdown && !dropdown.contains(event.target as Node)) {
        dropdown.open = false;
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const closeDropdown = () => {
    profileDropdownRef.current?.removeAttribute("open");
  };

  const handleSignup = () => {
    closeMenu();

    if (onGetStarted) {
      onGetStarted();
    } else {
      navigate("/signup");
    }
  };

  const handleLogin = () => {
    closeMenu();
    onLogin();
  };

  const handleProfileClick = () => {
    closeDropdown();
    closeMenu();

    if (onProfileClick) {
      onProfileClick();
    } else {
      navigate("/profile");
    }
  };

  const handlePrivacyClick = () => {
    closeDropdown();
    closeMenu();

    if (onPrivacyClick) {
      onPrivacyClick();
    } else {
      navigate("/privacy");
    }
  };

  const handleAcceptedContactsClick = () => {
    closeDropdown();
    closeMenu();

    if (onAcceptedContactsClick) {
      onAcceptedContactsClick();
    } else {
      navigate("/accepted-contacts");
    }
  };

  const profession =
    user?.profession?.replace(/_/g, " ") || "Member";

  const renderLoggedInActions = () => (
    <div className="landing-user-actions">

      <button
        type="button"
        className="landing-notification-btn"
        onClick={() => {
          closeMenu();
          onNotificationClick?.();
        }}
        title="Pending Contact Requests"
        aria-label="Pending contact requests"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path d="M10 21h4" />
        </svg>

        {pendingRequestCount > 0 && (
          <span className="landing-notification-count">
            {pendingRequestCount > 99 ? "99+" : pendingRequestCount}
          </span>
        )}
      </button>

      <details
        className="landing-profile-dropdown"
        ref={profileDropdownRef}
      >
        <summary
          className="landing-profile-trigger"
          aria-label="Open profile menu"
        >
          <span className="landing-user-avatar">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </span>
          <span className="landing-profile-arrow">⋮</span>
        </summary>

        <div className="landing-profile-card">
          <div className="landing-profile-heading">
            <span className="landing-user-avatar large">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </span>

            <div className="landing-profile-user-info">
              <h3>{user?.name || "User"}</h3>
              <span>{profession}</span>
            </div>
          </div>

          <div className="landing-profile-options">
            <button
              type="button"
              onClick={handleProfileClick}
            >
              <span>{profileLabel}</span>
              <span>›</span>
            </button>

            <button
              type="button"
              onClick={handlePrivacyClick}
            >
              <span>Privacy Setting</span>
              <span>›</span>
            </button>

            <button
              type="button"
              onClick={handleAcceptedContactsClick}
            >
              <span>View Accepted Contacts</span>
              <span>›</span>
            </button>
          </div>

          <hr />

          <button
            type="button"
            className="landing-profile-logout"
            onClick={() => {
              closeDropdown();
              closeMenu();
              onLogout?.();
            }}
          >
            ↪ Logout
          </button>
        </div>
      </details>
    </div>
  );

  return (
    <>
      <header className="landing-header">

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

        <Link
          to="/"
          className="landing-logo"
          onClick={closeMenu}
        >
          <img src={contactExpertLogo} alt="ContactExpert Logo" />
        </Link>

        <nav className="landing-nav">
          <Link
            to="/"
            className={
              activePage === "home" || location.pathname === "/experts"
                ? "active-nav"
                : ""
            }
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={activePage === "about" ? "active-nav" : ""}
          >
            About Us
          </Link>

          <Link
            to="/contact"
            className={activePage === "contact" ? "active-nav" : ""}
          >
            Contact Us
          </Link>
          {isLoggedIn && (
            <>
              <Link
                to="/my-contacts"
                className={location.pathname === "/my-contacts" ? "active-nav" : ""}
              >
                My Contacts
              </Link>

              <Link
                to="/expert-list"
                className={location.pathname === "/expert-list" ? "active-nav" : ""}
              >
                Expert List
              </Link>
            </>
          )}
        </nav>

        {/* Logged-out actions */}
        {!isLoggedIn && (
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
        )}

        {/* Logged-in actions */}
        {isLoggedIn && renderLoggedInActions()}

        {/* Download App button - visible for all users */}
        <div className="hero-actions">
          <div className="install-app-header">
            <InstallAppButton />
          </div>
        </div>
      </header>

      <div
        className={`mobile-menu-overlay ${menuOpen ? "show" : ""}`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      />

      <aside className={`mobile-menu-drawer ${menuOpen ? "open" : ""}`}>
        <div className="mobile-drawer-header">
          <Link to="/" onClick={closeMenu} className="landing-logo">
            <img src={contactExpertLogo} alt="ContactExpert" />
          </Link>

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
            className={
              activePage === "home" || location.pathname === "/experts"
                ? "active-nav"
                : ""
            }
            onClick={closeMenu}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={activePage === "about" ? "active-nav" : ""}
            onClick={closeMenu}
          >
            About Us
          </Link>

          <Link
            to="/contact"
            className={activePage === "contact" ? "active-nav" : ""}
            onClick={closeMenu}
          >
            Contact Us
          </Link>

          {isLoggedIn && (
            <>
              <Link
                to="/my-contacts"
                className={location.pathname === "/my-contacts" ? "active" : ""}
                onClick={closeMenu}
              >
                My Contacts
              </Link>

              <Link
                to="/expert-list"
                className={location.pathname === "/expert-list" ? "active" : ""}
                onClick={closeMenu}
              >
                Expert List
              </Link>
            </>
          )}

          <Link to="/privacy-policy" onClick={closeMenu}>
            Privacy Policy
          </Link>

          <Link to="/terms" onClick={closeMenu}>
            Terms &amp; Conditions
          </Link>
        </nav>

        {!isLoggedIn && (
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
        )}

        {/* Download App - visible for all users */}
        <div className="mobile-drawer-download">
          <div className="install-app-header">
            <InstallAppButton />
          </div>
        </div>

        {isLoggedIn && (
          <div className="mobile-drawer-actions">
            <button
              type="button"
              className="drawer-login-btn"
              onClick={handleProfileClick}
            >
              My Profile
            </button>

            <button
              type="button"
              className="drawer-login-btn"
              onClick={handlePrivacyClick}
            >
              Privacy Setting
            </button>

            <button
              type="button"
              className="drawer-login-btn"
              onClick={handleAcceptedContactsClick}
            >
              View Accepted Contacts
            </button>

            <button
              type="button"
              className="drawer-login-btn"
              onClick={() => {
                closeMenu();
                onLogout?.();
              }}
            >
              Logout
            </button>
          </div>
        )}

        <div className="mobile-drawer-footer">
          Local Services. Just a Click Away!
        </div>
      </aside>
    </>
  );
}

export default Header;
