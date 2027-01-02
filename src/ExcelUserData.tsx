import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./App.css";
import ProfilePage from "./ProfilePage";
import "./ProfilePage.css";
import Header from "./components/Header";
import PrivacySettings from "./PrivacySettings";
import DashboardWelcome from "./components/DashboardWelcome";
import DashboardToolbar from "./components/DashboardToolbar";
import ContactCard from "./components/ContactCard";
import ContactFormPopup from "./components/ContactFormPopup";
import { useContacts, type RowData } from "./hooks/useContacts";
import { useExpertList } from "./hooks/useExpertList";
import { useGooglePlaces } from "./hooks/useGooglePlaces";
import {
  sendContactRequest,
  getPendingContactRequests,
  getAcceptedContactRequests,
  type PendingContactRequest,
  type AcceptedContactRequest,
} from "./services/contactApi";
import PendingContactRequests from "./components/PendingContactRequests";
import AcceptedContactRequests from "./components/AcceptedContactRequests";
import ExpertPeoplePopup from "./components/ExpertPeoplePopup";
import { removeAcceptedContact } from "./services/contactApi";
import contactExpertLogo from "./assets/images/ContactExpert_Logo.png";
import Footer from "./components/Footer";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import MyContacts from "./pages/MyContacts";
import ExpertList from "./pages/ExpertList";
import SearchBar from "./components/SearchBar";

type ExcelDataProps = {
  user: {
    name: string;
    profession: string;
    description: string;
    contact: string;
    address: string;
    password: string;
    sessionToken: string;
  };
  onLogout: () => void;
  onUpdateUser: (updatedDetails: {
    name: string;
    profession: string;
    description: string;
    contact: string;
    address: string;
  }) => Promise<void>;

  // Privacy settings from App.tsx
  isContactVisible: boolean;
  onVisibilityChange: (visible: boolean) => Promise<void>;
};

const API_URL =
  "https://script.google.com/macros/s/AKfycbxmvsB4QwRMZArmuJGcyKYpNxkLVd1UTF9ytJKjhIzUmzlyYsyn0cAr8_ZiRNE6GZRa/exec";

