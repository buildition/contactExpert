
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  searchPublicExperts,
  type PublicExpert,
} from "../services/contactApi";
import ContactCard from "../components/ContactCard";
import Header from "../components/Header";
import "./ExpertSearchResults.css";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";

type ExpertSearchResultsProps = {
  apiUrl: string;
  onLogin: () => void;
  user?: {
    name: string;
    profession: string;
  };
  onLogout?: () => void;
};

const getCityState = (address: string): string => {
  if (!address) return "";

  const parts = address.split(",").map((item) => item.trim());

  return parts.length >= 3
    ? parts[parts.length - 3]
    : parts[0];
};

function ExpertSearchResults({
  apiUrl,
  onLogin,
  user,
  onLogout,
}: ExpertSearchResultsProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const search = params.get("search") || "";
  const serviceLocation = params.get("location") || "";

  const [experts, setExperts] = useState<PublicExpert[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadExperts = async () => {
      setLoading(true);
      setError("");
      setExperts([]);

      try {
        const results = await searchPublicExperts(
          apiUrl,
          search,
          serviceLocation
        );

        if (!cancelled) {
          setExperts(results);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load experts."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadExperts();

    return () => {
      cancelled = true;
    };
  }, [apiUrl, search, serviceLocation]);

  const handleLogin = () => {
    onLogin();
  };

  return (
    <div className="expert-results-page">

      {/* REUSABLE HEADER */}
      <Header
        onLogin={handleLogin}
        onGetStarted={() => navigate("/signup")}
        user={user}
        onLogout={onLogout}
        onProfileClick={() => navigate("/profile")}
        onPrivacyClick={() => navigate("/privacy")}
        onAcceptedContactsClick={() => navigate("/accepted-contacts")}
        onNotificationClick={() => navigate("/pending-requests")}
        activePage="home"
      />


      <div className="results-heading">
        <div className="results-heading-spacing">
            <h1>Find Local Experts</h1>

            <div className="results-search-bar">
                <SearchBar
                  initialSearch={search}
                  initialLocation={serviceLocation}
                />
            </div>

            <p>
              {search && <>Service: <strong>{search}</strong></>}
              {search && serviceLocation && " | "}
              {serviceLocation && (
                <>Location: <strong>{serviceLocation}</strong></>
              )}
            </p>
        </div>
      </div>

      <main className="expert-results-container">

        <div className="results-search-summary">
          <button
            type="button"
            onClick={() => navigate("/")}
          >
            ← Back to Home
          </button>

          <span>
            {loading
              ? "Searching..."
              : `${experts.length} expert(s) found`}
          </span>
        </div>

        {loading && (
          <div className="results-message">
            <div className="results-loader" />
            <p>Finding experts near you...</p>
          </div>
        )}

        {!loading && error && (
          <div className="results-message error-message">
            <p>{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && experts.length === 0 && (
          <div className="results-message">
            <h3>No experts found</h3>
            <p>
              We couldn't find experts matching your search.
              Try another service or location.
            </p>
            <button
              type="button"
              onClick={() => navigate("/")}
            >
              Search Again
            </button>
          </div>
        )}
        {!loading && !error && experts.length > 0 && (
          <div className="public-experts-grid">
            {experts.map((expert, index) => {
              const publicRow = {
                Name: expert.name,
                Profession: expert.profession,
                Description: expert.description,
                ServiceLocation: expert.serviceLocation,
                Contact: expert.contactDisplay,
              };

              return (
                <ContactCard
                  key={`${expert.name}-${expert.profession}-${index}`}
                  row={publicRow}
                  originalIndex={index}
                  headers={[]}
                  filterType="all"
                  contactName={expert.name}
                  profession={expert.profession}
                  cityState={getCityState(expert.serviceLocation || "")}
                  expertCount={0}
                  isVerified={false}
                  verifiedByName=""
                  isAddedByCurrentUser={false}
                  isInExpertList={false}
                  getDisplayContact={() => expert.contactDisplay || ""}
                  isContactHeader={() => false}
                  onExpertBadgeClick={() => {}}
                  onEdit={() => {}}
                  onDelete={() => {}}
                  onAddToExpertList={() => {}}
                  onRemoveFromExpertList={() => {}}
                  onRequestContact={() => {}}
                  isRequestingContact={false}
                  disabled={false}
                  isPublicView={true}
                  onPublicLogin={handleLogin}
                />
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default ExpertSearchResults;
