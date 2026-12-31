
import { useState } from "react";
import {
  respondToContactRequest,
  type PendingContactRequest,
} from "../services/contactApi";
import "./PendingContactRequests.css";
import Footer from "../components/Footer";

type PendingContactRequestsProps = {
  apiUrl: string;
  sessionToken: string;
  requests: PendingContactRequest[];
  onRequestUpdated: () => void;
  onBack: () => void;
};

function PendingContactRequests({
  apiUrl,
  sessionToken,
  requests,
  onRequestUpdated,
  onBack,
}: PendingContactRequestsProps) {
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [selectedProfile, setSelectedProfile] =
    useState<PendingContactRequest | null>(null);

  const handleResponse = async (
    requestId: string,
    decision: "Accepted" | "Rejected"
  ) => {
    try {
      setProcessingId(requestId);

      const result = await respondToContactRequest(
        apiUrl,
        sessionToken,
        requestId,
        decision
      );

      if (!result.success) {
        alert(result.message || "Unable to update request.");
        return;
      }

      alert(
        decision === "Accepted"
          ? "Contact request accepted successfully."
          : "Contact request rejected."
      );

      setSelectedProfile(null);
      await onRequestUpdated();
    } catch (error) {
      console.error("Unable to respond to contact request:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div>
      <div className="pending-requests-page">
        <div className="pending-requests-page-heading">
          <div>
            <button
              type="button"
              className="profile-back-btn"
              onClick={onBack}
            >
              <span>←</span> Back to Dashboard
            </button>

            <h1>Pending Contact Requests</h1>
            <p>Manage requests to access your contact number.</p>
          </div>
        </div>

        {requests.length === 0 ? (
          <div className="no-contact-requests">
            <p>No pending contact requests.</p>
          </div>
        ) : (
          <div className="contact-request-list">
            {requests.map((request) => (
              <div
                className="contact-request-card"
                key={request.requestId}
              >
                <div className="contact-request-info">
                  <h3>{request.requesterName}</h3>
                  <p>{request.requesterProfession}</p>
                  <small>
                    Requested: {request.createdAt || "Recently"}
                  </small>
                </div>

                <div className="contact-request-actions">
                  <button
                    type="button"
                    className="view-profile-btn"
                    onClick={() => setSelectedProfile(request)}
                    disabled={processingId === request.requestId}
                  >
                    View Profile
                  </button>

                  <button
                    type="button"
                    disabled={processingId === request.requestId}
                    onClick={() =>
                      handleResponse(request.requestId, "Accepted")
                    }
                  >
                    {processingId === request.requestId
                      ? "Please wait..."
                      : "Accept"}
                  </button>

                  <button
                    type="button"
                    disabled={processingId === request.requestId}
                    onClick={() =>
                      handleResponse(request.requestId, "Rejected")
                    }
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedProfile && (
          <div
            className="request-profile-overlay"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedProfile(null);
              }
            }}
          >
            <div
              className="request-profile-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="request-profile-title"
            >
              <div className="request-profile-header">
                <div>
                  <h2 id="request-profile-title">User Profile</h2>
                  <p>Contact requester's details</p>
                </div>

                <button
                  type="button"
                  className="request-profile-close"
                  onClick={() => setSelectedProfile(null)}
                  aria-label="Close profile"
                >
                  ×
                </button>
              </div>

              <div className="request-profile-content">
                <div className="request-profile-avatar">
                  {selectedProfile.requesterName
                    ?.charAt(0)
                    .toUpperCase() || "U"}
                </div>

                <h3>{selectedProfile.requesterName || "N/A"}</h3>
                <p className="request-profile-profession">
                  {selectedProfile.requesterProfession || "N/A"}
                </p>

                <div className="request-profile-details">
                  <div className="request-profile-detail">
                    <span>Contact Number</span>
                    <strong>
                      {selectedProfile.requesterContact || "Not available"}
                    </strong>
                  </div>

                  <div className="request-profile-detail">
                    <span>Service Location</span>
                    <strong>
                      {selectedProfile.requesterAddress || "Not available"}
                    </strong>
                  </div>

                  <div className="request-profile-detail">
                    <span>Description</span>
                    <strong>
                      {selectedProfile.requesterDescription || "Not available"}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="request-profile-footer">
                <button
                  type="button"
                  className="request-profile-done"
                  onClick={() => setSelectedProfile(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default PendingContactRequests;
