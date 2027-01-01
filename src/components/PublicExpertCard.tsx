
import type { PublicExpert } from "../services/contactApi";
import "./PublicExpertCard.css";

type PublicExpertCardProps = {
  expert: PublicExpert;
  onLogin: () => void;
};

function PublicExpertCard({
  expert,
  onLogin,
}: PublicExpertCardProps) {
  const initials = expert.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  return (
    <article className="public-expert-card">
      <div className="public-card-top">
        <div className="public-expert-avatar">
          {initials || "E"}
        </div>

        <div className="public-expert-info">
          <h3>{expert.name}</h3>
          <span className="public-profession">
            {expert.profession}
          </span>
        </div>
      </div>

      {expert.description && (
        <p className="public-description">
          {expert.description}
        </p>
      )}

      {expert.serviceLocation && (
        <div className="public-location">
          <span>📍</span>
          <span>{expert.serviceLocation}</span>
        </div>
      )}

      <div className="public-contact">
        <span className="masked-number">
          {expert.contactDisplay || "Contact unavailable"}
        </span>

        {/* <button
            type="button"
            className="public-eye-btn"
            onClick={onLogin}
            title="Login to view contact details"
            aria-label="Login to view contact details"
          >
            👁
        </button> */}
      </div>

      <button
        type="button"
        className="public-contact-btn"
        onClick={onLogin}
      >
        Login to View Details
      </button>
    </article>
  );
}

export default PublicExpertCard;
