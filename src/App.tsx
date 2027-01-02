/// <reference types="google.maps" />

import { useState, useEffect, useCallback  } from "react";
import "./ExcelUserData.css";
import ExcelData from "./ExcelUserData";
import { setOptions } from "@googlemaps/js-api-loader";
import LandingPage from "./pages/LandingPage";
import { useNavigate, useLocation } from "react-router-dom";
import ExpertSearchResults from "./pages/ExpertSearchResults";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import ContactUs from "./pages/ContactUs";
import AboutUs from "./pages/AboutUs";
import Login from "./components/Login";
import Signup from "./components/Signup";


type User = {
  name: string;
  profession: string;
  description: string;
  contact: string;
  address: string;
  password: string;
  sessionToken: string;
};


setOptions({
  key: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  v: "weekly",
});


type StoredUser = Omit<User, "password">;

const STORAGE_KEY = "contactLinkUser";
const PRIVACY_STORAGE_KEY = "contactLinkPrivacy";


const getStoredUser = (): StoredUser | null => {
  try {
    const savedUser = localStorage.getItem(STORAGE_KEY);

    if (!savedUser) return null;

    const parsedUser = JSON.parse(savedUser);

    if (!parsedUser.contact || !parsedUser.sessionToken) {
      return null;
    }

    return {
      name: parsedUser.name || "",
      profession: parsedUser.profession || "",
      description: parsedUser.description || "",
      contact: parsedUser.contact,
      address: parsedUser.address || "",
      sessionToken: parsedUser.sessionToken,
    };
  } catch {
    return null;
  }
};

function App() {

const API_URL = "https://script.google.com/macros/s/AKfycbxmvsB4QwRMZArmuJGcyKYpNxkLVd1UTF9ytJKjhIzUmzlyYsyn0cAr8_ZiRNE6GZRa/exec";

const [isSignup, setIsSignup] = useState(true);
const [customProfession, setCustomProfession] = useState("");
const [isOtherProfession, setIsOtherProfession] = useState(false);

const navigate = useNavigate();
const location = useLocation();

const handleGetStarted = () => {
  setIsSignup(true);
  setMessage("");
  navigate("/signup");
};

const handleLandingLogin = () => {
  setIsSignup(false);
  setMessage("");
  navigate("/login");
};

const [isContactVisible, setIsContactVisible] = useState(
  () => localStorage.getItem(PRIVACY_STORAGE_KEY) !== "false"
);

const [user, setUser] = useState<User>(() => {
  const savedUser = getStoredUser();

  return savedUser
    ? { ...savedUser, password: "" }
    : {
        name: "",
        profession: "",
        description: "",
        contact: "",
        address: "",
        password: "",
        sessionToken: "",
      };
});

const [loggedIn, setLoggedIn] = useState(
  () => getStoredUser() !== null
);
const [message, setMessage] = useState("");

const [contactStatus, setContactStatus] = useState("");
const [checkingContact, setCheckingContact] = useState(false);
const [contactExists, setContactExists] = useState(false);
const [nameError, setNameError] = useState("");



  const isValidMobile = /^[6-9]\d{9}$/.test(user.contact);

  const showMobileError =
    user.contact.length > 0 && !isValidMobile;

const isValidName = /^[A-Za-z\s]+$/.test(user.name.trim());

const showNameError =
  user.name.length > 0 && !isValidName;

const isSignupDisabled =
  !user.name.trim() ||
  !isValidName ||
  user.name.length > 50 ||
  !!nameError ||
  !(isOtherProfession
    ? customProfession.trim()
     : user.profession) ||
  !/^[6-9]\d{9}$/.test(user.contact) ||
  user.password.length < 8 ||
  !user.address.trim() ||
  contactExists ||
  checkingContact ||
  !contactStatus.toLowerCase().includes("available");

const isLoginDisabled =
  !user.contact.trim() ||
  !/^[6-9]\d{9}$/.test(user.contact) ||
  !user.password.trim(); 


useEffect(() => {
  if (location.pathname === "/signup") {
    setIsSignup(true);
  } else if (location.pathname === "/login") {
    setIsSignup(false);
    navigate("/login");
  }
}, [location.pathname]);

useEffect(() => {
  const protectedPaths = [
    "/dashboard",
    "/my-contacts",
    "/expert-list",
    "/profile",
    "/privacy",
    "/accepted-contacts",
    "/pending-requests",
  ];

  const authPaths = [
    "/signup",
    "/login",
  ];

  if (!loggedIn && protectedPaths.includes(location.pathname)) {
    navigate("/login", { replace: true });
  }

  if (loggedIn && authPaths.includes(location.pathname)) {
    navigate("/dashboard", { replace: true });
  }
}, [loggedIn, location.pathname, navigate]);

useEffect(() => {
  if (!loggedIn || !user.contact) return;

  let cancelled = false;

  const loadPrivacySetting = async () => {
    try {
      const response = await fetch(API_URL);
      const rows = await response.json();

      if (!Array.isArray(rows) || cancelled) return;

      const currentUser = rows.find(
        (row: any) =>
          String(row.Contact || row.contact || "").replace(/\D/g, "") ===
          user.contact.replace(/\D/g, "")
      );

      if (!currentUser || cancelled) return;

      const visibility =
        currentUser.ContactVisibleToAll !== false &&
        String(currentUser.ContactVisibleToAll).toLowerCase() !== "false";

      setIsContactVisible(visibility);

      localStorage.setItem(
        PRIVACY_STORAGE_KEY,
        String(visibility)
      );
    } catch (error) {
      console.error("Unable to load privacy setting:", error);
    }
  };

  loadPrivacySetting();

  return () => {
    cancelled = true;
  };
}, [loggedIn, user.contact]);



useEffect(() => {
  if (!isSignup || loggedIn) {
    setContactStatus("");
    setContactExists(false);
    setCheckingContact(false);
    return;
  }

  const contact = user.contact;

  if (!/^\d{10}$/.test(contact)) {
    setContactStatus("");
    setContactExists(false);
    setCheckingContact(false);
    return;
  }

  let cancelled = false;

  const timer = setTimeout(async () => {
    try {
      setCheckingContact(true);
      setContactStatus("");

      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "checkContact",
          contact,
        }),
      });

      const result = await response.json();

      if (cancelled) return;

      if (!result.success) {
        setContactStatus(result.message || "Unable to verify contact number.");
        setContactExists(false);
        return;
      }

if (result.exists) {
  setContactExists(true);
  setContactStatus("Contact number already registered.");
} else {
  setContactExists(false);
  setContactStatus("Contact number is available.");
}
    } catch (error) {
      if (!cancelled) {
        console.error("Contact check error:", error);
        setContactStatus("Unable to check contact number.");
        setContactExists(false);
      }
    } finally {
      if (!cancelled) {
        setCheckingContact(false);
      }
    }
  }, 500);

  return () => {
    cancelled = true;
    clearTimeout(timer);
  };
}, [user.contact, isSignup, loggedIn]);


