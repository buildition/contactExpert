
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import contactLinkLogo from "./assets/images/Contact_Link_Logo.png";


type DashboardHeaderProps = {
  user: {
    name: string;
    profession: string;
  };
  onLogout: () => void;
  onProfileClick?: () => void;
  onPrivacyClick?: () => void;
  pendingRequestCount?: number;
  onNotificationClick?: () => void;
};

function DashboardHeader({
  user,
  onLogout,
  onProfileClick,
  onPrivacyClick,
  pendingRequestCount = 0,
  onNotificationClick,
}: DashboardHeaderProps) {
  const [showProfile, setShowProfile] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate("/dashboard");
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <header className="dashboard-header">
      <div className="dashboard-header-left">
      <img
        src={contactLinkLogo}
        alt="Contact Link"
        className="dashboard-logo"
        onClick={handleLogoClick}
        style={{ cursor: "pointer" }}
      />
      </div>

      <div className="dashboard-header-right">
        {/* Notification Bell */}
        <button
          type="button"
          className="notification-button"
          onClick={() => {
            onNotificationClick
              ? onNotificationClick()
              : navigate("/pending-requests");
          }}
          aria-label="Pending contact requests"
          title="Pending contact requests"
        >
          <span className="notification-bell">🔔</span>

          {pendingRequestCount > 0 && (
            <span className="notification-count">
              {pendingRequestCount > 99 ? "99+" : pendingRequestCount}
            </span>
          )}
        </button>

        {/* Profile Dropdown */}
        <div className="profile-dropdown-container" ref={dropdownRef}>
          <button
            type="button"
            className="profile-dropdown-trigger"
            onClick={() => setShowProfile((prev) => !prev)}
          >
            <span className="profile-avatar">
              {user.name?.charAt(0).toUpperCase() || "U"}
            </span>

            <span className="profile-user-info">
              <strong>{user.name}</strong>
              <small>{user.profession}</small>
            </span>

            <span className="profile-arrow">
              {showProfile ? "▲" : "▼"}
            </span>
          </button>

          {showProfile && (
            <div className="profile-dropdown-menu">
              <button
                type="button"
                onClick={() => {
                  setShowProfile(false);
                  onProfileClick ? onProfileClick() : navigate("/profile");
                }}
              >
                My Profile
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowProfile(false);
                  onPrivacyClick
                    ? onPrivacyClick()
                    : navigate("/privacy");
                }}
              >
                Privacy Settings
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowProfile(false);
                  onLogout();
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
