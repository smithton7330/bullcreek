import Link from "next/link";
import { siteConfig } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/thank-you");

export default function ThankYouPage() {
  return (
    <main className="thank-you-page">
      <div className="shell thank-you-inner">
        <h1>Your request is in.</h1>
        <p>
          {siteConfig.responseWindow} Submitting a request does not create a
          service agreement or guarantee route availability.
        </p>
        <Link className="button button-secondary" href="/">
          Return home
        </Link>
      </div>
    </main>
  );
}
