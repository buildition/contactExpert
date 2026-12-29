
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchBar.css";

type SearchBarProps = {
  initialSearch?: string;
  initialLocation?: string;
};

function SearchBar({
  initialSearch = "",
  initialLocation = "",
}: SearchBarProps) {
  const navigate = useNavigate();

  const [search, setSearch] = useState(initialSearch);
  const [location, setLocation] = useState(initialLocation);

  // Update input values when URL search parameters change
  useEffect(() => {
    setSearch(initialSearch);
    setLocation(initialLocation);
  }, [initialSearch, initialLocation]);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const params = new URLSearchParams();

    if (search.trim()) {
      params.set("search", search.trim());
    }

    if (location.trim()) {
      params.set("location", location.trim());
    }

    navigate(`/experts?${params.toString()}`);
  };

  return (
          <form className="hero-search" onSubmit={handleSearch}>
            <div className="search-input-group">
              <input
                type="text"
                placeholder="Search plumber, electrician, maid..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="location-input-group">
              <span>📍</span>
              <input
                type="text"
                placeholder="Select city / area"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <button type="submit" className="search-btn">
              Search Experts
            </button>
          </form>
  );
}

export default SearchBar;
