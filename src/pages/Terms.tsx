
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Terms.css";

type TermsProps = {
  user?: { name: string; profession: string };
  onLogout?: () => void;
};

function Terms({ user, onLogout }: TermsProps) {
  const navigate = useNavigate();

  return (
    <div className="terms-page">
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

      <main className="terms-container">
        <div className="terms-header">
          <h1>Terms &amp; Conditions</h1>
          {/* <p>
            Please read these Terms &amp; Conditions carefully before using
            ContactExpert.
          </p> */}
          <span>Last Updated: December 29, 2026</span>
        </div>

        <section className="terms-content">
          <h2>1. Introduction</h2>
          <p>
            Welcome to ContactExpert. These Terms &amp; Conditions govern your
            access to and use of the ContactExpert website and services.
            By accessing or using our platform, you agree to follow these
            terms. If you do not agree, please do not use the platform.
          </p>

          <h2>2. About ContactExpert</h2>
          <p>
            ContactExpert is a platform designed to help users discover and
            connect with local service providers and professionals. We
            facilitate connections between users and service providers but
            are not the actual provider of the services listed on the
            platform.
          </p>

          <h2>3. User Registration and Account</h2>
          <ul>
            <li>You must provide accurate and complete information when creating an account.</li>
            <li>You are responsible for maintaining the confidentiality of your login credentials.</li>
            <li>You must keep your profile information up to date.</li>
            <li>You must not create an account using another person's identity or information without permission.</li>
            <li>You are responsible for activities carried out through your account.</li>
          </ul>

          <h2>4. User Responsibilities</h2>
          <p>When using ContactExpert, you agree that you will not:</p>
          <ul>
            <li>Provide false, misleading, or inaccurate information.</li>
            <li>Use the platform for unlawful, fraudulent, or harmful activities.</li>
            <li>Post offensive, abusive, or inappropriate content.</li>
            <li>Misuse another user's contact information.</li>
            <li>Attempt to access another user's account without authorization.</li>
            <li>Interfere with the operation, security, or availability of the platform.</li>
            <li>Use automated methods to collect user information without permission.</li>
          </ul>

          <h2>5. Service Providers and Listings</h2>
          <p>
            Service providers are responsible for the accuracy of their
            profile details, profession, service location, contact information,
            and descriptions. ContactExpert does not independently guarantee
            the qualifications, experience, quality, pricing, availability,
            or reliability of every listed service provider.
          </p>
          <p>
            Users should independently verify a service provider's identity,
            credentials, pricing, and suitability before engaging their
            services.
          </p>

          <h2>6. Contact Information and Privacy</h2>
          <p>
            ContactExpert provides privacy controls that allow users to
            manage the visibility of their contact numbers. Depending on
            the selected privacy settings, contact information may be
            displayed publicly, masked, or shared after a contact request
            is accepted.
          </p>
          <p>
            You agree to respect other users' privacy settings and use
            contact information only for legitimate communication related
            to the platform.
          </p>
          <p>
            Our collection and use of personal information are explained
            in our <a href="/privacy-policy">Privacy Policy</a>.
          </p>

          <h2>7. Communication Between Users</h2>
          <p>
            ContactExpert helps users connect directly with service
            providers. Any discussions, negotiations, appointments,
            payments, or agreements between users and service providers
            take place independently between those parties.
          </p>
          <p>
            Users are responsible for exercising appropriate care when
            communicating with or meeting other users.
          </p>

          <h2>8. Payments and Transactions</h2>
          <p>
            Unless explicitly stated otherwise on the platform, ContactExpert
            does not collect payments for services provided by listed
            professionals. Any payment terms, service charges, refunds, or
            disputes relating to services should be discussed directly
            between the user and the service provider.
          </p>

          <h2>9. Account Suspension and Termination</h2>
          <p>
            ContactExpert reserves the right to restrict, suspend, or
            terminate access to an account if we reasonably believe that
            the account has violated these Terms &amp; Conditions, misused
            the platform, or created a risk to other users or the platform.
          </p>
          <p>
            You may stop using the platform and request account deletion
            through the available account settings or by contacting us.
          </p>

          <h2>10. Intellectual Property</h2>
          <p>
            The ContactExpert name, logo, website design, branding, and
            original platform content are owned by or used with permission
            by ContactExpert. You may not copy, reproduce, modify, or
            distribute these materials without prior written permission,
            except where permitted by applicable law.
          </p>
          <p>
            Users remain responsible for ensuring that content they submit
            does not violate another person's intellectual property rights.
          </p>

          <h2>11. Third-Party Services and Links</h2>
          <p>
            The platform may use third-party services, including location
            and mapping services, or provide links to external websites.
            Such services are governed by their respective terms and
            privacy policies. ContactExpert is not responsible for the
            content, availability, or practices of third-party services.
          </p>

          <h2>12. Disclaimer and Limitation of Liability</h2>
          <p>
            ContactExpert is provided on an "as available" basis. While
            we aim to keep the platform useful and accessible, we do not
            guarantee uninterrupted availability, error-free operation,
            or the accuracy and completeness of all user-provided
            information.
          </p>
          <p>
            To the extent permitted by applicable law, ContactExpert is
            not responsible for the quality of services provided by
            independent professionals, disputes between users, or losses
            arising from interactions arranged through the platform.
          </p>
          <p>
            Nothing in these terms excludes liability that cannot legally
            be excluded under applicable law.
          </p>

          <h2>13. Indemnification</h2>
          <p>
            You agree to be responsible for claims, losses, or expenses
            arising from your unlawful use of the platform, violation of
            these terms, or infringement of another person's rights,
            to the extent permitted by applicable law.
          </p>

          <h2>14. Changes to These Terms</h2>
          <p>
            We may update these Terms &amp; Conditions from time to time.
            Updated terms will be published on this page with a revised
            "Last Updated" date. Your continued use of ContactExpert
            after changes are published constitutes acceptance of the
            updated terms, where permitted by law.
          </p>

          <h2>15. Governing Law</h2>
          <p>
            These Terms &amp; Conditions are governed by the laws of India.
            Any disputes will be subject to the jurisdiction of the
            competent courts in India, subject to applicable law.
          </p>

          <h2>16. Contact Us</h2>
          <p>
            If you have questions about these Terms &amp; Conditions,
            please contact us:
          </p>
          <p>
            <strong>Website:</strong>{" "}
            <a href="https://contactexpert.in">contactexpert.in</a>
          </p>
          <p>
            <strong>Email:</strong> support.contactexpert@gmail.com
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Terms;