function ExcelData({
  user,
  onLogout,
  onUpdateUser,
  isContactVisible,
  onVisibilityChange,
}: ExcelDataProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const userContact = user.contact;

  const {
    rows,
    loading,
    error,
    setError,
    headers,
    editingIndex,
    editRow,
    isAdding,
    saving,
    showAddPopup,
    duplicateContact,
    nameError,
    contactError,
    handleAdd,
    handleEdit,
    handleChange,
    handleSave,
    handleCancel,
    handleDelete,
    isRequiredField,
    isFormValid,
    isContactHeader,
    isNameHeader,
    getRowContact,
    isAddedByCurrentUser,
    refreshContacts,
  } = useContacts({
    apiUrl: API_URL,
    userContact: user.contact,
    userName: user.name,
    sessionToken: user.sessionToken,
  });

  const filterType: "my" | "expert" | "all" =
    location.pathname === "/my-contacts"
      ? "my"
      : location.pathname === "/expert-list"
        ? "expert"
        : "all";

  const [searchProfession, setSearchProfession] = useState("");
  const searchParams = new URLSearchParams(location.search);

  const searchKeyword = (searchParams.get("search") || "").trim().toLowerCase();
  const searchLocation = (searchParams.get("location") || "").trim().toLowerCase();
  const editProfileLocationRef = useRef<HTMLDivElement>(null);
  const [privacyLoading, setPrivacyLoading] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [requestingOwnerId, setRequestingOwnerId] = useState<string | null>(
    null,
  );

  const {
    expertContactIds,
    registeredPersonCount,
    expertCounts,
    handleExpertBadgeClick,
    addToExpertList,
    removeFromExpertList,

    // Expert popup state
    showExpertPopup,
    setShowExpertPopup,
    selectedExpertName,
    expertPeople,
    expertPeopleLoading,
  } = useExpertList({
    apiUrl: API_URL,
    userContact,
    sessionToken: user.sessionToken,
    rows,
    getRowContact,
  });

  const [pendingRequests, setPendingRequests] = useState<
    PendingContactRequest[]
  >([]);

  const [acceptedRequests, setAcceptedRequests] = useState<
    AcceptedContactRequest[]
  >([]);

  const [acceptedLoading, setAcceptedLoading] = useState(false);
  const [acceptedError, setAcceptedError] = useState("");

  const loadAcceptedRequests = useCallback(async () => {
    if (!user.sessionToken) return;

    try {
      setAcceptedLoading(true);
      setAcceptedError("");

      const requests = await getAcceptedContactRequests(
        API_URL,
        user.sessionToken,
      );

      setAcceptedRequests(requests);
    } catch (error) {
      console.error("Unable to load accepted contacts:", error);

      setAcceptedError(
        error instanceof Error
          ? error.message
          : "Unable to load accepted contacts.",
      );
    } finally {
      setAcceptedLoading(false);
    }
  }, [user.sessionToken]);

  const handleRemoveAcceptedContact = async (requestId: string) => {
    try {
      const result = await removeAcceptedContact(
        API_URL,
        user.sessionToken,
        requestId,
      );

      alert(result.message || "Contact access removed successfully.");

      // Reload accepted contacts and dashboard contact visibility.
      await Promise.all([loadAcceptedRequests(), refreshContacts()]);
    } catch (error) {
      alert(
        error instanceof Error ? error.message : "Unable to remove contact.",
      );
    }
  };

  const loadPendingRequests = async () => {
    if (!user.sessionToken) return;

    try {
      const requests = await getPendingContactRequests(
        API_URL,
        user.sessionToken,
      );

      setPendingRequests(requests);
    } catch (error) {
      console.error("Unable to load pending contact requests:", error);
    } finally {
    }
  };

  // 1. Refresh contact statuses every 10 seconds.
  useEffect(() => {
    if (!user.sessionToken) return;

    const intervalId = window.setInterval(() => {
      refreshContacts().catch((error) => {
        console.error("Unable to refresh contacts:", error);
      });
    }, 10000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [user.sessionToken, refreshContacts]);

  // 2. Refresh incoming contact requests every 15 seconds.
  useEffect(() => {
    if (!user.sessionToken) return;

    const fetchRequests = async () => {
      try {
        const requests = await getPendingContactRequests(
          API_URL,
          user.sessionToken,
        );

        setPendingRequests(requests);
      } catch (error) {
        console.error("Unable to fetch pending requests:", error);
      }
    };

    // Fetch immediately when dashboard opens.
    fetchRequests();

    const intervalId = window.setInterval(fetchRequests, 15000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [user.sessionToken]);

  useEffect(() => {
    if (location.pathname === "/accepted-contacts") {
      loadAcceptedRequests();
    }
  }, [location.pathname, loadAcceptedRequests]);

  const handleVisibilityChange = async (visible: boolean) => {
    setPrivacyLoading(true);

    try {
      await onVisibilityChange(visible);
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to update privacy settings.",
      );
    } finally {
      setPrivacyLoading(false);
    }
  };

  const maskContactNumber = (contact: string) => {
    const number = String(contact || "").replace(/\D/g, "");

    if (number.length <= 4) return number;

    return "*".repeat(number.length - 4) + number.slice(-4);
  };

  const handleRequestContact = async (row: RowData) => {
    const ownerPublicId = String(row.ContactRequestOwnerId || "");

    if (!ownerPublicId) {
      alert("Unable to identify this contact's owner.");
      return;
    }

    if (!user.sessionToken) {
      alert("Your login session has expired. Please log in again.");
      return;
    }

    try {
      setRequestingOwnerId(ownerPublicId);

      const result = await sendContactRequest(
        API_URL,
        user.sessionToken,
        ownerPublicId,
      );

      if (!result.success) {
        throw new Error(result.message || "Unable to send contact request.");
      }

      // Reload contacts to get the latest request status.
      await refreshContacts();

      alert("Contact number request sent successfully.");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to send contact request. Please try again.",
      );
    } finally {
      setRequestingOwnerId(null);
    }
  };
  const getDisplayContact = (row: RowData) => {
    // Backend controls whether the full number is authorized.
    if (row.ContactDisplay !== undefined) {
      return String(row.ContactDisplay || "");
    }

    return maskContactNumber(String(row.Contact || row.contact || ""));
  };

  const [editProfile, setEditProfile] = useState({
    name: user.name || "",
    profession: user.profession || "",
    description: user.description || "",
    contact: user.contact || "",
    address: user.address || "",
  });

  useGooglePlaces({
    enabled: showEditProfile,
    containerRef: editProfileLocationRef,
    onPlaceSelected: (address) => {
      setEditProfile((prev) => ({
        ...prev,
        address,
      }));
    },
  });

  const [profileNameError, setProfileNameError] = useState("");
  const [profileContactError, setProfileContactError] = useState("");
  const [profileError, setProfileError] = useState("");

  const handleProfileChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name } = e.target;
    let { value } = e.target;

    if (name === "name") {
      if (value.length > 50) {
        setProfileNameError("Name cannot exceed 50 characters.");
        return;
      }

      setProfileNameError(
        value.length > 0 && !/^[A-Za-z\s]+$/.test(value)
          ? "Name should contain letters only."
          : "",
      );
    }

    if (name === "contact") {
      value = value.replace(/\D/g, "").slice(0, 10);

      if (value.length > 0 && value.length < 10) {
        setProfileContactError("Please enter a valid 10-digit mobile number.");
      } else if (value.length === 10 && !/^[6-9]\d{9}$/.test(value)) {
        setProfileContactError("Mobile number must start with 6, 7, 8, or 9.");
      } else {
        setProfileContactError("");
      }
    }

    setEditProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveProfile = async (professionOverride?: string) => {
    setProfileError("");

    const enteredName = editProfile.name.trim();
    const enteredContact = editProfile.contact.trim();
    const professionToSave = professionOverride ?? editProfile.profession;

    if (!enteredName) {
      setProfileNameError("Name is required.");
      return;
    }

    if (!/^[A-Za-z\s]+$/.test(enteredName)) {
      setProfileNameError("Name should contain letters only.");
      return;
    }

    if (enteredName.length > 50) {
      setProfileNameError("Name cannot exceed 50 characters.");
      return;
    }

    if (!professionToSave.trim()) {
      setProfileError("Please enter or select your profession.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(enteredContact)) {
      setProfileContactError(
        "Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.",
      );
      return;
    }

    if (!editProfile.address.trim()) {
      setProfileError("Please select your service location.");
      return;
    }

    if (editProfile.description.length > 300) {
      setProfileError("Description cannot exceed 300 characters.");
      return;
    }

    try {
      await onUpdateUser({
        name: enteredName,
        profession: professionToSave.trim(),
        description: editProfile.description,
        contact: enteredContact,
        address: editProfile.address,
      });

      setEditProfile((prev) => ({
        ...prev,
        profession: professionToSave.trim(),
      }));

      setShowEditProfile(false);
      setError("");
    } catch (error) {
      setProfileError(
        error instanceof Error ? error.message : "Unable to update profile.",
      );
    }
  };

  const handleDeleteAccount = async () => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "deleteAccount",
          sessionToken: user.sessionToken,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to delete account.");
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message || "Account deletion failed.");
      }

      // Logout after successful account deletion
      onLogout();
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("Unable to delete account. Please try again.");
    }
  };

  const getCityState = (address: string) => {
    if (!address) return "";

    const parts = address.split(",").map((item) => item.trim());

    // Return only the city name (second-last part)
    return parts.length >= 2 ? parts[parts.length - 3] : parts[0];
  };

  // Check whether this contact has registered an account.

  const isVerifiedContact = (row: RowData) => {
    return (
      row.IsVerified === true || String(row.IsVerified).toLowerCase() === "true"
    );
  };

  const getVerifiedByName = (row: RowData) => {
    return String(row.VerifiedByName || "");
  };

  const filteredRows = rows
    .map((row, originalIndex) => ({ row, originalIndex }))
    .filter(({ row }) => {
      // My Contacts filter
      if (filterType === "my" && !isAddedByCurrentUser(row)) {
        return false;
      }

      // Expert List filter
      if (
        filterType === "expert" &&
        !expertContactIds.includes(getRowContact(row))
      ) {
        return false;
      }

      const normalizedEntries = Object.entries(row).map(([key, value]) => ({
        key: key.trim().toLowerCase().replace(/[\s_-]/g, ""),
        value: String(value ?? "").trim().toLowerCase(),
      }));

      // Existing profession filter
      if (
        searchProfession &&
        !normalizedEntries.some(
          ({ key, value }) =>
            key === "profession" &&
            value.includes(searchProfession.trim().toLowerCase()),
        )
      ) {
        return false;
      }

      // Search keyword: name, profession, description
      if (searchKeyword) {
        const matchesKeyword = normalizedEntries.some(
          ({ key, value }) =>
            ["name", "profession", "description"].includes(key) &&
            value.includes(searchKeyword),
        );

        if (!matchesKeyword) return false;
      }

      // Location: address or service location
      if (searchLocation) {
        const matchesLocation = normalizedEntries.some(
          ({ key, value }) =>
            ["address", "servicelocation", "city", "area"].includes(key) &&
            value.includes(searchLocation),
        );

        if (!matchesLocation) return false;
      }

      return true;
    });

      const contactListContent = (
    <>
      {/* Contact cards */}
      {rows.length === 0 ? (
        <div className="empty-state">
          <h3>No contacts available</h3>
          <p>Check your Google Sheet or add a contact.</p>
        </div>
      ) : filteredRows.length === 0 ? (
        <div className="empty-state">
          <h3>No contacts found</h3>
          <p>
            Try changing your search keyword, location, or profession filter.
          </p>
        </div>
      ) : (
        <div className="contacts-card-grid">
          {filteredRows.map(({ row, originalIndex }) => {
            const professionHeader = headers.find(
              (header) => header.trim().toLowerCase() === "profession",
            );

            const nameHeader = headers.find(
              (header) => header.trim().toLowerCase() === "name",
            );

            const contactName = nameHeader
              ? String(row[nameHeader] ?? "Unknown User")
              : "Contact";

            const profession = professionHeader
              ? String(row[professionHeader] ?? "Professional")
              : "Professional";

            const addressHeader = headers.find((header) => {
              const normalized = header
                .trim()
                .toLowerCase()
                .replace(/\s+/g, "");

              return (
                normalized === "address" || normalized === "servicelocation"
              );
            });

            const address = addressHeader
              ? String(row[addressHeader] ?? "")
              : "";

            const cityState = getCityState(address);
            const contact = getRowContact(row);

            return (
              <ContactCard
                key={originalIndex}
                row={row}
                originalIndex={originalIndex}
                headers={headers}
                filterType={filterType}
                contactName={contactName}
                profession={profession}
                cityState={cityState}
                expertCount={
                  expertCounts[
                    String(row.ContactRequestOwnerId || "").trim() || contact
                  ] || 0
                }
                isVerified={isVerifiedContact(row)}
                verifiedByName={getVerifiedByName(row)}
                isAddedByCurrentUser={isAddedByCurrentUser(row)}
                isInExpertList={expertContactIds.includes(contact)}
                getDisplayContact={getDisplayContact}
                isContactHeader={isContactHeader}
                onExpertBadgeClick={handleExpertBadgeClick}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onAddToExpertList={addToExpertList}
                onRemoveFromExpertList={removeFromExpertList}
                disabled={isAdding || saving}
                onRequestContact={handleRequestContact}
                isRequestingContact={
                  requestingOwnerId ===
                  String(row.ContactRequestOwnerId || "")
                }
              />
            );
          })}
        </div>
      )}
    </>
  );

  // console.table(
  //   rows
  //     .filter((row) =>
  //       String(
  //         Object.entries(row).find(
  //           ([key]) => key.trim().toLowerCase() === "profession"
  //         )?.[1] ?? ""
  //       )
  //         .toLowerCase()
  //         .includes("nurse")
  //     )
  //     .map((row) => ({
  //       Name: row.Name,
  //       Profession: row.Profession,
  //       Contact: getRowContact(row),
  //       AddedBy: row.AddedBy,
  //     }))
  // );
  // const buttonStyle = {
  //   padding: "7px 12px",
  //   margin: "3px",
  //   cursor: "pointer",
  // } as const;

  // ABOUT US PAGE
