
import { useState } from "react";
import {
  respondToContactRequest,
  type PendingContactRequest,
} from "../services/contactApi";
import "./PendingContactRequests.css";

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

      await onRequestUpdated();
    } catch (error) {
      console.error("Unable to respond to contact request:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setProcessingId(null);
    }
  };

  return (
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
            <div className="contact-request-card" key={request.requestId}>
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
    </div>
  );
}

export default PendingContactRequests;
