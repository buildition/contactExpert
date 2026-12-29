
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  searchPublicExperts,
  type PublicExpert,
} from "../services/contactApi";
import PublicExpertCard from "../components/PublicExpertCard";
import LandingHeader from "../components/LandingHeader";
import "./ExpertSearchResults.css";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";

type ExpertSearchResultsProps = {
  apiUrl: string;
  onLogin: () => void;
};

function ExpertSearchResults({
  apiUrl,
  onLogin,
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
      <LandingHeader
        onLogin={handleLogin}
        activePage="none"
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
            {experts.map((expert, index) => (
              <PublicExpertCard
                key={`${expert.name}-${expert.profession}-${index}`}
                expert={expert}
                onLogin={handleLogin}
              />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default ExpertSearchResults;
