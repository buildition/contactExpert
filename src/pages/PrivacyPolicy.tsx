
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./PrivacyPolicy.css";

type PrivacyPolicyProps = {
  user?: { name: string; profession: string };
  onLogout?: () => void;
};

function PrivacyPolicy({ user, onLogout }: PrivacyPolicyProps) {
  const navigate = useNavigate();

  return (
    <div className="privacy-page">
      <Header
        onLogin={() => navigate("/login")}
        onGetStarted={() => navigate("/signup")}
        user={user}
        onLogout={onLogout}
        onProfileClick={() => navigate("/profile")}
        onPrivacyClick={() => navigate("/privacy")}
        onAcceptedContactsClick={() => navigate("/accepted-contacts")}
        onNotificationClick={() => navigate("/pending-requests")}
        activePage="none"
      />

      <main className="privacy-container">
        <div className="privacy-hero">
          <h1>Privacy Policy</h1>
          {/* <p>
            Your privacy matters to us. Learn how ContactExpert
            collects, uses, stores, and protects your information.
          </p> */}
          <span>Last Updated: December 29, 2026</span>
        </div>

        <div className="privacy-content">
          <section>
            <h2>1. Introduction</h2>
            <p>
              Welcome to ContactExpert ("we", "our", or "us").
              ContactExpert is a platform that helps users discover
              local service professionals and connect with them.
            </p>
            <p>
              This Privacy Policy explains how we collect, use,
              disclose, and protect your personal information when
              you visit or use our website and services.
            </p>
          </section>

          <section>
            <h2>2. Information We Collect</h2>
            <p>
              When you register or use ContactExpert, we may collect
              the following information:
            </p>
            <ul>
              <li>Name</li>
              <li>Mobile number</li>
              <li>Email address, where provided</li>
              <li>Profession or service type</li>
              <li>Service location or address</li>
              <li>Profile description and other details you provide</li>
              <li>Account authentication and session information</li>
            </ul>
            <p>
              We may also collect information that you provide when
              contacting us or using our platform features.
            </p>
          </section>

          <section>
            <h2>3. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul>
              <li>Create and manage user accounts.</li>
              <li>Display relevant service professionals in search results.</li>
              <li>Help users discover professionals by service and location.</li>
              <li>Enable contact requests between users.</li>
              <li>Manage accepted, pending, and rejected contact requests.</li>
              <li>Maintain account security and prevent unauthorized access.</li>
              <li>Improve our website and user experience.</li>
              <li>Respond to support requests and inquiries.</li>
            </ul>
          </section>

          <section>
            <h2>4. Public Profile and Search Visibility</h2>
            <p>
              ContactExpert allows registered service professionals
              and other listed contacts to appear in public search
              results so that visitors can discover relevant services.
            </p>
            <p>
              Information such as your name, profession, profile
              description, and service location may be displayed
              publicly in search results.
            </p>
            <p>
              Your mobile number and other private account information
              are not intended to be displayed in public search results.
              Please do not include sensitive personal information in
              your public profile description.
            </p>
          </section>

          <section>
            <h2>5. Mobile Number Privacy and Contact Requests</h2>
            <p>
              ContactExpert provides privacy settings that allow
              users to control the visibility of their mobile numbers.
            </p>
            <ul>
              <li>
                When contact visibility is enabled, your mobile number
                may be visible to other users according to your settings.
              </li>
              <li>
                When contact visibility is disabled, your number is
                masked from other users.
              </li>
              <li>
                Other users may submit a request to access your number.
              </li>
              <li>
                You can review pending requests and accept or reject them.
              </li>
              <li>
                When you accept a request, your mobile number becomes
                visible to the requesting user as permitted by the feature.
              </li>
            </ul>
            <p>
              You are responsible for reviewing your privacy settings
              and contact requests.
            </p>
          </section>

          <section>
            <h2>6. Information Sharing</h2>
            <p>
              We do not intend to sell your personal information.
              Information may be shared in the following circumstances:
            </p>
            <ul>
              <li>
                With other users, as permitted by your profile and
                contact visibility settings.
              </li>
              <li>
                With service providers that help us operate and maintain
                the platform.
              </li>
              <li>
                Where required by applicable law or a lawful request
                from an authorized authority.
              </li>
              <li>
                Where necessary to protect the rights, safety, and
                security of ContactExpert and its users.
              </li>
            </ul>
          </section>

          <section>
            <h2>7. Data Storage and Security</h2>
            <p>
              ContactExpert uses third-party infrastructure and services
              to operate its website, manage accounts, and store
              application data.
            </p>
            <p>
              We take reasonable measures intended to protect personal
              information against unauthorized access, alteration,
              disclosure, or destruction.
            </p>
            <p>
              However, no online platform or electronic storage system
              can guarantee absolute security.
            </p>
          </section>

          <section>
            <h2>8. Data Retention and Account Deletion</h2>
            <p>
              We retain personal information for as long as necessary
              to provide our services, maintain account functionality,
              comply with legal obligations, and resolve disputes.
            </p>
            <p>
              If you want to delete your ContactExpert account, you can
              use the account deletion feature where available or
              contact us for assistance.
            </p>
            <p>
              Some information may need to be retained where required
              by applicable law or for legitimate legal purposes.
            </p>
          </section>

          <section>
            <h2>9. Third-Party Services</h2>
            <p>
              ContactExpert may use third-party services for hosting,
              application infrastructure, location search, and other
              operational purposes.
            </p>
            <p>
              These services may process information according to
              their own privacy policies and applicable terms.
              We encourage users to review the privacy policies of
              relevant third-party providers.
            </p>
          </section>

          <section>
            <h2>10. Your Privacy Rights and Choices</h2>
            <p>
              Subject to applicable law, you may have the right to:
            </p>
            <ul>
              <li>Access information associated with your account.</li>
              <li>Request correction of inaccurate information.</li>
              <li>Update your profile and privacy settings.</li>
              <li>Control your contact number visibility.</li>
              <li>Withdraw consent where applicable.</li>
              <li>Request deletion of your account and personal data.</li>
              <li>Raise a privacy-related complaint with us.</li>
            </ul>
          </section>

          <section>
            <h2>11. Children's Privacy</h2>
            <p>
              ContactExpert is not intended for children to create
              independent accounts or provide personal information
              without the required authorization under applicable law.
            </p>
            <p>
              If we become aware that personal information has been
              collected inappropriately from a child, we will take
              appropriate steps as required by applicable law.
            </p>
          </section>

          <section>
            <h2>12. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time
              to reflect changes in our services, practices, or
              applicable legal requirements.
            </p>
            <p>
              Any updated version will be published on this page
              with a revised update date.
            </p>
          </section>

          <section>
            <h2>13. Contact Us</h2>
            <p>
              If you have questions, concerns, or requests regarding
              this Privacy Policy or your personal information,
              please contact us.
            </p>
            <div className="privacy-contact">
              <p><strong>Platform:</strong> ContactExpert</p>
              <p>
                <strong>Website:</strong>{" "}
                <a href="https://contactexpert.in">
                  contactexpert.in
                </a>
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a href="mailto:support.contactexpert@gmail.com">
                  support.contactexpert@gmail.com
                </a>
              </p>
              <p>
                <strong>Contact page:</strong>{" "}
                <a href="/contact">Contact Us</a>
              </p>
            </div>
          </section>

          <div className="privacy-bottom">
            <p>
              Thank you for trusting ContactExpert.
            </p>
            <button
              type="button"
              onClick={() => navigate("/")}
            >
              Back to Home
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default PrivacyPolicy;
