import Image from "next/image";
import Link from "next/link";
import { FinalCta, PageHero } from "@/components/marketing-sections";
import { siteConfig } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/about");

const principles = [
  [
    "Build workable routes",
    "Austin inquiries are reviewed by address so scheduled service remains practical as routes fill.",
  ],
  [
    "Document the work",
    "Accepted weekly plans receive a visit photo, readings, and service summary.",
  ],
  [
    "Stay inside the scope",
    "Visible concerns are flagged clearly; licensed trade work is not presented as routine pool care.",
  ],
  [
    "Grow without diluting service",
    "Routes remain limited so follow-through is not traded for volume.",
  ],
] as const;

export default function AboutPage() {
  return (
    <main>
      <PageHero
        title="Pool care that doesn’t make you wonder."
        description="Bull Creek Pool Co. is an owner-led Austin pool-care company being built around one simple belief: reliable service should be visible."
        note="Residential and hospitality inquiries are reviewed citywide, with service confirmed by address and route capacity."
      />

      <section className="owner-section" aria-labelledby="owner-note-title">
        <div className="shell owner-layout">
          {siteConfig.founderPortraitSrc ? (
            <div className="owner-portrait-frame">
              <Image
                className="owner-portrait"
                src={siteConfig.founderPortraitSrc}
                alt={`${siteConfig.contact.ownerName}, owner of Bull Creek Pool Co.`}
                width={900}
                height={1120}
                sizes="(max-width: 860px) 100vw, 42vw"
              />
            </div>
          ) : (
            <div
              className="portrait-placeholder"
              role="img"
              aria-label="Founder portrait placeholder"
            >
              <span>Founder portrait</span>
              <strong>{siteConfig.contact.ownerName}</strong>
              <small>Replace before public launch</small>
            </div>
          )}
          <div className="owner-note">
            <h2 id="owner-note-title">A note from the owner.</h2>
            <p>Hi, I’m {siteConfig.contact.ownerName}.</p>
            <p>
              I’m building Bull Creek to offer the kind of pool service I’d want
              at my own home: a consistent day, careful water care, a clear report,
              and an honest heads-up when something needs attention.
            </p>
            <p>
              We review Austin addresses individually and group scheduled service
              into workable routes. That protects the standard as the company
              grows.
            </p>
            <p>
              If you’re wondering whether your pool fits the route, send the
              neighborhood or ZIP code.
            </p>
            <p>{siteConfig.responseWindow}</p>
            <p className="owner-signature">— {siteConfig.contact.ownerName}</p>
          </div>
        </div>
      </section>

      <section className="band principles-section" aria-labelledby="principles-title">
        <div className="shell">
          <div className="wide-heading">
            <h2 id="principles-title">The Bull Creek approach.</h2>
          </div>
          <div className="principles-grid">
            {principles.map(([title, copy]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-area-section" aria-labelledby="service-area-title">
        <div className="shell service-area-layout">
          <div>
            <h2 id="service-area-title">Austin-wide coverage, address-by-address fit.</h2>
            <p>
              Bull Creek accepts quote and site-evaluation requests throughout
              Austin. Service at a specific address depends on route capacity,
              timing, access, pool condition, and the requested scope.
            </p>
            <Link className="button button-secondary" href="/service-areas/austin">
              Review Austin Coverage
            </Link>
          </div>
          <ul>
            <li>Austin homes</li>
            <li>Managed short-term rentals</li>
            <li>Boutique hotels</li>
          </ul>
        </div>
      </section>

      <FinalCta title="See whether your pool fits the route." />
    </main>
  );
}
