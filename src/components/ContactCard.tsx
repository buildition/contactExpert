import type { MouseEvent } from "react";
import './ContactCard.css'
import { Phone } from "lucide-react";

type RowData = Record<string, string | number | boolean | null | undefined>;

type ContactCardProps = {
  row: RowData;
  originalIndex: number;
  headers: string[];
  filterType: "my" | "expert" | "all";

  contactName: string;
  profession: string;
  cityState: string;

  expertCount: number;
  isVerified: boolean;
  verifiedByName: string;
  isAddedByCurrentUser: boolean;
  isInExpertList: boolean;
  isPublicView?: boolean;
  onPublicLogin?: () => void;

  getDisplayContact: (row: RowData) => string;
  isContactHeader: (header: string) => boolean;

  onExpertBadgeClick: (
    row: RowData,
    event: MouseEvent
  ) => void;

  onEdit: (index: number) => void;
  onDelete: (index: number) => void;
  onAddToExpertList: (row: RowData) => void;
  onRemoveFromExpertList: (row: RowData) => void;
  onRequestContact: (row: RowData) => void;
  isRequestingContact: boolean;

  disabled: boolean;
};

function ContactCard({
  row,
  originalIndex,
  headers,
  filterType,
  contactName,
  profession,
  cityState,
  expertCount,
  isVerified,
  verifiedByName,
  isAddedByCurrentUser,
  isInExpertList,
  getDisplayContact,
  isContactHeader,
  onExpertBadgeClick,
  onEdit,
  onDelete,
  onAddToExpertList,
  onRemoveFromExpertList,
  onRequestContact,
  isRequestingContact,
  disabled,
  isPublicView = false,
  onPublicLogin,
}: ContactCardProps) {

  const displayedContact = String(getDisplayContact(row) || "");

  const isPrivateContact = /[*x]/i.test(displayedContact);

  const phoneNumber = displayedContact.replace(/[^\d]/g, "");

  const canShowContactActions =
    !isPrivateContact &&
    (phoneNumber.length === 10 || phoneNumber.length === 12);

  const whatsappNumber =
    phoneNumber.length === 10 ? `91${phoneNumber}` : phoneNumber;

  return (
    <details className="contact-card" open={isPublicView}>

      {/* Always-visible clickable header */}
      <summary className="contact-card-header">

        <div className="contact-avatar">
          {contactName.charAt(0).toUpperCase()}
        </div>

        <div className="contact-card-title">
          <h3>
            <span className="contact-name">
              {contactName}
            </span>

            {!isPublicView && (
              <span className="contact-badges">

              {expertCount > 1 && (
                <span className="expert-count-wrapper">

                  <span
                    className="expert-count-badge"
                    role="button"
                    tabIndex={0}
                    title="View people who added this expert"
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      onExpertBadgeClick(row, event);
                    }}
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" ||
                        event.key === " "
                      ) {
                        event.preventDefault();
                        event.stopPropagation();
                        onExpertBadgeClick(row, event as any);
                      }
                    }}
                  >
                    ★ {expertCount - 1}
                  </span>

                  {/* <span className="expert-tooltip">
                    <span className="tooltip-star">★</span>

                    {expertCount - 1}{" "}
                    {expertCount - 1 === 1
                      ? "person has"
                      : "people have"}{" "}
                    added this contact to their Expert List
                  </span> */}

                </span>
              )}

              {isVerified && (
                <span className="verified-badge">
                  <span className="verified-icon">✓</span>

                  <span className="verified-text">
                    Verified by {verifiedByName}
                  </span>
                </span>
              )}

            </span>
          )}
          </h3>

          <div className="contact-profession-location">

            <span className="contact-profession">
              {profession.replace(/_/g, " ")}
            </span>

            <span> | </span>

            <span>
              {cityState && (
                <small className="contact-location">
                  📍 {cityState}
                </small>
              )}
            </span>

          </div>
        </div>

        {!isPublicView && (
          <span className="card-toggle-text">
            <span className="view-text">View</span>
            <span className="close-text">Hide</span>
          </span>
        )}

      </summary>

      {/* Expandable content */}
      <div className="contact-card-content">

      <div className="contact-card-details">
        {isPublicView ? (
          <>
            <div className="contact-detail">
              <label>Description</label>
              <span>
                {String(row.Description ?? "") || "Not provided"}
              </span>
            </div>

            <div className="contact-detail contact-detail-highlight">
              <label>Service Location</label>
              <span>
                {String(
                  row.ServiceLocation ?? row.Address ?? cityState ?? ""
                ) || "Not provided"}
              </span>
            </div>

            <div className="contact-detail contact-detail-highlight">
              <label>Contact</label>
              <span className="contact-number-row">
                <span>
                  {displayedContact || "Contact unavailable"}
                </span>
              </span>
            </div>
          </>
        ) : (
          <>
            {/* Keep your complete existing headers.filter().map() code here */}
            {headers
              .filter((header) => {
                const normalizedHeader = header
                  .trim()
                  .toLowerCase()
                  .replace(/[\s_-]/g, "");

                const hiddenFields = [
                  "name",
                  "profession",
                  "email",
                  "emailaddress",
                  "contactvisibletoall",
                  "addedby",
                  "contactrequestownerid",
                  "contactdisplay",
                  "contactrequeststatus",
                  "isverified",
                  "verifiedbyname",
                ];

                return !hiddenFields.includes(normalizedHeader);
              })
              .map((header) => (
                <div
                  className={`contact-detail ${
                    ["contact", "servicelocation", "address"].includes(
                      header.trim().toLowerCase().replace(/[\s_-]/g, "")
                    )
                      ? "contact-detail-highlight"
                      : ""
                  }`}
                  key={header}
                >
                  <label>
                    {header.trim().toLowerCase().replace(/[\s_-]/g, "") ===
                    "address"
                      ? "Service Location"
                      : header}
                  </label>

                  <span>
                    {header
                      .trim()
                      .toLowerCase()
                      .replace(/[\s_-]/g, "") === "addedby" ? (
                      String(row[header] ?? "")
                    ) : isContactHeader(header) ? (
                      <span className="contact-number-row">
                        <span>{displayedContact}</span>

                        {canShowContactActions && (
                          <span className="contact-action-icons">
                            <a
                              href={`tel:${phoneNumber}`}
                              title="Call"
                              className="call-icon"
                              aria-label="Call contact"
                            >
                              <Phone size={17} />
                            </a>

                            <a
                              href={`https://wa.me/${whatsappNumber}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="WhatsApp"
                              className="whatsapp-icon"
                              aria-label="Message on WhatsApp"
                            >
                              <svg
                                viewBox="0 0 32 32"
                                width="20"
                                height="20"
                                fill="currentColor"
                                aria-hidden="true"
                              >
                                <path d="M16.04 3C8.88 3 3.06 8.8 3.06 15.94c0 2.28.6 4.5 1.73 6.46L3 29l6.78-1.77a13 13 0 0 0 6.25 1.6h.01c7.16 0 12.98-5.8 12.98-12.94A12.9 12.9 0 0 0 16.04 3zm0 23.65h-.01c-1.9 0-3.76-.51-5.38-1.49l-.39-.23-4.02 1.05 1.07-3.91-.25-.4a10.68 10.68 0 0 1-1.64-5.73c0-5.88 4.8-10.66 10.7-10.66 2.86 0 5.55 1.11 7.57 3.13a10.6 10.6 0 0 1 3.13 7.55c0 5.89-4.8 10.69-10.78 10.69zm5.87-8.01c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.58-1.59-.95-.84-1.59-1.87-1.78-2.19-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.39-.26-.62-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.11-1.13 2.7s1.16 3.13 1.32 3.35c.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.54.27-.75.27-1.4.19-1.54-.08-.14-.3-.22-.62-.38z" />
                              </svg>
                            </a>
                          </span>
                        )}
                      </span>
                    ) : (
                      String(row[header] ?? "") || "Not provided"
                    )}
                  </span>
                </div>
              ))}
          </>
        )}
      </div>


        {/* Contact actions */}
        {isPublicView ? (
          <div className="contact-card-actions">
            <button
              type="button"
              className="action-btn expert-btn"
              onClick={onPublicLogin}
            >
              Login to view Details
            </button>
          </div>
        ) : (
          <div className="contact-card-actions">

            {/* My Contacts: Edit and Delete */}
            {filterType === "my" && !isVerified && (
              <>
                <button
                  type="button"
                  className="action-btn edit-btn"
                  onClick={() => onEdit(originalIndex)}
                  disabled={disabled}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="action-btn delete-btn"
                  onClick={() => onDelete(originalIndex)}
                  disabled={disabled}
                >
                  Delete
                </button>
              </>
            )}

            {/* All Contacts */}
            {filterType === "all" && !isAddedByCurrentUser && (
              <>
                {!isInExpertList ? (
                  !isPrivateContact && (
                    <button
                      type="button"
                      className="action-btn expert-btn"
                      onClick={() => onAddToExpertList(row)}
                      disabled={disabled}
                    >
                      Add to Expert List
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    className="action-btn delete-btn"
                    onClick={() => onRemoveFromExpertList(row)}
                    disabled={disabled}
                  >
                    Remove from Expert List
                  </button>
                )}
              </>
            )}

            {/* Expert List */}
            {filterType === "expert" && (
              <button
                type="button"
                className="action-btn delete-btn"
                onClick={() => onRemoveFromExpertList(row)}
              >
                Remove from Expert List
              </button>
            )}

            {/* Private contact request */}
            {(() => {
              const ownerPublicId = String(row.ContactRequestOwnerId || "");
              const contactNumber = String(row.Contact || "");
              const requestStatus = String(
                row.ContactRequestStatus || "None"
              );

              const isPrivate =
                ownerPublicId !== "" && contactNumber === "";

              if (!isPrivate) return null;

              if (requestStatus === "Accepted") return null;

              if (requestStatus === "Pending") {
                return (
                  <button type="button" className="action-btn" disabled>
                    Pending Request for contact Number
                  </button>
                );
              }

              if (
                ["None", "NotRequested", "Rejected", "Revoked"].includes(
                  requestStatus
                )
              ) {
                return (
                  <button
                    type="button"
                    className="action-btn expert-btn"
                    onClick={() => onRequestContact(row)}
                    disabled={disabled || isRequestingContact}
                  >
                    {isRequestingContact
                      ? "Sending Request..."
                      : "Request for contact Number"}
                  </button>
                );
              }

              return null;
            })()}
          </div>
        )}

      </div>
    </details>
  );
}

export default ContactCard;
