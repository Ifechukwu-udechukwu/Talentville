import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <main className="min-h-screen bg-background px-4 pb-24 pt-36 md:px-8">
      <article className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="mb-8 inline-block text-sm text-gold hover:underline"
        >
          Back to home
        </Link>

        <h1 className="font-display text-4xl font-bold text-foreground md:text-6xl">
          Privacy Policy
        </h1>

        <p className="mt-4 text-sm text-muted-foreground">
          Last updated: 19 December 2026
        </p>

        <div className="mt-12 space-y-10 text-sm leading-relaxed text-muted-foreground md:text-base">

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-foreground">
              1. About this policy
            </h2>

            <p>
              This policy explains how The Talentville Africa handles
              information collected through talentvilleafrica.com.
              It covers website enquiries, analytics, cookies and
              interactions with third-party services.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-foreground">
              2. Information we collect
            </h2>

            <p className="mb-4">
              When you contact us, we may receive information that you
              voluntarily provide, including your name, email address,
              contact details and the contents of your enquiry.
            </p>

            <p>
              If you accept analytics cookies, we may also collect:
            </p>

            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Website pages visited and referral information.</li>
              <li>Browser and device information.</li>
              <li>Approximate geographic location.</li>
              <li>Session information and cookie identifiers.</li>
              <li>Service page interactions and scrolling activity.</li>
              <li>WhatsApp and social media link clicks.</li>
              <li>Video playback and booking link interactions.</li>
              <li>Successful contact form submission events.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-foreground">
              3. How we use information
            </h2>

            <p>Information from this website may be used to:</p>

            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Respond to enquiries and booking requests.</li>
              <li>Communicate about requested services.</li>
              <li>Understand website usage and performance.</li>
              <li>Improve website navigation and user experience.</li>
              <li>Measure interest in our services and creative projects.</li>
              <li>Maintain and protect website functionality.</li>
            </ul>

            <p className="mt-4">
              Optional analytics processing is based on your consent.
              Information submitted through enquiries is used to
              respond to your request and manage related communications.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-foreground">
              4. Google Analytics and Tag Manager
            </h2>

            <p className="mb-4">
              We use Google Analytics 4 to understand how visitors
              interact with our website. Google Tag Manager manages
              the analytics tags used to collect these measurements.
            </p>

            <p className="mb-4">
              Analytics tags are loaded after you accept optional
              analytics cookies. Advertising storage, advertising
              user data and advertising personalization are disabled
              in our analytics consent configuration.
            </p>

            <p className="mb-4">
              Our custom analytics events are designed to record
              interactions rather than the personal information
              entered into contact forms.
            </p>

            <p>
              Learn more about how Google processes information at{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline"
              >
                Google's information practices
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-foreground">
              5. Cookies and consent
            </h2>

            <p className="mb-4">
              When you first visit our website, you can accept or
              reject optional analytics cookies.
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Accept analytics: allows Google Analytics to measure
                your website interactions.
              </li>
              <li>
                Reject analytics: prevents our optional analytics
                tags from loading.
              </li>
            </ul>

            <p className="mt-4">
              Your preference is saved in your browser. You can
              change or withdraw your analytics consent at any time
              using the Cookie settings button on the website.
              Withdrawal does not undo processing that took place
              before your preference changed.
            </p>

            <p className="mt-4">
              Rejecting analytics does not prevent you from browsing
              the website or contacting us.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-foreground">
              6. Third-party services
            </h2>

            <p className="mb-4">
              External service providers support website hosting,
              font delivery, contact form delivery and analytics.
              These services may process information necessary to
              provide their respective functionality.
            </p>

            <p>
              Our website also contains links to external platforms,
              including WhatsApp, Instagram, LinkedIn and YouTube.
              When you visit these platforms, their own privacy
              policies and data-handling practices apply.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-foreground">
              7. Data retention
            </h2>

            <p>
              Analytics information is subject to the retention
              settings of our Google Analytics property.
              Information submitted through enquiries may be kept
              for the period necessary to manage the enquiry and
              meet applicable business or legal obligations.
              Contact us for information about applicable retention
              periods and deletion requests.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-foreground">
              8. Your privacy rights
            </h2>

            <p>
              Subject to applicable data protection laws, you may
              have the right to request access to your personal
              information, request corrections or deletion, object
              to certain processing, request restrictions and
              withdraw consent.
            </p>

            <p className="mt-4">
              You may also contact the relevant data protection
              authority. In Nigeria, information is available from
              the{" "}
              <a
                href="https://ndpc.gov.ng/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline"
              >
                Nigeria Data Protection Commission
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-foreground">
              9. Changes to this policy
            </h2>

            <p>
              This policy may be updated when our website,
              services or data-handling practices change.
              The latest version will be available on this page.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold text-foreground">
              10. Contact us
            </h2>

            <p>
              For questions about this privacy policy or requests
              concerning your personal information, contact
              The Talentville Africa at:
            </p>

            <a
              href="mailto:info@talentvilleafrica.com"
              className="mt-4 inline-block break-all text-gold underline"
            >
              info@talentvilleafrica.com
            </a>
          </section>

        </div>
      </article>
    </main>
  );
};

export default PrivacyPolicy;
