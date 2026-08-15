import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  Search,
} from "lucide-react";
import { residentialPlans } from "@/content/site";
import { TrackedLink } from "./tracked-link";

export function WaterGauge() {
  const ticks = ["3.0", "2.5", "2.0", "1.5", "1.0", "0.5", "0.0"];
  return (
    <div className="water-gauge" aria-label="Illustrated creek gauge at a steady level">
      <span className="gauge-title">Creek gauge</span>
      <span className="gauge-unit">ft</span>
      <div className="gauge-scale">
        {ticks.map((tick) => (
          <span key={tick} className={tick === "2.0" ? "is-steady" : undefined}>
            {tick}
          </span>
        ))}
      </div>
      <span className="steady-marker">Steady</span>
    </div>
  );
}

export function ServiceRecord() {
  const entries = [
    ["Weekly", "Water balanced"],
    ["Weekly", "Surfaces cleaned"],
    ["Weekly", "Equipment checked"],
    ["Weekly", "Visit documented"],
  ];

  return (
    <div className="service-record">
      <span className="record-label">Sample service record</span>
      <table>
        <thead>
          <tr>
            <th scope="col">Visit</th>
            <th scope="col">Note</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(([visit, note]) => (
            <tr key={note}>
              <td>{visit}</td>
              <td>{note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <span className="record-note">Illustrative format · final report system may vary</span>
    </div>
  );
}

export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="shell hero-grid">
        <h1>
          Good water.
          <br />
          Every week.
        </h1>
        <WaterGauge />

        <div className="hero-landscape" aria-hidden="true">
          <Image
            src="/images/hero-creek-pool.png"
            alt=""
            fill
            priority
            sizes="100vw"
          />
        </div>

        <div className="hero-copy">
          <p>
            Owner-led pool care for Austin homes and select hospitality
            properties. Service is qualified by address and route capacity, with
            consistent service days and every scheduled visit documented.
          </p>
          <div className="button-row">
            <TrackedLink
              className="button button-primary"
              href="/contact"
              eventName="quote_cta_clicked"
            >
              Get Your Pool Care Quote
            </TrackedLink>
            <TrackedLink
              className="button button-secondary"
              href="/contact?service=baseline"
              eventName="baseline_cta_clicked"
            >
              Schedule a Pool Health Baseline
            </TrackedLink>
          </div>
        </div>
        <ServiceRecord />
      </div>
    </section>
  );
}

const careSteps = [
  {
    name: "Clean",
    description: "Skim, brush, and vacuum surfaces as the pool needs.",
  },
  {
    name: "Balance",
    description: "Test, record, and balance water chemistry.",
  },
  {
    name: "Inspect",
    description: "Check visible equipment condition and water flow.",
  },
  {
    name: "Document",
    description: "Send the readings, work performed, and any concerns.",
  },
] as const;

export function CareProcess() {
  return (
    <section className="band process-band" aria-labelledby="care-process-title">
      <div className="shell process-layout">
        <div className="section-intro">
          <h2 id="care-process-title">Care you can see.</h2>
          <p>A simple, consistent process. Documented every scheduled visit.</p>
        </div>
        <div className="process-rail">
          <Image
            className="process-art"
            src="/images/care-process-strip.png"
            alt="Illustrated pool net, water-care bottles, pool equipment, and service clipboard"
            width={1200}
            height={260}
            sizes="(max-width: 760px) 92vw, 68vw"
          />
          <div className="process-rule" aria-hidden="true" />
          <div className="process-items">
            {careSteps.map((step) => (
              <div key={step.name}>
                <span className="station-dot" aria-hidden="true" />
                <h3>{step.name}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PricingRail({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="band pricing-band" aria-labelledby="pricing-title">
      <div className="shell pricing-layout">
        <div className="section-intro">
          <h2 id="pricing-title">Care that fits your home.</h2>
          <p>Clear starting prices. Final scope follows the Pool Health Baseline.</p>
        </div>
        <div className="pricing-content">
          <div className="calibrated-rule" aria-hidden="true">
            <span>0.0</span>
            <span>1.0</span>
            <span className="steady-tick">2.0 steady</span>
            <span>3.0 ft</span>
          </div>
          <div className="plan-grid">
            {residentialPlans.map((plan) => (
              <article key={plan.name} className="plan-item">
                <h3>{plan.name}</h3>
                <p className="price">
                  <span>{plan.price}</span>
                  <small>{plan.qualifier}</small>
                </p>
                <p>{plan.description}</p>
                {detailed ? (
                  <Link className="text-link" href="/contact">
                    Check route availability
                  </Link>
                ) : null}
              </article>
            ))}
          </div>
          <p className="pricing-note">
            Starting prices assume one residential pool, weekly service, and
            normal operating condition. Subject to baseline findings, route
            availability, and applicable sales tax. Routine balancing chemicals
            are included; abnormal demand and recovery work require approval.
          </p>
        </div>
      </div>
    </section>
  );
}

export function RouteMap() {
  return (
    <svg
      className="route-map"
      viewBox="0 0 900 360"
      role="img"
      aria-labelledby="route-map-title route-map-desc"
    >
      <title id="route-map-title">Illustrative Austin route qualification</title>
      <desc id="route-map-desc">
        A route moves from inquiry through address review, pool review, and a
        confirmed weekly schedule.
      </desc>
      <path className="map-water" d="M86 0C180 74 114 130 224 190s32 126 140 170" />
      <path
        className="map-contour"
        d="M0 74c155-68 248 56 375-10s222-34 310 21 141 41 215 4M0 288c124-53 213 39 350-3s265-15 367 35 126 18 183-1"
      />
      <path
        className="map-route"
        d="M126 266c90-114 177-76 260-121 89-49 170 22 252-25 58-33 86-5 139-33"
      />
      {[
        [126, 266, "Inquiry"],
        [344, 164, "Address check"],
        [561, 139, "Pool review"],
        [777, 87, "Weekly route"],
      ].map(([x, y, label]) => (
        <g key={label}>
          <circle className="route-stop" cx={x} cy={y} r="10" />
          <text x={Number(x) + 16} y={Number(y) - 16}>
            {label}
          </text>
        </g>
      ))}
      <path className="route-arrow" d="m777 87 38-13-18 36" />
    </svg>
  );
}

export function RouteStory() {
  return (
    <section className="route-section" aria-labelledby="route-title">
      <div className="shell route-layout">
        <div className="route-copy">
          <h2 id="route-title">Route discipline. Better follow-through.</h2>
          <p>
            Bull Creek accepts residential and hospitality inquiries across
            Austin, then confirms each address against current route capacity.
            When a route reaches capacity, new service waits until the address can
            be scheduled without weakening follow-through.
          </p>
          <p>
            Send the service address or ZIP code. We’ll tell you plainly whether
            the property fits an open route.
          </p>
          <Link className="text-link" href="/service-areas/austin">
            See how Austin service-area qualification works
          </Link>
        </div>
        <RouteMap />
      </div>
    </section>
  );
}

const startSteps = [
  {
    title: "Request a quote",
    copy: "Tell us about the property and what kind of care you need.",
    icon: ClipboardList,
  },
  {
    title: "Confirm the route",
    copy: "We review the neighborhood, timing, and current route capacity.",
    icon: CalendarDays,
  },
  {
    title: "Review the pool",
    copy: "The $99 baseline establishes current condition and final scope.",
    icon: Search,
  },
  {
    title: "Document the care",
    copy: "Accepted plans receive the scheduled work and a clear visit update.",
    icon: ClipboardCheck,
  },
] as const;

export function StartSequence() {
  return (
    <section className="band steps-band" aria-labelledby="start-title">
      <div className="shell steps-layout">
        <div className="section-intro">
          <h2 id="start-title">Get started in four steps.</h2>
        </div>
        <ol className="step-list">
          {startSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title}>
                <span className="step-number">{index + 1}</span>
                <Icon aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function FinalCta({
  title = "Ready for good water every week?",
  hospitality = false,
}: {
  title?: string;
  hospitality?: boolean;
}) {
  return (
    <section className="final-cta">
      <div className="contour-field" aria-hidden="true" />
      <div className="shell final-cta-inner">
        <h2>{title}</h2>
        <div className="button-row">
          <TrackedLink
            className="button button-primary"
            href={hospitality ? "/contact?type=hospitality" : "/contact"}
            eventName={hospitality ? "hospitality_cta_clicked" : "quote_cta_clicked"}
          >
            {hospitality ? "Request a Site Evaluation" : "Get Your Pool Care Quote"}
          </TrackedLink>
          {!hospitality ? (
            <TrackedLink
              className="button button-light"
              href="/contact?service=baseline"
              eventName="baseline_cta_clicked"
            >
              Schedule a Pool Health Baseline
            </TrackedLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function PageHero({
  title,
  description,
  note,
  breadcrumbs,
}: {
  title: string;
  description: string;
  note?: string;
  breadcrumbs?: readonly { label: string; href?: string }[];
}) {
  return (
    <section className="inner-hero">
      <div className="shell">
        {breadcrumbs ? (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              {breadcrumbs.map((item) => (
                <li key={`${item.href ?? "current"}-${item.label}`}>
                  {item.href ? (
                    <Link href={item.href}>{item.label}</Link>
                  ) : (
                    <span aria-current="page">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div className="inner-hero-grid">
          <h1>{title}</h1>
          <div>
            <p>{description}</p>
            {note ? <p className="field-note">{note}</p> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
