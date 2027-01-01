
import type { AcceptedContactRequest } from "../services/contactApi";
import "./AcceptedContactRequests.css";
import Footer from "../components/Footer";

type AcceptedContactRequestsProps = {
  requests: AcceptedContactRequest[];
  loading: boolean;
  error: string;
  onBack: () => void;
  onRemoveContact: (requestId: string) => void;
};

function AcceptedContactRequests({
  requests,
  loading,
  error,
  onBack,
  onRemoveContact,
}: AcceptedContactRequestsProps) {



  return (
    <div className="accepted-requests-wrapper">
    <main className="accepted-requests-page">
      <div className="accepted-requests-heading">
        <div>
          <button
            type="button"
            className="accepted-back-btn"
            onClick={onBack}
          >
            ← Back to Profile
          </button>

          <h1>Accepted Contact List</h1>
          <p>People whose contact requests you have accepted.</p>
        </div>

        <span className="accepted-count">
          {requests.length} Accepted
        </span>
      </div>

      {loading && (
        <p className="accepted-message">Loading accepted contacts...</p>
      )}

      {error && (
        <p className="accepted-error" role="alert">{error}</p>
      )}

      {!loading && !error && requests.length === 0 && (
        <div className="accepted-empty-state">
          <h3>No accepted contacts yet</h3>
          <p>People you accept will appear here.</p>
        </div>
      )}

      {!loading && !error && requests.length > 0 && (
        <div className="accepted-contact-grid">
          {requests.map((request) => (
            <article
              className="accepted-contact-card"
              key={request.requestId}
            >
              <div className="accepted-contact-header">
                <div className="accepted-avatar">
                  {request.requesterName?.charAt(0).toUpperCase() || "U"}
                </div>

                <div>
                  <h3>{request.requesterName || "Unknown User"}</h3>
                  <p>{request.requesterProfession || "Member"}</p>
                </div>
              </div>

              <div className="accepted-contact-details">
                <div>
                  <label>Contact Number</label>
                  <p>{request.requesterContact || "Not provided"}</p>
                </div>

                <div>
                  <label>Service Location</label>
                  <p>{request.requesterAddress || "Not provided"}</p>
                </div>

                <div>
                  <label>Description</label>
                  <p>
                    {request.requesterDescription || "No description added."}
                  </p>
                </div>
              </div>
              <div className="accepted-contact-actions">
                  <div className="accepted-status">
                    ✓ Contact Accepted
                  </div>

                  <button
                    type="button"
                    className="remove-contact-btn"
                    onClick={() => {
                      if (
                        window.confirm(
                          `Are you sure you want to remove ${request.requesterName} from accepted contacts?`
                        )
                      ) {
                        onRemoveContact(request.requestId);
                      }
                    }}
                  >
                    Remove Contact
                  </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
    <Footer />
    </div>
  );
}

export default AcceptedContactRequests;
