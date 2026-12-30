/// <reference types="google.maps" />

import { useEffect, useRef } from "react";
import type { ChangeEventHandler, FormEventHandler } from "react";
import Select from "react-select";
import { professionGroups } from "../data/professions";
// import contactExpertLogo from "../assets/images/ContactExpert_Logo.png";
import { useNavigate } from "react-router-dom";
import LandingHeader from "./LandingHeader";
import Footer from "./Footer";
import signupExpertImage from "../assets/images/signup-expert.png";
import "./Signup.css";

type SignupUser = {
  name: string;
  profession: string;
  description: string;
  contact: string;
  password: string;
};

type SignupProps = {
  user: SignupUser;
  customProfession: string;
  isOtherProfession: boolean;
  message: string;
  showNameError: boolean;
  nameError: string;
  showMobileError: boolean;
  contactExists: boolean;
  contactStatus: string;
  checkingContact: boolean;
  isSignupDisabled: boolean;

  onChange: ChangeEventHandler<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >;
  onCustomProfessionChange: (value: string) => void;
  onProfessionChange: (value: string) => void;
  onAddressChange: (address: string) => void;
  onMessage: (message: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onSwitchToLogin: () => void;
};

function Signup({
  user,
  customProfession,
  isOtherProfession,
  message,
  showNameError,
  nameError,
  showMobileError,
  contactExists,
  contactStatus,
  checkingContact,
  isSignupDisabled,
  onChange,
  onCustomProfessionChange,
  onProfessionChange,
  onAddressChange,
  onMessage,
  onSubmit,
  onSwitchToLogin,
}: SignupProps) {
  const locationRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Initialize Google Places autocomplete when Signup mounts.
  useEffect(() => {
    let autocomplete: google.maps.places.PlaceAutocompleteElement | null = null;

    let cancelled = false;

    const initializeAutocomplete = async () => {
      const { PlaceAutocompleteElement } = (await google.maps.importLibrary(
        "places",
      )) as google.maps.PlacesLibrary;

      if (cancelled || !locationRef.current) return;

      autocomplete = new PlaceAutocompleteElement();

      autocomplete.placeholder = "Search your service location...";
      autocomplete.includedRegionCodes = ["in"];

      autocomplete.addEventListener(
        "gmp-select",
        async (event: google.maps.places.PlacePredictionSelectEvent) => {
          try {
            const place = event.placePrediction.toPlace();

            await place.fetchFields({
              fields: ["formattedAddress", "location"],
            });

            onAddressChange(place.formattedAddress || "");
          } catch (error) {
            console.error("Place selection error:", error);
            onMessage("Unable to fetch the selected location.");
          }
        },
      );

      locationRef.current.replaceChildren(autocomplete);
    };

    initializeAutocomplete().catch((error) => {
      if (!cancelled) {
        console.error("Google Maps initialization error:", error);
        onMessage("Unable to load Google Maps. Please try again.");
      }
    });

    return () => {
      cancelled = true;
      autocomplete?.remove();
    };
  }, [onAddressChange, onMessage]);

  return (
    <div className="signup-page">
      <LandingHeader onLogin={() => navigate("/login")} activePage="none" />

      <main className="signup-main">
        <section className="signup-layout">
          {/* Left image section */}
          <div className="signup-visual">
            <img
              src={signupExpertImage}
              alt="Professional home service expert"
              className="signup-visual-image"
            />

            <div className="signup-visual-overlay">
              <span className="signup-tagline">JOIN CONTACTEXPERT</span>

              <h1>
                Your Skills.
                <br />
                Your Identity.
                <br />
                <span>Your Opportunities.</span>
              </h1>

              <p>
                Create your professional profile and connect with customers
                looking for trusted local service providers.
              </p>

              <div className="signup-benefits">
                <div>✓ Get discovered by local customers</div>
                <div>✓ Build your professional network</div>
                <div>✓ Connect directly with people</div>
              </div>
            </div>
          </div>

          {/* Right signup form */}
          <div className="signup-form-panel">
            <div className="auth-container">
              <form className="auth-form signup-form" onSubmit={onSubmit}>
                {/* <div className="auth-brand">
                  <img
                    src={contactExpertLogo}
                    alt="Contact Link"
                    className="brand-logo auth-logo"
                  />
                </div> */}

                <h2>Create Account</h2>

                {message && <p className="message">{message}</p>}

                <label htmlFor="name">
                  Name<span>*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={user.name}
                  onChange={onChange}
                  required
                />

                {(showNameError || nameError) && (
                  <small className="contact-validation error">
                    {nameError || "Name should contain letters only."}
                  </small>
                )}

                <label htmlFor="profession">
                  Profession<span>*</span>
                </label>

                <Select
                  inputId="profession"
                  name="profession"
                  options={professionGroups}
                  value={
                    isOtherProfession
                      ? {
                          value: "Other (Please Specify)",
                          label: "Other (Please Specify)",
                        }
                      : user.profession
                        ? {
                            value: user.profession,
                            label: user.profession,
                          }
                        : null
                  }
                  onChange={(selectedOption) => {
                    onProfessionChange(selectedOption?.value || "");
                  }}
                  placeholder="Search or select your profession..."
                  isSearchable
                  isClearable
                />

                {isOtherProfession && (
                  <input
                    type="text"
                    placeholder="Add your profession"
                    value={customProfession}
                    onChange={(event) =>
                      onCustomProfessionChange(event.target.value)
                    }
                    required
                  />
                )}

                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Enter your description (optional)"
                  value={user.description}
                  onChange={onChange}
                  maxLength={300}
                  rows={3}
                />

                {user.description.length > 0 && (
                  <small className="character-count">
                    {user.description.length}/300 characters
                  </small>
                )}

                <label>
                  Service Location<span>*</span>
                </label>
                <div ref={locationRef}></div>

                <label htmlFor="contact">
                  Contact Number<span>*</span>
                </label>
                <input
                  id="contact"
                  name="contact"
                  type="tel"
                  placeholder="Enter 10-digit mobile number"
                  value={user.contact}
                  onChange={onChange}
                  inputMode="numeric"
                  pattern="[6-9][0-9]{9}"
                  minLength={10}
                  maxLength={10}
                  title="Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9"
                  required
                />

                {showMobileError && (
                  <small className="contact-validation error">
                    Please enter a valid 10-digit mobile number.
                  </small>
                )}

                {user.contact.length === 10 && (
                  <small
                    className={
                      contactExists
                        ? "contact-validation error"
                        : contactStatus.includes("available")
                          ? "contact-validation success"
                          : "contact-validation"
                    }
                  >
                    {checkingContact
                      ? "Checking contact number..."
                      : contactStatus}
                  </small>
                )}

                <label htmlFor="password">
                  Password<span>*</span>
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter password"
                  value={user.password}
                  onChange={onChange}
                  minLength={8}
                  required
                />

                <button type="submit" disabled={isSignupDisabled}>
                  Sign Up
                </button>

                <p>
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="switch-button"
                    onClick={onSwitchToLogin}
                  >
                    Login
                  </button>
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Signup;
