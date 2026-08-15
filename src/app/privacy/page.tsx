import { PageHero } from "@/components/marketing-sections";
import { siteConfig } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/privacy");

export default function PrivacyPage() {
  return (
    <main>
      <PageHero
        title="A plain-language privacy notice."
        description="Bull Creek collects only the information needed to review and respond to a service inquiry."
      />
      <article className="shell legal-copy">
        <h2>Information we collect</h2>
        <p>
          The quote form may collect your name, phone number, email address,
          neighborhood or ZIP code, property type, pool condition, requested
          service, timing, role or organization, and details you choose to provide.
        </p>
        <h2>How we use it</h2>
        <p>
          We use this information to evaluate route and service fit, respond by
          phone, text, or email, prepare a proposal when appropriate, prevent spam,
          and maintain basic records of the inquiry.
        </p>
        <h2>Service providers</h2>
        <p>
          Hosting, email-delivery, security, and privacy-respecting analytics
          providers may process limited information on our behalf. Personally
          identifiable form content is not intentionally sent to analytics.
        </p>
        <h2>Retention and choices</h2>
        <p>
          Inquiry data is retained only as reasonably needed to respond, maintain
          business records, or meet legal obligations. To request access,
          correction, or deletion, contact{" "}
          {siteConfig.contact.emailHref ? (
            <a href={siteConfig.contact.emailHref}>
              {siteConfig.contact.emailDisplay}
            </a>
          ) : (
            siteConfig.contact.emailDisplay
          )}
          .
        </p>
        {!siteConfig.isLive ? (
          <p className="field-note">
            This draft must be reviewed with the final processors, retention
            policy, and contact information before public launch.
          </p>
        ) : null}
      </article>
    </main>
  );
}
