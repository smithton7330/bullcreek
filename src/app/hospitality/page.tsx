import Link from "next/link";
import {
  FinalCta,
  PageHero,
} from "@/components/marketing-sections";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/hospitality");

const evaluationItems = [
  "Property type and guest-use pattern",
  "Number of pools and spas",
  "Current water and equipment condition",
  "Required visit frequency and service windows",
  "Access, parking, and guest coordination",
  "Reporting and escalation contacts",
  "Extra-visit and after-hours expectations",
  "Vendor onboarding and insurance requirements",
  "Applicable operating and recordkeeping requirements",
] as const;

const faqs = [
  [
    "Which Austin properties can inquire?",
    "Bull Creek is evaluating professionally managed short-term rentals, hotels, and boutique hotels across Austin. Property fit is reviewed individually; submitting an inquiry does not guarantee acceptance.",
  ],
  [
    "How is hospitality pool service priced?",
    "Managed short-term-rental care starts at $449 per month. Hotel and boutique-property work receives a custom proposal. Final pricing follows a site review and written scope; extra visits, after-hours response, recovery work, and unusual demand are separately scoped.",
  ],
  [
    "Does Bull Creek act as the property’s certified operator?",
    "Not under the standard hospitality offer described here. Bull Creek does not claim certified-operator duties, permit handling, inspection responsibility, or a compliance guarantee. Those responsibilities must be identified during qualification.",
  ],
  [
    "Is 24/7 response included?",
    "No. Bull Creek does not promise 24/7 coverage. Required service windows, escalation contacts, and any extra-visit or after-hours expectations are reviewed before a proposal is offered.",
  ],
  [
    "What visit information can the property contact receive?",
    "When included in the accepted written scope, the designated contact can receive a current pool photo, recorded chemistry readings, work performed, chemicals added, visible equipment concerns, and items needing approval.",
  ],
] as const;

export default function HospitalityPage() {
  return (
    <main>
      <PageHero
        title="Quiet pool operations for guest-facing properties."
        description="Bull Creek is evaluating professionally managed short-term rentals and boutique hotel properties throughout Austin. Hospitality service is offered only after the property’s pool, access, reporting, operating requirements, and route fit have been reviewed."
        note="Hospitality availability is limited and subject to site review, property requirements, an accepted written scope, and route capacity."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Hospitality pool care" },
        ]}
      />

      <section className="hospitality-paths" aria-labelledby="hospitality-paths-title">
        <div className="shell">
          <h2 id="hospitality-paths-title">Two hospitality paths. One careful review.</h2>
          <div className="hospitality-grid">
            <article id="managed-short-term-rentals">
              <h3>Managed short-term rentals</h3>
              <p className="hospitality-price">from $449 / month</p>
              <p>
                For professionally managed homes that need defined access,
                scheduled documentation, and clear escalation before guest arrival.
                Extra visits, after-hours response, recovery work, and unusual
                occupancy-related demand are separately scoped.
              </p>
            </article>
            <article id="hotels-and-boutique-properties">
              <h3>Hotels and boutique properties</h3>
              <p className="hospitality-price">custom proposal</p>
              <p>
                For properties with more complex usage, staffing, reporting,
                vendor, and operating requirements. Availability and pricing are
                discussed only after a site review and scope assessment.
              </p>
            </article>
          </div>
          <p className="pricing-note">
            Starting figures are before applicable sales tax. Submitting an inquiry
            does not guarantee route acceptance or create a service agreement.
          </p>
        </div>
      </section>

      <section className="band document-section" aria-labelledby="document-title">
        <div className="shell document-layout">
          <div>
            <h2 id="document-title">Clear information for the people managing the property.</h2>
            <p>
              When documentation is included in an accepted written scope, the
              designated property contact can receive a current pool photo,
              recorded chemistry readings, work performed, chemicals added,
              visible equipment concerns, and items that need approval.
            </p>
            <p className="field-note">
              Visit documentation records the scheduled service. It does not
              replace required on-site safety inspections, certified-operator
              duties, or property-management responsibilities.
            </p>
          </div>
          <div className="hospitality-ledger" aria-label="Illustrative hospitality service record">
            <span>Illustrative site record</span>
            <dl>
              <div>
                <dt>Property</dt>
                <dd>Guest-facing</dd>
              </div>
              <div>
                <dt>Access</dt>
                <dd>Defined window</dd>
              </div>
              <div>
                <dt>Reporting</dt>
                <dd>Named contact</dd>
              </div>
              <div>
                <dt>Escalation</dt>
                <dd>Written scope</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="evaluation-section" aria-labelledby="evaluation-title">
        <div className="shell split-detail">
          <div className="section-intro">
            <h2 id="evaluation-title">What we review before proposing service.</h2>
            <p>
              The intake is intentionally specific because facility use and
              operating duties differ from property to property.
            </p>
          </div>
          <ul className="ruled-list">
            {evaluationItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="commercial-qualifier" aria-labelledby="qualifier-title">
        <div className="shell scope-layout">
          <h2 id="qualifier-title">A site evaluation, not an unrestricted commercial promise.</h2>
          <div>
            <p>
              Shared-use and hospitality pools may have operator, testing,
              recordkeeping, permitting, insurance, and vendor requirements that
              differ from residential care. Bull Creek does not claim to be the
              certified operator, guarantee regulatory compliance, handle permits,
              or provide 24/7 coverage.
            </p>
            <p>
              Service begins only after the property, applicable requirements,
              route capacity, and a written scope have been reviewed and accepted.
            </p>
            <p>
              Review how{" "}
              <Link className="text-link" href="/service-areas/austin">
                Austin service-area qualification
              </Link>{" "}
              works and read about Bull Creek’s{" "}
              <Link className="text-link" href="/about">
                owner-led service approach
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="band faq-section" aria-labelledby="hospitality-faq-title">
        <div className="shell faq-layout">
          <div className="section-intro">
            <h2 id="hospitality-faq-title">Questions before a site evaluation.</h2>
          </div>
          <dl>
            {faqs.map(([question, answer]) => (
              <div key={question}>
                <dt>{question}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FinalCta title="Tell us what the property needs." hospitality />
    </main>
  );
}
