
import type {
  ChangeEventHandler,
  FormEventHandler,
} from "react";
import { useNavigate } from "react-router-dom";

import LandingHeader from "./LandingHeader";
import Footer from "./Footer";

import signupExpertImage from "../assets/images/signup-expert.png";
import "./Login.css";

type LoginProps = {
  contact: string;
  password: string;
  message: string;
  isLoginDisabled: boolean;

  onChange: ChangeEventHandler<HTMLInputElement>;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onSwitchToSignup: () => void;
};

function Login({
  contact,
  password,
  message,
  isLoginDisabled,
  onChange,
  onSubmit,
  onSwitchToSignup,
}: LoginProps) {
  const navigate = useNavigate();

  return (
    <div className="login-page">
      <LandingHeader
        onLogin={() => navigate("/login")}
        activePage="none"
      />

      <main className="login-main">
        <section className="login-layout">

          {/* Left image section */}
          <div className="login-visual">
            <img
              src={signupExpertImage}
              alt="ContactExpert professional service provider"
              className="login-visual-image"
            />

            <div className="login-visual-overlay">
              <span className="login-tagline">
                WELCOME BACK
              </span>

              <h1>
                Your Trusted
                <br />
                <span>Local Network</span>
                <br />
                Awaits You.
              </h1>

              <p>
                Sign in to ContactExpert and stay connected
                with trusted professionals and customers
                in your local community.
              </p>

              <div className="login-benefits">
                <div>✓ Connect with trusted local experts</div>
                <div>✓ Manage your professional contacts</div>
                <div>✓ Discover services near you</div>
              </div>
            </div>
          </div>

          {/* Right login form */}
          <div className="login-form-panel">
            <div className="login-form-container">
              <form
                className="login-form"
                onSubmit={onSubmit}
              >
                <div className="login-heading">
                  

                  <h2>Welcome Back!</h2>

                  <p>
                    Login to continue to your account.
                  </p>
                </div>

                {message && (
                  <p
                    className={
                      message.toLowerCase().includes("success")
                        ? "login-message success"
                        : "login-message"
                    }
                  >
                    {message}
                  </p>
                )}

                <label htmlFor="login-contact">
                  Contact Number<span>*</span>
                </label>

                <input
                  id="login-contact"
                  name="contact"
                  type="tel"
                  placeholder="Enter 10-digit mobile number"
                  value={contact}
                  onChange={onChange}
                  inputMode="numeric"
                  pattern="[6-9][0-9]{9}"
                  minLength={10}
                  maxLength={10}
                  title="Enter a valid 10-digit Indian mobile number"
                  required
                />

                <label htmlFor="login-password">
                  Password<span>*</span>
                </label>

                <input
                  id="login-password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={onChange}
                  minLength={8}
                  required
                />

                <button
                  type="submit"
                  className="login-submit-button"
                  disabled={isLoginDisabled}
                >
                  Login
                </button>

                <p className="login-switch-text">
                  Don't have an account?{" "}
                  <button
                    type="button"
                    className="login-switch-button"
                    onClick={onSwitchToSignup}
                  >
                    Sign Up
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

export default Login;