if (location.pathname === "/about") {
  return (
    <div>
      <AboutUs
        user={user}
        onLogout={onLogout}
        pendingRequestCount={pendingRequests.length}
      />
    </div>
  );
}

// CONTACT US PAGE
if (location.pathname === "/contact") {
  return (
    <div>
      <ContactUs
        user={user}
        onLogout={onLogout}
        pendingRequestCount={pendingRequests.length}
      />
    </div>
  );
}
  // PRIVACY SETTINGS ROUTE
  if (location.pathname === "/privacy") {
    return (
      <PrivacySettings
        user={{
          name: user.name,
          profession: user.profession,
          description: user.description,
          contact: user.contact,
          address: user.address,
        }}
        onBack={() => navigate("/dashboard")}
        onProfileClick={() => navigate("/profile")}
        onLogout={onLogout}
        isContactVisible={isContactVisible}
        onVisibilityChange={handleVisibilityChange}
        privacyLoading={privacyLoading}
        pendingRequestCount={pendingRequests.length}
        onNotificationClick={() => navigate("/pending-requests")}
        onPrivacyClick={() => navigate("/privacy")}
        onAcceptedContactsClick={() => navigate("/accepted-contacts")}
      />
    );
  }

  // ACCEPTED CONTACTS PAGE
  if (location.pathname === "/accepted-contacts") {
    return (
      <div className="contacts-dashboard">
        <Header
          onLogin={() => {}}
          user={user}
          onLogout={onLogout}
          onProfileClick={() => navigate("/profile")}
          onPrivacyClick={() => navigate("/privacy")}
          pendingRequestCount={pendingRequests.length}
          onNotificationClick={() => {
            navigate("/pending-requests");
            loadPendingRequests();
          }}
          onAcceptedContactsClick={() => navigate("/accepted-contacts")}
          activePage="none"
        />

        <AcceptedContactRequests
          requests={acceptedRequests}
          loading={acceptedLoading}
          error={acceptedError}
          onBack={() => navigate("/profile")}
          onRemoveContact={handleRemoveAcceptedContact}
        />
      </div>
    );
  }

  // PROFILE ROUTE
  if (location.pathname === "/profile") {
    return (
      <ProfilePage
        user={{
          name: user.name,
          profession: user.profession,
          description: user.description,
          contact: user.contact,
          address: user.address,
        }}
        onBack={() => navigate("/dashboard")}
        onLogout={onLogout}
        onDeleteAccount={handleDeleteAccount}
        onPrivacyClick={() => navigate("/privacy")}
        pendingRequestCount={pendingRequests.length}
        onNotificationClick={() => navigate("/pending-requests")}
        onAcceptedContactsClick={() => navigate("/accepted-contacts")}
        onEdit={() => {
          setEditProfile({
            name: user.name || "",
            profession: user.profession || "",
            description: user.description || "",
            contact: user.contact || "",
            address: user.address || "",
          });

          setProfileNameError("");
          setProfileContactError("");
          setProfileError("");
          setShowEditProfile(true);
        }}
        showEditProfile={showEditProfile}
        editProfile={editProfile}
        editProfileLocationRef={editProfileLocationRef}
        profileNameError={profileNameError}
        profileContactError={profileContactError}
        profileError={profileError}
        handleProfileChange={handleProfileChange}
        setEditProfile={setEditProfile}
        handleSaveProfile={handleSaveProfile}
        onCancelEdit={() => {
          setShowEditProfile(false);
          setProfileNameError("");
          setProfileContactError("");
          setProfileError("");
        }}
      />
    );
  }

  if (loading) {
    return (
      <div className="fullscreen-loader" role="status">
        <div className="loader-content">
          <img
            src={contactExpertLogo}
            alt="ContactExpert"
            className="loader-logo"
          />

          <div className="loader-spinner"></div>

          <p>Loading Please Wait...</p>
        </div>
      </div>
    );
  }

  // PENDING CONTACT REQUESTS PAGE
  if (location.pathname === "/pending-requests") {
    return (
      <div className="contacts-dashboard">
        <Header
          onLogin={() => {}}
          user={user}
          onLogout={onLogout}
          onProfileClick={() => navigate("/profile")}
          onPrivacyClick={() => navigate("/privacy")}
          pendingRequestCount={pendingRequests.length}
          onNotificationClick={() => {
            navigate("/pending-requests");
            loadPendingRequests();
          }}
          onAcceptedContactsClick={() => navigate("/accepted-contacts")}
          activePage="none"
        />

        <PendingContactRequests
          apiUrl={API_URL}
          sessionToken={user.sessionToken}
          requests={pendingRequests}
          onRequestUpdated={async () => {
            await loadPendingRequests();
            await refreshContacts();
          }}
          onBack={() => navigate("/dashboard")}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="contacts-dashboard">
        {/* Page heading */}

        {/* Top header: Logo left, user profile right */}
        <Header
          onLogin={() => {}}
          user={user}
          onLogout={onLogout}
          onProfileClick={() => navigate("/profile")}
          onPrivacyClick={() => navigate("/privacy")}
          pendingRequestCount={pendingRequests.length}
          onNotificationClick={() => {
            navigate("/pending-requests");
            loadPendingRequests();
          }}
          onAcceptedContactsClick={() => navigate("/accepted-contacts")}
          activePage="none"
        />

        {/* Dashboard Welcome */}
        {location.pathname === "/dashboard" && (
          <DashboardWelcome
            userName={user.name}
            networkCount={registeredPersonCount}
            onAddContact={handleAdd}
            disabled={isAdding || editingIndex !== null || saving}
          />
        )}

        {/* Logged-in Expert Search Results */}
{/* Logged-in Expert Search Results */}
        {location.pathname === "/experts" && (
          <>
            <div className="results-heading">
              <div className="results-heading-spacing">
                <h1>Find Local Experts</h1>

                <div className="results-search-bar">
                  <SearchBar
                    initialSearch={searchParams.get("search") || ""}
                    initialLocation={searchParams.get("location") || ""}
                  />
                </div>

                <p>
                  {searchKeyword && (
                    <>
                      Service: <strong>{searchKeyword}</strong>
                    </>
                  )}

                  {searchKeyword && searchLocation && " | "}

                  {searchLocation && (
                    <>
                      Location: <strong>{searchLocation}</strong>
                    </>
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
                    : `${filteredRows.length} expert(s) found`}
                </span>
              </div>

              {contactListContent}
            </main>
          </>
        )}

        {/* All Contacts */}
        {location.pathname === "/dashboard" && (
          <>
            <div className="contacts-page-heading">
              <h2>All Contacts</h2>
            </div>

            <DashboardToolbar
              searchProfession={searchProfession}
              onSearchChange={setSearchProfession}
            />

            {contactListContent}
          </>
        )}

        {/* My Contacts */}
        {location.pathname === "/my-contacts" && (
          <MyContacts
            searchProfession={searchProfession}
            onSearchChange={setSearchProfession}
            onAddContact={handleAdd}
            disabled={isAdding || editingIndex !== null || saving}
          >
            {contactListContent}
          </MyContacts>
        )}

        {/* Expert List */}
        {location.pathname === "/expert-list" && (
          <ExpertList
            searchProfession={searchProfession}
            onSearchChange={setSearchProfession}
          >
            {contactListContent}
          </ExpertList>
        )}

        {/* Add / Edit Contact Popup */}
        <ContactFormPopup
          show={showAddPopup}
          isAdding={isAdding}
          saving={saving}
          headers={headers.filter((header) => {
            const normalized = header
              .trim()
              .toLowerCase()
              .replace(/[\s_-]/g, "");

            return ![
              "contactrequestownerid",
              "contactdisplay",
              "contactrequeststatus",
              "isverified",
              "verifiedbyname",
            ].includes(normalized);
          })}
          editRow={editRow}
          error={error}
          nameError={nameError}
          contactError={contactError}
          duplicateContact={duplicateContact}
          isRequiredField={isRequiredField}
          isContactHeader={isContactHeader}
          isNameHeader={isNameHeader}
          onChange={handleChange}
          onSave={handleSave}
          onCancel={handleCancel}
          onError={setError}
          isFormValid={isFormValid}
        />

        {/* Expert People Popup */}
        <ExpertPeoplePopup
          show={showExpertPopup}
          expertName={selectedExpertName}
          people={expertPeople}
          loading={expertPeopleLoading}
          onClose={() => setShowExpertPopup(false)}
        />
      </div>
      <Footer />
    </div>
  );
}

export default ExcelData;
