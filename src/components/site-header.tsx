"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/content/site";
import { TrackedLink } from "./tracked-link";

const configuredNavigation: readonly { href: string; label: string }[] =
  siteConfig.navigation;
const primaryNavigation = configuredNavigation.some(
  (item) => item.href === "/service-areas/austin",
)
  ? configuredNavigation
  : [
      ...configuredNavigation,
      { href: "/service-areas/austin", label: "Austin Coverage" },
    ];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand-mark" href="/" aria-label="Bull Creek Pool Co. home">
          Bull Creek Pool Co.
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          id="primary-navigation"
          className={open ? "primary-nav is-open" : "primary-nav"}
          aria-label="Primary navigation"
        >
          {primaryNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <TrackedLink
            className="button button-primary nav-cta"
            href="/contact"
            eventName="quote_cta_clicked"
            onClick={() => setOpen(false)}
          >
            Get Your Pool Care Quote
          </TrackedLink>
        </nav>
      </div>
    </header>
  );
}
