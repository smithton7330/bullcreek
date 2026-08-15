import Link from "next/link";
import { FinalCta, PageHero } from "@/components/marketing-sections";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/service-areas/austin");

const qualificationSteps = [
  "Confirm the Austin service address or ZIP code",
  "Review whether the request is residential or hospitality",
  "Understand pool condition, access, timing, and requested scope",
  "Check current route capacity before recommending the next step",
] as const;

const faqs = [
  [
    "What part of Austin does Bull Creek serve?",
    "Bull Creek accepts residential quote requests and hospitality site-evaluation inquiries throughout Austin. The company does not use a public neighborhood whitelist; each address is checked against current route capacity and the requested service.",
  ],
  [
    "Does citywide coverage guarantee immediate service?",
    "No. Citywide coverage means Austin addresses can be considered. It does not guarantee that every address has an immediate opening. Timing, access, pool condition, scope, and route capacity all affect fit.",
  ],
  [
    "Can both homes and hospitality properties inquire?",
    "Yes. Austin homeowners can request recurring pool care, and professionally managed short-term rentals or boutique hotels can request a hospitality site evaluation. The two offers have different qualification and scope requirements.",
  ],
  [
    "How is residential pricing confirmed?",
    "Published residential plans start at $289 per month for Weekly Care, $349 for Pool + Spa, and $389 for Estate Care. Final scope follows the Pool Health Baseline and depends on pool condition, service needs, and route availability.",
  ],
  [
    "What information should I send first?",
    "Start with the service address or ZIP code, property type, pool or pool-and-spa setup, current condition, and preferred timing. Do not send gate codes or payment information in the first request.",
  ],
] as const;

export default function AustinServiceAreaPage() {
  return (
    <main>
      <PageHero
        title="Austin pool service, qualified by route."
        description="Bull Creek Pool Co. accepts residential pool-care requests and hospitality site-evaluation inquiries throughout Austin, Texas. Service at a specific address is confirmed only after location, timing, pool condition, requested scope, and current route capacity are reviewed."
        note="Citywide Austin coverage is a service-area commitment, not a guarantee of immediate availability at every address."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Austin service area" },
        ]}
      />

      <section className="hospitality-paths" aria-labelledby="austin-paths-title">
        <div className="shell">
          <h2 id="austin-paths-title">One Austin service area. Two distinct paths.</h2>
          <div className="hospitality-grid">
            <article>
              <h3>Residential pool care</h3>
              <p>
                Recurring weekly care for Austin homes includes cleaning, water
                testing and balancing, routine chemicals, basket service, a visual
                equipment check, and a documented visit update. Plans start at
                $289 per month, with final scope confirmed after the pool review.
              </p>
              <Link className="text-link" href="/residential-pool-care">
                Review residential scope and pricing
              </Link>
            </article>
            <article>
              <h3>Hospitality pool care</h3>
              <p>
                Professionally managed short-term rentals and boutique hotels can
                request a site evaluation. Property requirements, reporting,
                service windows, operating responsibilities, and route capacity
                are reviewed before a written scope is considered.
              </p>
              <Link className="text-link" href="/hospitality">
                Review hospitality qualification
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="band detail-band" aria-labelledby="route-check-title">
        <div className="shell split-detail">
          <div className="section-intro">
            <h2 id="route-check-title">How an Austin address is qualified.</h2>
            <p>
              The route check happens before Bull Creek recommends a baseline,
              recurring plan, or hospitality site evaluation.
            </p>
          </div>
          <ol className="ruled-list">
            {qualificationSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="scope-section" aria-labelledby="coverage-limits-title">
        <div className="shell scope-layout">
          <h2 id="coverage-limits-title">What citywide coverage does not mean.</h2>
          <div>
            <p>
              Bull Creek does not promise immediate availability, unlimited travel,
              or acceptance of every Austin property. Route capacity remains a
              service-quality guardrail, and a quote request does not create a
              service agreement.
            </p>
            <p>
              This page describes Austin coverage only. It does not claim service
              in every surrounding city or create neighborhood-specific promises.
              If an address is a fit, the written scope confirms what Bull Creek
              will provide.
            </p>
            <Link className="text-link" href="/about">
              Read about the owner-led service approach
            </Link>
          </div>
        </div>
      </section>

      <section className="band faq-section" aria-labelledby="austin-faq-title">
        <div className="shell faq-layout">
          <div className="section-intro">
            <h2 id="austin-faq-title">Austin service-area questions.</h2>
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

      <FinalCta title="Check your Austin address and pool-care needs." />
    </main>
  );
}