const handleChange = (
  event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
) => {
  const { name, value } = event.target;

  if (name === "contact") {
    const digitsOnly = value.replace(/\D/g, "").slice(0, 10);

    setUser((previous) => ({
      ...previous,
      contact: digitsOnly,
    }));

    setContactStatus("");
    setContactExists(false);
    setCheckingContact(false);
    return;
  }

if (name === "name" && value.length > 50) {
  setNameError("Name cannot contain more than 50 characters.");
  return;
}

if (name === "name") {
  setNameError("");
}

  setUser((prev) => ({
    ...prev,
    [name]: value,
  }));
};

// const getCurrentLocation = () => {
//   if (!navigator.geolocation) {
//     setMessage("Geolocation is not supported by your browser.");
//     return;
//   }

//   setMessage("Getting your current location...");

//   navigator.geolocation.getCurrentPosition(
//     async (position) => {
//       const { latitude, longitude } = position.coords;

//       setUser((previous) => ({
//         ...previous,
//         address: `Latitude: ${latitude}, Longitude: ${longitude}`,
//       }));

//       setMessage("Location captured successfully!");
//     },
//     (error) => {
//       console.error("Location error:", error);
//       setMessage("Unable to get location. Please allow location access.");
//     }
//   );
// };

 
const handleSignup = async (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();
  if (user.contact.length !== 10 || contactExists || checkingContact) {
  setMessage("Please enter a valid, available 10-digit contact number.");
  return;
}
  setMessage("");

  if (!/^\d{10}$/.test(user.contact)) {
  setMessage("Please enter exactly 10 digits in the contact number.");
  return;
}

if (contactExists || checkingContact) {
  setMessage("Please enter an available contact number.");
  return;
}

  if (!user.address.trim()) {
  setMessage("Please select your service location.");
  return;
}

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "signup",
        ...user,
        profession: isOtherProfession
          ? customProfession.trim()
          : user.profession,
      }),
    });

    const result = await response.json();

    if (!result.success) {
      setMessage(result.message || "Signup failed.");
      return;
    }

    setMessage("Signup successful! Please log in.");

    setIsSignup(false);
    setCustomProfession("");
    setIsOtherProfession(false);

    setUser({
      name: "",
      profession: "",
      description: "",
      contact: "",
      address: "",
      password: "",
      sessionToken: "",
    });

    navigate("/login");
    setCustomProfession("");
    setIsOtherProfession(false);
  } catch {
    setMessage("Unable to connect to the server.");
  }
};


