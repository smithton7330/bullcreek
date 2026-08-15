import { PageHero } from "@/components/marketing-sections";
import { siteConfig } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/terms");

export default function TermsPage() {
  return (
    <main>
      <PageHero
        title="Website terms."
        description="The website explains Bull Creek’s intended offer and collects interest; it is not a service agreement."
      />
      <article className="shell legal-copy">
        <h2>Quotes and route availability</h2>
        <p>
          Starting prices, service descriptions, and route areas are informational.
          Final scope, pricing, taxes, timing, route acceptance, and service terms
          are confirmed in writing after the property is reviewed.
        </p>
        <h2>No service agreement from a form</h2>
        <p>
          Submitting a quote request or site-evaluation inquiry does not create a
          service agreement, reserve route capacity, or guarantee availability.
        </p>
        <h2>Hospitality inquiries</h2>
        <p>
          Hospitality availability is limited and subject to certification,
          site/compliance review, insurance and vendor requirements, staffing, and
          route capacity. The website does not promise certified-operator coverage,
          permit handling, regulatory compliance, or emergency service.
        </p>
        {!siteConfig.isLive ? (
          <>
            <h2>Professional review before launch</h2>
            <p className="field-note">
              These prototype terms must be replaced or reviewed by qualified
              Texas counsel before the business accepts service or payment.
            </p>
          </>
        ) : null}
      </article>
    </main>
  );
}
