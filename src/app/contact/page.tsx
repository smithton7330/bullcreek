import Link from "next/link";
import { LeadForm } from "@/components/lead-form";
import { PageHero } from "@/components/marketing-sections";
import { TrackedLink } from "@/components/tracked-link";
import { siteConfig } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/contact");

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; service?: string }>;
}) {
  const params = await searchParams;
  const defaultKind = params.type === "hospitality" ? "hospitality" : "residential";
  const requestedService = params.service;
  const defaultService =
    requestedService === "baseline" ||
    requestedService === "filter" ||
    requestedService === "recovery"
      ? requestedService
      : "weekly";

  return (
    <main>
      <PageHero
        title="Let’s see if your pool fits the route."
        description="Tell us about your Austin home or hospitality property and what you need. We’ll review the service address, pool type, current condition, timing, and route availability before recommending the next step."
        note={siteConfig.responseWindow}
      />

      <section className="contact-section" aria-labelledby="contact-form-title">
        <div className="shell contact-layout">
          <aside className="contact-rail">
            <h2 id="contact-form-title">Start with the essentials.</h2>
            <p>
              We ask for the service area or ZIP first—not access codes or payment
              information. If the route is a fit, the next conversation confirms
              the site and scope.
            </p>
            <p>
              Not sure how location fit is decided?{" "}
              <Link className="text-link" href="/service-areas/austin">
                Review Austin service-area qualification
              </Link>
              .
            </p>
            <dl>
              <div>
                <dt>Call or text</dt>
                <dd>
                  {siteConfig.contact.phoneHref ? (
                    <span className="contact-actions">
                      <TrackedLink
                        href={siteConfig.contact.phoneHref}
                        eventName="call_clicked"
                      >
                        Call {siteConfig.contact.phoneDisplay}
                      </TrackedLink>
                      <TrackedLink
                        href={siteConfig.contact.textHref}
                        eventName="text_clicked"
                      >
                        Text us
                      </TrackedLink>
                    </span>
                  ) : (
                    siteConfig.contact.phoneDisplay
                  )}
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  {siteConfig.contact.emailHref ? (
                    <TrackedLink
                      href={siteConfig.contact.emailHref}
                      eventName="email_clicked"
                    >
                      {siteConfig.contact.emailDisplay}
                    </TrackedLink>
                  ) : (
                    siteConfig.contact.emailDisplay
                  )}
                </dd>
              </div>
              <div>
                <dt>Business hours</dt>
                <dd>{siteConfig.contact.businessHours}</dd>
              </div>
            </dl>
            {!siteConfig.isLive ? (
              <p className="field-note">
                Contact values are intentional placeholders in this private
                prototype and must be replaced before public launch.
              </p>
            ) : null}
          </aside>
          <LeadForm defaultKind={defaultKind} defaultService={defaultService} />
        </div>
      </section>
    </main>
  );
}
