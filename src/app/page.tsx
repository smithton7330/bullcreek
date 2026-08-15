import Link from "next/link";
import {
  CareProcess,
  FinalCta,
  HomeHero,
  PricingRail,
  RouteStory,
  StartSequence,
} from "@/components/marketing-sections";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/");

export default function Home() {
  return (
    <main>
      <HomeHero />
      <CareProcess />
      <section className="hospitality-paths" aria-labelledby="care-paths-title">
        <div className="shell">
          <h2 id="care-paths-title">Two kinds of pool care. Two clear paths.</h2>
          <div className="hospitality-grid">
            <article>
              <h3>Residential pool care</h3>
              <p>
                Weekly cleaning, water testing and balancing, routine chemicals,
                basket service, a visual equipment check, and a documented visit
                update for Austin homes. Plans start at $289 per month, subject to
                the pool review and route availability.
              </p>
              <Link className="text-link" href="/residential-pool-care">
                Explore residential pool care
              </Link>
            </article>
            <article>
              <h3>Hospitality pool care</h3>
              <p>
                A qualification path for professionally managed short-term rentals
                and boutique hotels in Austin. Property requirements, reporting,
                service windows, operating responsibilities, and route capacity are
                reviewed before any written scope is offered.
              </p>
              <Link className="text-link" href="/hospitality">
                Explore hospitality pool care
              </Link>
            </article>
          </div>
          <p className="pricing-note">
            Bull Creek reviews inquiries citywide. Read how{" "}
            <Link href="/service-areas/austin">Austin route qualification</Link>{" "}
            works, learn about the{" "}
            <Link href="/about">owner-led approach</Link>, or{" "}
            <Link href="/contact">request a quote or site evaluation</Link>.
          </p>
        </div>
      </section>
      <PricingRail />
      <RouteStory />
      <StartSequence />
      <FinalCta />
    </main>
  );
}
