import Link from "next/link";
import {
  CareProcess,
  FinalCta,
  PageHero,
  PricingRail,
} from "@/components/marketing-sections";
import { oneTimeServices } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/residential-pool-care");

const weeklyVisit = [
  "Confirm safe access, water level, and circulation",
  "Test and record water chemistry",
  "Empty skimmer and pump baskets",
  "Skim, brush, and vacuum as needed",
  "Add and document routine balancing chemicals",
  "Visually check equipment for leaks, unusual noise, air, pressure changes, and visible errors",
  "Restore normal settings and document the visit",
] as const;

const faqs = [
  [
    "Are routine chemicals included?",
    "Yes. Routine balancing chemicals are included in recurring plans. Abnormal demand, recovery chemicals, water replacement, leaks or equipment failures, black algae, and storm or construction contamination are quoted separately with approval.",
  ],
  [
    "Do I need to be home?",
    "Usually not. We need safe, reliable access and any gate, pet, or alarm instructions before the scheduled service day.",
  ],
  [
    "Do you repair equipment?",
    "We visually monitor equipment and document concerns. Repair and electrical work are outside routine service and may require an appropriately licensed provider.",
  ],
  [
    "Do you serve all of Austin?",
    "Bull Creek accepts residential pool-care inquiries throughout Austin. Every address is reviewed for current route capacity, timing, access, and pool condition before service is offered, so citywide coverage does not guarantee immediate availability.",
  ],
  [
    "Does same-day response mean same-day service?",
    "No. Quote requests received during business hours receive a same-business-day response. Service timing depends on route availability and the pool’s current condition.",
  ],
] as const;

export default function ResidentialPoolCarePage() {
  return (
    <main>
      <PageHero
        title="The weekly work, already handled."
        description="Weekly pool cleaning and water care for Austin homes starts at $289 per month. Accepted plans receive a consistent scheduled weekday, routine balancing chemicals, a visual equipment check, and a documented visit update."
        note="Austin inquiries are reviewed citywide; service depends on the address, pool condition, timing, and current route capacity."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Residential pool care" },
        ]}
      />

      <PricingRail detailed />
      <CareProcess />

      <section className="band detail-band" aria-labelledby="weekly-scope-title">
        <div className="shell split-detail">
          <div className="section-intro">
            <h2 id="weekly-scope-title">What happens every week.</h2>
            <p>One repeatable service routine, adjusted to what the pool needs.</p>
          </div>
          <ol className="ruled-list">
            {weeklyVisit.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="one-time-section" aria-labelledby="one-time-title">
        <div className="shell">
          <div className="wide-heading">
            <h2 id="one-time-title">A clear first step when weekly care is not the first job.</h2>
            <p>
              Baselines, filter work, and recovery are separately scoped before
              recurring service begins.
            </p>
          </div>
          <div className="one-time-grid">
            {oneTimeServices.map((service) => (
              <article key={service.name}>
                <h3>{service.name}</h3>
                <strong>{service.price}</strong>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
          <p className="pricing-note">
            Prices are starting points before applicable sales tax. Final scope
            and approval are provided before work begins.
          </p>
        </div>
      </section>

      <section className="scope-section" aria-labelledby="scope-title">
        <div className="shell scope-layout">
          <h2 id="scope-title">Clear scope before extra work.</h2>
          <div>
            <p>
              Equipment repair and electrical work are not included in routine
              pool care. Visible issues are documented so they can be handled by
              an appropriately licensed provider when required.
            </p>
            <p>
              If a pool is green, non-circulating, or needs substantial corrective
              work, Bull Creek scopes the recovery before recurring service begins.
            </p>
            <Link className="text-link" href="/contact?service=baseline">
              Schedule a Pool Health Baseline
            </Link>
            <p>
              <Link className="text-link" href="/service-areas/austin">
                Review Austin service-area qualification
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="band faq-section" aria-labelledby="faq-title">
        <div className="shell faq-layout">
          <div className="section-intro">
            <h2 id="faq-title">Questions before the baseline.</h2>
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

      <FinalCta title="Request an Austin weekly pool-care quote." />
    </main>
  );
}