const handleLogin = async (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();
  setMessage("");

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "login",
        contact: user.contact,
        password: user.password,
      }),
    });

    const result = await response.json();

    console.log("Login API response:", result);

    if (!result.success) {
      setMessage(
        result.message || "Invalid login credentials."
      );
      return;
    }

    if (!result.user) {
      setMessage(
        "Login successful, but profile details were not returned by the API. Please update your Google Apps Script."
      );
      return;
    }
    const visibility =
      result.user.isContactVisible !== false &&
      String(result.user.isContactVisible).toLowerCase() !== "false";

    setIsContactVisible(visibility);

    localStorage.setItem(
      PRIVACY_STORAGE_KEY,
      String(visibility)
    );

    if (!result.user.sessionToken) {
      setMessage(
        "Login successful, but session token was not returned. Please check your Google Apps Script."
      );
      return;
    }

    const loggedInUser: StoredUser = {
      name: result.user.name || "",
      profession: result.user.profession || "",
      description: result.user.description || "",
      contact: result.user.contact || "",
      address: result.user.address || "",
      sessionToken: result.user.sessionToken,
    };

    // Save user profile in localStorage
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(loggedInUser)
    );

    // Update React state
    setUser({
      ...loggedInUser,
      password: "",
    });

    setLoggedIn(true);
    setMessage("");
  } catch (error) {
    console.error("Login error:", error);
    setMessage("Unable to connect to the server.");
  }
};




const handlePrivacyChange = async (visible: boolean) => {
  if (!user.sessionToken) {
    throw new Error("Session expired. Please log in again.");
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify({
      action: "updatePrivacy",
      sessionToken: user.sessionToken,
      isContactVisible: visible,
    }),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Privacy update failed.");
  }

  const savedVisibility =
    result.isContactVisible !== false &&
    String(result.isContactVisible).toLowerCase() !== "false";

  setIsContactVisible(savedVisibility);

  localStorage.setItem(
    PRIVACY_STORAGE_KEY,
    String(savedVisibility)
  );
};


const handleLogout = () => {

  // Clear saved login session
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(PRIVACY_STORAGE_KEY);

  // Reset login state
  setLoggedIn(false);
  setIsSignup(false);

  // Reset user details
setUser({
  name: "",
  profession: "",
  description: "",
  contact: "",
  address: "",
  password: "",
  sessionToken: "",
});

  setMessage("");
};




const handleUpdateUser = async (updatedDetails: {
  name: string;
  profession: string;
  description: string;
  contact: string;
  address: string;
}) => {
  try {
    if (!user.sessionToken) {
      throw new Error("Session expired. Please log in again.");
    }

    const payload = {
      action: "updateProfile",
      sessionToken: user.sessionToken,
      name: updatedDetails.name,
      profession: updatedDetails.profession,
      description: updatedDetails.description,
      contact: updatedDetails.contact,
      address: updatedDetails.address,
    };

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Unable to update profile.");
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "Profile update failed.");
    }

    const updatedUser: StoredUser = {
      name: result.user.name || "",
      profession: result.user.profession || "",
      description: result.user.description || "",
      contact: result.user.contact || "",
      address: result.user.address || "",
      sessionToken: result.user.sessionToken || user.sessionToken,
    };

    setUser({
      ...updatedUser,
      password: "",
    });

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedUser)
    );

  } catch (error) {
    console.error("Profile update error:", error);
    throw error;
  }
};


const handleSignupAddressChange = useCallback((address: string) => {
  setUser((previous) => ({
    ...previous,
    address,
  }));
}, []);

const handleSignupMessage = useCallback((text: string) => {
  setMessage(text);
}, []);

const handleProfessionChange = (value: string) => {
  setIsOtherProfession(value === "Other (Please Specify)");
  setCustomProfession("");

  setUser((previous) => ({
    ...previous,
    profession:
      value === "Other (Please Specify)" ? "" : value,
  }));
};

const handleSwitchToLogin = () => {
  setIsSignup(false);
  setMessage("");
  setCustomProfession("");
  setIsOtherProfession(false);

  setUser({
    name: "",
    profession: "",
    description: "",
    contact: "",
    address: "",
    password: "",
    sessionToken: "",
  });

  navigate("/login");
};



