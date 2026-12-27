import { useEffect, useRef } from "react";
import contactExpertLogo from "./assets/images/ContactExpert_Logo.png";
import "./DashboardHeader.css";
import { useNavigate } from "react-router-dom";

type DashboardHeaderProps = {
  user: {
    name: string;
    profession: string;
  };
  onLogout: () => void;
  onProfileClick?: () => void;
  onPrivacyClick?: () => void;
  profileLabel?: string;
  pendingRequestCount?: number;
  onNotificationClick?: () => void;
  onAcceptedContactsClick?: () => void; // Add this
};

function DashboardHeader({
  user,
  onLogout,
  onProfileClick,
  onPrivacyClick,
  profileLabel = "My Profile",
  pendingRequestCount = 0,
  onNotificationClick,
  onAcceptedContactsClick,
}: DashboardHeaderProps) {
  const profileDropdownRef = useRef<HTMLDetailsElement>(null);

  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate("/dashboard");
  };

  // Close dropdown when clicking outside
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

  const closeDropdown = () => {
    profileDropdownRef.current?.removeAttribute("open");
  };

  const handleProfileClick = () => {
    closeDropdown();
    onProfileClick?.();
  };

  const profession =
    user.profession?.replace(/_/g, " ") || "Member";

  return (
    <header className="welcome-header">
      {/* Logo */}
      <div className="dashboard-brand">
        <img
          src={contactExpertLogo}
          alt="Contact Link"
          onClick={handleLogoClick}
          style={{ cursor: "pointer" }}
          className="brand-logo dashboard-logo"
        />
      </div>
{/* Notification Bell */}
{/* Header Right Section */}
<div className="header-right-section">

  {/* Outline Notification Bell */}
  <button
    type="button"
    className="header-notification-btn"
    onClick={onNotificationClick}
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
      <span className="header-notification-count">
        {pendingRequestCount > 99 ? "99+" : pendingRequestCount}
      </span>
    )}
  </button>

  {/* User Profile Dropdown */}
  <details
    className="header-profile-dropdown"
    ref={profileDropdownRef}
  >
        <summary className="header-profile-trigger">
          <div className="header-user-avatar">
            {user.name?.charAt(0).toUpperCase() || "U"}
          </div>

          <span className="header-dropdown-arrow">⋮</span>
        </summary>

        <div className="header-profile-card">
          <div className="header-profile-heading">
            <div className="header-user-avatar large">
              {user.name?.charAt(0).toUpperCase() || "U"}
            </div>

            <div className="header-profile-user-info">
              <h3>{user.name || "User"}</h3>
              <span>{profession}</span>
            </div>
          </div>

          <div className="profile-menu-options">
            <button
              type="button"
              className="profile-menu-item"
              onClick={handleProfileClick}
            >
              <span>{profileLabel}</span>
              <span className="profile-menu-arrow">›</span>
            </button>
            <button
              type="button"
              className="profile-menu-item"
              onClick={() => {
                closeDropdown();
                onPrivacyClick?.();
              }}
            >
              <span>Privacy Setting</span>
              <span className="profile-menu-arrow">›</span>
            </button>
            <button
              type="button"
              className="profile-menu-item"
              onClick={() => {
                closeDropdown();
                onAcceptedContactsClick
                  ? onAcceptedContactsClick()
                  : navigate("/accepted-contacts");
              }}
            >
              <span>View Accepted Contacts</span>
              <span className="profile-menu-arrow">›</span>
            </button>
          </div>

          <hr />

          <button
            type="button"
            className="profile-logout-btn"
            onClick={onLogout}
          >
            <span>↪</span>
            Logout
          </button>
        </div>
      </details>
      </div>
    </header>
  );
}

export default DashboardHeader;
