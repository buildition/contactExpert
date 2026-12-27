
import { useEffect, useRef } from "react";
import Select from "react-select";
import "./ContactFormPopup.css";
import { professionGroups } from "../data/professions";

type RowData = Record<
  string,
  string | number | boolean | null | undefined
>;

type ContactFormPopupProps = {
  show: boolean;
  isAdding: boolean;
  saving: boolean;

  headers: string[];
  editRow: RowData;

  error: string;
  nameError: string;
  contactError: string;
  duplicateContact: boolean;

  isRequiredField: (header: string) => boolean;
  isContactHeader: (header: string) => boolean;
  isNameHeader: (header: string) => boolean;

  onChange: (header: string, value: string) => void;
  onSave: () => void;
  onCancel: () => void;
  onError: (message: string) => void;

  isFormValid: () => boolean;
};

function ContactFormPopup({
  show,
  isAdding,
  saving,
  headers,
  editRow,
  error,
  nameError,
  contactError,
  duplicateContact,
  isRequiredField,
  isContactHeader,
  isNameHeader,
  onChange,
  onSave,
  onCancel,
  onError,
  isFormValid,
}: ContactFormPopupProps) {
    const locationRef = useRef<HTMLDivElement>(null);

    const onChangeRef = useRef(onChange);
    const onErrorRef = useRef(onError);
    const headersRef = useRef(headers);

    useEffect(() => {
      onChangeRef.current = onChange;
      onErrorRef.current = onError;
      headersRef.current = headers;
    }, [onChange, onError, headers]);


useEffect(() => {
  if (!show) return;

  let autocomplete:
    | google.maps.places.PlaceAutocompleteElement
    | null = null;

  let cancelled = false;

  const initializeAutocomplete = async () => {
    try {
      const { PlaceAutocompleteElement } =
        (await google.maps.importLibrary(
          "places"
        )) as google.maps.PlacesLibrary;

      if (cancelled || !locationRef.current) return;

      autocomplete = new PlaceAutocompleteElement();

      autocomplete.placeholder =
        "Search your service location...";

      autocomplete.includedRegionCodes = ["in"];

      autocomplete.addEventListener(
        "gmp-select",
        async (
          event: google.maps.places.PlacePredictionSelectEvent
        ) => {
          try {
            const place = event.placePrediction.toPlace();

            await place.fetchFields({
              fields: ["formattedAddress", "location"],
            });

            if (cancelled) return;

            if (place.formattedAddress) {
              const addressHeader = headersRef.current.find(
                (header) => {
                  const normalized = header
                    .trim()
                    .toLowerCase()
                    .replace(/\s+/g, "");

                  return (
                    normalized === "address" ||
                    normalized === "servicelocation"
                  );
                }
              );

              if (addressHeader) {
                onChangeRef.current(
                  addressHeader,
                  place.formattedAddress
                );
              }
            }
          } catch (error) {
            console.error("Place selection error:", error);

            onErrorRef.current(
              "Unable to fetch the selected location."
            );
          }
        }
      );

      if (!cancelled && locationRef.current) {
        locationRef.current.replaceChildren(autocomplete);
      }
    } catch (error) {
      if (!cancelled) {
        console.error(
          "Google Maps initialization error:",
          error
        );

        onErrorRef.current(
          "Unable to load Google Maps. Please try again."
        );
      }
    }
  };

  initializeAutocomplete();

  return () => {
    cancelled = true;
    autocomplete?.remove();
  };
}, [show]);

const professionOptions = professionGroups.flatMap(
  (group) => group.options
);

  if (!show) return null;

  return (
    <div
      className="popup-overlay"
      onClick={(event) => {
        if (
          event.target === event.currentTarget &&
          !saving
        ) {
          onCancel();
        }
      }}
    >
      <div
        className="add-contact-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-contact-title"
      >
        <div className="popup-header">
          <div>
            <h2 id="add-contact-title">
              {isAdding ? "Add New Contact" : "Edit Contact"}
            </h2>

            <p>Enter professional contact details</p>

            {error && (
              <p
                className="popup-error-message"
                role="alert"
              >
                {error}
              </p>
            )}
          </div>

          <button
            className="popup-close"
            type="button"
            onClick={onCancel}
            disabled={saving}
            aria-label="Close popup"
          >
            ×
          </button>
        </div>

        <div className="popup-form">
          {headers
            .filter((header) => {
              const normalizedHeader = header
                .trim()
                .toLowerCase()
                .replace(/\s+/g, "");

              return (
                normalizedHeader !== "email" &&
                normalizedHeader !== "emailaddress" &&
                normalizedHeader !== "addedby" &&
                normalizedHeader !== "contactvisibletoall"
              );
            })
            .map((header) => (
              <div className="popup-field" key={header}>
                <label>
                  {header.trim().toLowerCase().replace(/\s+/g, "") ===
                    "address" ||
                  header.trim().toLowerCase().replace(/\s+/g, "") ===
                    "servicelocation"
                    ? "Service Location"
                    : header}

                  {isRequiredField(header) && (
                    <span className="required-star">*</span>
                  )}
                </label>

                {header.trim().toLowerCase() === "profession" ? (
                  <>
                    <Select
                      inputId="profession"
                      name="profession"
                      options={professionGroups}
                      value={
                        professionOptions.find(
                          (option) =>
                            option.value === String(editRow[header] ?? "")
                        ) ??
                        {
                          value: "Other (Please Specify)",
                          label: "Other (Please Specify)",
                        }
                      }
                      onChange={(selectedOption) => {
                        onChange(
                          header,
                          selectedOption?.value ?? ""
                        );
                      }}
                      placeholder="Search or select profession..."
                      isSearchable
                      isClearable
                    />

                    {(String(editRow[header] ?? "") === "Other (Please Specify)" ||
                      !professionOptions.some(
                        (option) =>
                          option.value === String(editRow[header] ?? "")
                      ) && String(editRow[header] ?? "") !== "") && (
                      <input
                        type="text"
                        placeholder="Add your profession"
                        value={
                          String(editRow[header] ?? "") === "Other (Please Specify)"
                            ? ""
                            : String(editRow[header] ?? "")
                        }
                        onChange={(event) =>
                          onChange(
                            header,
                            event.target.value || "Other (Please Specify)"
                          )
                        }
                        required
                      />
                    )}
                  </>
                ) : header.trim().toLowerCase() === "description" ? (
                  <>
                    <textarea
                      value={String(editRow[header] ?? "")}
                      onChange={(event) =>
                        onChange(header, event.target.value)
                      }
                      placeholder="Enter description (optional)"
                      maxLength={300}
                      rows={3}
                    />

                    <small className="character-count">
                      {String(editRow[header] ?? "").length}/300
                      characters
                    </small>
                  </>
                ) : (
                  header
                    .trim()
                    .toLowerCase()
                    .replace(/\s+/g, "") === "address" ||
                  header
                    .trim()
                    .toLowerCase()
                    .replace(/\s+/g, "") === "servicelocation"
                ) ? (
                  <>
                    <div ref={locationRef}></div>

                    {editRow[header] && (
                      <small className="selected-location">
                        Selected: {String(editRow[header])}
                      </small>
                    )}
                  </>
                ) : (
                  <>
                    <input
                      type={
                        isContactHeader(header) ? "tel" : "text"
                      }
                      required={isRequiredField(header)}
                      value={String(editRow[header] ?? "")}
                      maxLength={
                        isContactHeader(header) ? 10 : undefined
                      }
                      inputMode={
                        isContactHeader(header)
                          ? "numeric"
                          : undefined
                      }
                      pattern={
                        isContactHeader(header)
                          ? "[6-9][0-9]{9}"
                          : undefined
                      }
                      onChange={(event) =>
                        onChange(header, event.target.value)
                      }
                      placeholder={
                        isContactHeader(header)
                          ? "Enter 10-digit mobile number"
                          : `Enter ${header}`
                      }
                    />

                    {isAdding &&
                      isContactHeader(header) &&
                      contactError && (
                        <small className="popup-error-message">
                          {contactError}
                        </small>
                      )}

                    {isNameHeader(header) && nameError && (
                      <small className="popup-error-message">
                        {nameError}
                      </small>
                    )}

                    {isAdding &&
                      isContactHeader(header) &&
                      duplicateContact && (
                        <small className="popup-error-message">
                          Mobile number already exists!
                        </small>
                      )}
                  </>
                )}
              </div>
            ))}
        </div>

        <div className="popup-actions">
          <button
            className="action-btn cancel-btn"
            type="button"
            onClick={onCancel}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            className="action-btn save-btn"
            type="button"
            onClick={onSave}
            disabled={
              saving || (isAdding && !isFormValid())
            }
          >
            {saving
              ? "Saving..."
              : isAdding
                ? "Save Contact"
                : "Update Contact"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ContactFormPopup;