// Public expert search results page
// Expert search page
if (location.pathname === "/experts") {
  // Logged-in users get full dashboard contact cards
  if (loggedIn) {
    return (
      <ExcelData
        user={user}
        onLogout={handleLogout}
        onUpdateUser={handleUpdateUser}
        isContactVisible={isContactVisible}
        onVisibilityChange={handlePrivacyChange}
      />
    );
  }

  // Logged-out users get public search results
  return (
    <ExpertSearchResults
      apiUrl={API_URL}
      onLogin={handleLandingLogin}
    />
  );
}

// Public Privacy Policy page
if (location.pathname === "/privacy-policy") {
  return (
    <PrivacyPolicy
      user={loggedIn ? user : undefined}
      onLogout={handleLogout}
    />
  );
}

// Public Terms & Conditions page
if (location.pathname === "/terms") {
  return (
    <Terms
      user={loggedIn ? user : undefined}
      onLogout={handleLogout}
    />
  );
}

// Contact Us page
if (location.pathname === "/contact") {
  return (
    <ContactUs
      user={loggedIn ? user : undefined}
      onLogout={handleLogout}
    />
  );
}

// About Us page
if (location.pathname === "/about") {
  return (
    <AboutUs
      user={loggedIn ? user : undefined}
      onLogout={handleLogout}
    />
  );
}

// Home page for both logged-in and logged-out users
if (location.pathname === "/") {
  return (
    <LandingPage
      onGetStarted={handleGetStarted}
      onLogin={handleLandingLogin}
      user={loggedIn ? user : undefined}
      onLogout={handleLogout}
    />
  );
}

// Logged-in dashboard and protected pages
if (loggedIn) {
  return (
    <ExcelData
      user={user}
      onLogout={handleLogout}
      onUpdateUser={handleUpdateUser}
      isContactVisible={isContactVisible}
      onVisibilityChange={handlePrivacyChange}
    />
  );
}

// Login page
if (location.pathname === "/login") {
  return (
    <Login
      contact={user.contact}
      password={user.password}
      message={message}
      isLoginDisabled={isLoginDisabled}
      onChange={handleChange}
      onSubmit={handleLogin}
      onSwitchToSignup={() => {
        setMessage("");
        setCustomProfession("");
        setIsOtherProfession(false);

        setUser({
          name: "",
          profession: "",
          description: "",
          contact: "",
          address: "",
          password: "",
          sessionToken: "",
        });

        navigate("/signup");
      }}
    />
  );
}

// Signup page
if (location.pathname === "/signup") {
  return (
    <Signup
      user={user}
      customProfession={customProfession}
      isOtherProfession={isOtherProfession}
      message={message}
      showNameError={showNameError}
      nameError={nameError}
      showMobileError={showMobileError}
      contactExists={contactExists}
      contactStatus={contactStatus}
      checkingContact={checkingContact}
      isSignupDisabled={isSignupDisabled}
      onChange={handleChange}
      onCustomProfessionChange={setCustomProfession}
      onProfessionChange={handleProfessionChange}
      onAddressChange={handleSignupAddressChange}
      onMessage={handleSignupMessage}
      onSubmit={handleSignup}
      onSwitchToLogin={handleSwitchToLogin}
    />
  );
}

return (
  <LandingPage
    onGetStarted={handleGetStarted}
    onLogin={handleLandingLogin}
    user={loggedIn ? user : undefined}
    onLogout={handleLogout}
  />
);


// SIGNUP FORM - KEEPING YOUR EXISTING FUNCTIONALITY
if (!loggedIn && location.pathname === "/signup") {
  return (
    <Signup
      user={user}
      customProfession={customProfession}
      isOtherProfession={isOtherProfession}
      message={message}
      showNameError={showNameError}
      nameError={nameError}
      showMobileError={showMobileError}
      contactExists={contactExists}
      contactStatus={contactStatus}
      checkingContact={checkingContact}
      isSignupDisabled={isSignupDisabled}
      onChange={handleChange}
      onCustomProfessionChange={setCustomProfession}
      onProfessionChange={handleProfessionChange}
      onAddressChange={handleSignupAddressChange}
      onMessage={handleSignupMessage}
      onSubmit={handleSignup}
      onSwitchToLogin={handleSwitchToLogin}
    />
  );
}
return <LandingPage
  onGetStarted={handleGetStarted}
  onLogin={handleLandingLogin}
  user={loggedIn ? user : undefined}
  onLogout={handleLogout}
/>;
}

export default App;
