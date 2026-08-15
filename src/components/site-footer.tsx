import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { TrackedLink } from "./tracked-link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Link className="brand-mark" href="/">
            Bull Creek Pool Co.
          </Link>
          <p>
            Owner-led pool care for Austin homes and select hospitality
            properties, qualified by address and route capacity.
          </p>
        </div>

        <div>
          <h2>Services</h2>
          <Link href="/residential-pool-care">Residential Care</Link>
          <Link href="/hospitality">Hospitality</Link>
          <Link href="/service-areas/austin">Austin Service Area</Link>
          <Link href="/contact">Get a Quote</Link>
        </div>

        <div>
          <h2>Company</h2>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>

        <div className="footer-contact">
          <h2>Contact</h2>
          {siteConfig.contact.phoneHref ? (
            <>
              <TrackedLink href={siteConfig.contact.phoneHref} eventName="call_clicked">
                Call {siteConfig.contact.phoneDisplay}
              </TrackedLink>
              <TrackedLink href={siteConfig.contact.textHref} eventName="text_clicked">
                Text us
              </TrackedLink>
            </>
          ) : (
            <span>{siteConfig.contact.phoneDisplay}</span>
          )}
          {siteConfig.contact.emailHref ? (
            <TrackedLink href={siteConfig.contact.emailHref} eventName="email_clicked">
              {siteConfig.contact.emailDisplay}
            </TrackedLink>
          ) : (
            <span>{siteConfig.contact.emailDisplay}</span>
          )}
          <span>{siteConfig.contact.businessHours}</span>
        </div>

        <div className="footer-art" aria-hidden="true">
          <Image
            src="/images/footer-creek-vignette.png"
            alt=""
            width={560}
            height={300}
            sizes="(max-width: 760px) 80vw, 320px"
          />
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Bull Creek Pool Co.</span>
        <span>Austin, Texas · Routes qualified by address</span>
      </div>
    </footer>
  );
}
