import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Cody's Solar privacy policy — how we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h1 className="font-display text-3xl sm:text-4xl text-foreground mb-8">
          Privacy Policy
        </h1>

        <div className="prose prose-sm max-w-none text-foreground space-y-6">
          <p className="text-muted-foreground">
            Last updated: February 2026
          </p>

          <section>
            <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
              1. Information We Collect
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              When you request a solar quote through our website, we collect the
              information you provide directly: your name, email address, phone
              number, home address, homeowner status, roof type, utility
              provider, average monthly electric bill, and your preferred
              timeline for going solar. We also collect standard web analytics
              data such as page views, button clicks, and device information to
              improve our website experience.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
              2. How We Use Your Information
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We use your personal information to prepare and deliver your
              custom solar quote, contact you to discuss your solar options,
              and improve our services. We do not sell your personal information
              to third parties. We may share your information with our
              installation partners only when necessary to fulfill your quote
              request and with your knowledge.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
              3. Data Storage &amp; Security
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Your data is transmitted securely over HTTPS and stored using
              industry-standard encryption practices. We retain your information
              only as long as necessary to fulfill the purposes described in
              this policy or as required by law. We use trusted third-party
              services (such as email delivery and data storage providers) that
              maintain their own security standards.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
              4. Cookies &amp; Analytics
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Our website may use cookies and similar technologies to remember
              your preferences, understand how you interact with our site, and
              improve our marketing efforts. You can control cookie settings
              through your browser preferences. We use a lightweight, first-party
              analytics system that logs events like page views and form
              interactions. No personally identifiable information is shared with
              external analytics platforms unless you have given explicit consent.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
              5. Your Rights
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              You have the right to access, correct, or delete your personal
              information at any time. To make a request, contact us at{" "}
              <a
                href="mailto:privacy@codyssolar.com"
                className="text-primary underline"
              >
                privacy@codyssolar.com
              </a>
              . If you are a California resident, you may have additional rights
              under the CCPA. We will respond to all requests within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
              6. Contact Us
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have questions about this privacy policy or our data
              practices, please contact us at:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-1 mt-2">
              <li>
                Email:{" "}
                <a
                  href="mailto:privacy@codyssolar.com"
                  className="text-primary underline"
                >
                  privacy@codyssolar.com
                </a>
              </li>
              <li>Phone: 1-800-555-0199</li>
              <li>Cody&rsquo;s Solar, United States</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
