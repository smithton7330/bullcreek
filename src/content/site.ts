export const contactPlaceholders = {
  ownerName: "[Owner Name]",
  phoneDisplay: "[Phone Number]",
  phoneHref: "",
  textHref: "",
  emailDisplay: "[Email Address]",
  emailHref: "",
  businessHours: "[Business Hours]",
} as const;

export const serviceAreas = ["Austin"] as const;

export const canonicalHost = "bullcreekpool.com";
export const canonicalOrigin = `https://${canonicalHost}` as const;

export const contentGovernance = {
  owner: "[Content Owner]",
  identityLastVerifiedAt: "",
} as const;

export const crawlerPolicy = {
  updatedAt: "2026-08-15",
  nextReviewAt: "2026-11-15",
  owner: contentGovernance.owner,
  rules: [
    {
      userAgent: "Googlebot",
      purpose: "Google Search discovery and indexing",
      decision: "allow",
    },
    {
      userAgent: "Bingbot",
      purpose: "Bing Search discovery and indexing",
      decision: "allow",
    },
    {
      userAgent: "OAI-SearchBot",
      purpose: "ChatGPT search-source discovery",
      decision: "allow",
    },
    {
      userAgent: "GPTBot",
      purpose: "OpenAI model training",
      decision: "allow",
    },
  ],
  verification: "Review server or CDN bot logs against the published robots policy.",
} as const;

export const launchApprovals = {
  privacyNoticeApproved: false,
  websiteTermsApproved: false,
} as const;

export const siteConfig = {
  name: "Bull Creek Pool Co.",
  shortName: "Bull Creek",
  description:
    "Owner-led weekly pool care for Austin homes and select hospitality properties.",
  domain: canonicalHost,
  url: canonicalOrigin,
  configuredSiteUrl: process.env.SITE_URL ?? "",
  isLive: process.env.SITE_LIVE === "true",
  logo: {
    src: "",
    alt: "Bull Creek Pool Co. logo",
  },
  socialProfileUrls: [] as readonly string[],
  defaultSocialImage: {
    src: "/images/hero-creek-pool.png",
    width: 1536,
    height: 1024,
    alt: "Bull Creek Pool Co. owner-led pool care in Austin, Texas",
  },
  contentOwner: contentGovernance.owner,
  identityLastVerifiedAt: contentGovernance.identityLastVerifiedAt,
  serviceArea: {
    city: "Austin",
    region: "Texas",
    regionCode: "TX",
    countryCode: "US",
  },
  founderPortraitSrc: "",
  responseWindow:
    "Requests received during business hours are answered the same business day; after-hours requests are answered the next business day.",
  contact: contactPlaceholders,
  navigation: [
    { href: "/residential-pool-care", label: "Residential Care" },
    { href: "/hospitality", label: "Hospitality" },
    { href: "/service-areas/austin", label: "Austin Service Area" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export type SeoIndexStatus = "index" | "noindex" | "planned";

export type SeoPagePath =
  | "/"
  | "/residential-pool-care"
  | "/hospitality"
  | "/service-areas/austin"
  | "/about"
  | "/contact"
  | "/privacy"
  | "/terms"
  | "/thank-you";

export type SeoPage = {
  canonicalPath: SeoPagePath;
  title: string;
  description: string;
  primaryEntity: string;
  primaryIntent: string;
  indexStatus: SeoIndexStatus;
  lastSubstantiveModification: string;
  relatedPages: readonly SeoPagePath[];
  owner: string;
  nextReviewDate: string;
  breadcrumbs?: readonly {
    label: string;
    path?: SeoPagePath;
  }[];
  structuredDataType?: "Service";
};

const sharedPageGovernance = {
  owner: contentGovernance.owner,
  nextReviewDate: "2026-09-15",
} as const;

const launchPageGovernance = {
  ...sharedPageGovernance,
  lastSubstantiveModification: "2026-08-15",
} as const;

const utilityPageGovernance = {
  ...sharedPageGovernance,
  lastSubstantiveModification: "2026-08-14",
} as const;

export const seoPageRegistry = {
  "/": {
    canonicalPath: "/",
    title: "Austin Pool Service | Bull Creek Pool Co.",
    description:
      "Owner-led weekly pool cleaning and hospitality pool service across Austin, with clear pricing, documented visits, and route qualification.",
    primaryEntity: "Bull Creek Pool Co.",
    primaryIntent: "Austin pool service company",
    indexStatus: "index",
    relatedPages: [
      "/residential-pool-care",
      "/hospitality",
      "/service-areas/austin",
      "/about",
      "/contact",
    ],
    ...launchPageGovernance,
  },
  "/residential-pool-care": {
    canonicalPath: "/residential-pool-care",
    title: "Residential Pool Cleaning in Austin | Bull Creek Pool Co.",
    description:
      "Weekly Austin pool cleaning with water balancing, routine chemicals, equipment checks, documented visits, and clear starting prices.",
    primaryEntity: "Bull Creek residential pool care",
    primaryIntent: "weekly residential pool cleaning in Austin",
    indexStatus: "index",
    relatedPages: ["/", "/service-areas/austin", "/contact"],
    breadcrumbs: [
      { label: "Home", path: "/" },
      { label: "Residential pool care" },
    ],
    structuredDataType: "Service",
    ...launchPageGovernance,
  },
  "/hospitality": {
    canonicalPath: "/hospitality",
    title: "Hospitality Pool Service in Austin | Bull Creek Pool Co.",
    description:
      "Request an Austin pool-service evaluation for a professionally managed short-term rental or boutique hospitality property.",
    primaryEntity: "Bull Creek hospitality pool care",
    primaryIntent: "Austin hospitality pool service evaluation",
    indexStatus: "index",
    relatedPages: ["/", "/service-areas/austin", "/about", "/contact"],
    breadcrumbs: [
      { label: "Home", path: "/" },
      { label: "Hospitality pool care" },
    ],
    structuredDataType: "Service",
    ...launchPageGovernance,
  },
  "/service-areas/austin": {
    canonicalPath: "/service-areas/austin",
    title: "Austin Pool Service Area | Bull Creek Pool Co.",
    description:
      "Austin pool service for residential and hospitality properties, with citywide route qualification, current availability, scope, and pricing guidance.",
    primaryEntity: "Bull Creek Pool Co. Austin service area",
    primaryIntent: "pool service availability across Austin",
    indexStatus: "index",
    relatedPages: ["/", "/residential-pool-care", "/hospitality", "/contact"],
    breadcrumbs: [
      { label: "Home", path: "/" },
      { label: "Austin service area" },
    ],
    structuredDataType: "Service",
    ...launchPageGovernance,
  },
  "/about": {
    canonicalPath: "/about",
    title: "About Bull Creek Pool Co. | Austin Pool Care",
    description:
      "Learn how Bull Creek Pool Co. approaches owner-led Austin pool service with clear scope, documented visits, and accountable follow-through.",
    primaryEntity: "Bull Creek Pool Co.",
    primaryIntent: "pool company identity and service approach",
    indexStatus: "index",
    relatedPages: ["/", "/service-areas/austin", "/contact"],
    ...launchPageGovernance,
  },
  "/contact": {
    canonicalPath: "/contact",
    title: "Request an Austin Pool Service Quote | Bull Creek Pool Co.",
    description:
      "Request an Austin residential pool-care quote or hospitality site evaluation from Bull Creek Pool Co.",
    primaryEntity: "Bull Creek Pool Co. quote request",
    primaryIntent: "request Austin pool service",
    indexStatus: "index",
    relatedPages: [
      "/residential-pool-care",
      "/hospitality",
      "/service-areas/austin",
    ],
    ...launchPageGovernance,
  },
  "/privacy": {
    canonicalPath: "/privacy",
    title: "Privacy Notice | Bull Creek Pool Co.",
    description: "How Bull Creek Pool Co. handles pool-service inquiry data.",
    primaryEntity: "Bull Creek Pool Co. privacy notice",
    primaryIntent: "privacy information",
    indexStatus: "noindex",
    relatedPages: ["/contact"],
    ...utilityPageGovernance,
  },
  "/terms": {
    canonicalPath: "/terms",
    title: "Website Terms | Bull Creek Pool Co.",
    description: "Terms governing use of the Bull Creek Pool Co. website.",
    primaryEntity: "Bull Creek Pool Co. website terms",
    primaryIntent: "website terms",
    indexStatus: "noindex",
    relatedPages: ["/contact"],
    ...utilityPageGovernance,
  },
  "/thank-you": {
    canonicalPath: "/thank-you",
    title: "Request Received | Bull Creek Pool Co.",
    description: "Confirmation that Bull Creek Pool Co. received an inquiry.",
    primaryEntity: "Bull Creek Pool Co. inquiry confirmation",
    primaryIntent: "lead confirmation",
    indexStatus: "noindex",
    relatedPages: ["/", "/contact"],
    ...utilityPageGovernance,
  },
} as const satisfies Record<SeoPagePath, SeoPage>;

export const seoPages = Object.values(seoPageRegistry) as readonly SeoPage[];

export const residentialPlans = [
  {
    name: "Weekly Care",
    price: "$289",
    qualifier: "from / month",
    description:
      "Weekly cleaning, water testing and balancing, routine chemicals, visual equipment checks, and a documented visit update.",
  },
  {
    name: "Pool + Spa",
    price: "$349",
    qualifier: "from / month",
    description:
      "The same weekly standard for a connected pool and spa, with both bodies of water included in the service routine.",
  },
  {
    name: "Estate Care",
    price: "$389",
    qualifier: "from / month",
    description:
      "For larger pools, wooded properties, heavier debris, or sites that require more time and attention each week.",
  },
] as const;

export const oneTimeServices = [
  {
    name: "Pool Health Baseline",
    price: "$99",
    description:
      "A current-condition review used to establish scope. Credited to your first month when recurring service begins; eligibility is confirmed with your quote.",
  },
  {
    name: "Filter Deep Clean",
    price: "from $189",
    description:
      "Scoped by filter type, size, condition, and access before work begins.",
  },
  {
    name: "Green-Pool Recovery",
    price: "from $350",
    description:
      "Separately scoped by pool size, circulation, contamination, and chemical demand.",
  },
] as const;

export type LaunchReadinessOptions = {
  isLive?: boolean;
  siteUrl?: string;
  resendApiKey?: string;
  emailFrom?: string;
  leadInbox?: string;
};

function isUnresolved(value: string) {
  return !value || value.startsWith("[");
}

export function getLaunchReadinessIssues(
  options: LaunchReadinessOptions = {},
) {
  const issues: string[] = [];
  const contactLabels: Record<keyof typeof contactPlaceholders, string> = {
    ownerName: "owner name",
    phoneDisplay: "display phone number",
    phoneHref: "click-to-call link",
    textHref: "click-to-text link",
    emailDisplay: "display email address",
    emailHref: "click-to-email link",
    businessHours: "business hours",
  };

  for (const [key, value] of Object.entries(siteConfig.contact) as [
    keyof typeof contactPlaceholders,
    string,
  ][]) {
    if (isUnresolved(value)) {
      issues.push(`Replace the ${contactLabels[key]} placeholder in src/content/site.ts.`);
    }
  }

  const phoneHref: string = siteConfig.contact.phoneHref;
  const textHref: string = siteConfig.contact.textHref;
  const emailHref: string = siteConfig.contact.emailHref;

  if (phoneHref && !phoneHref.startsWith("tel:")) {
    issues.push("Use a tel: URL for siteConfig.contact.phoneHref.");
  }

  if (textHref && !textHref.startsWith("sms:")) {
    issues.push("Use an sms: URL for siteConfig.contact.textHref.");
  }

  if (emailHref && !emailHref.startsWith("mailto:")) {
    issues.push("Use a mailto: URL for siteConfig.contact.emailHref.");
  }

  if (isUnresolved(siteConfig.logo.src)) {
    issues.push("Add the approved production logo path to siteConfig.logo.src.");
  }

  if (isUnresolved(siteConfig.contentOwner)) {
    issues.push("Assign a real content owner in contentGovernance.owner.");
  }

  if (isUnresolved(siteConfig.identityLastVerifiedAt)) {
    issues.push("Record the identity verification date in contentGovernance.");
  } else if (
    !/^\d{4}-\d{2}-\d{2}$/.test(siteConfig.identityLastVerifiedAt) ||
    Number.isNaN(Date.parse(`${siteConfig.identityLastVerifiedAt}T00:00:00Z`))
  ) {
    issues.push("Use a valid YYYY-MM-DD identity verification date.");
  }

  const configuredUrl = options.siteUrl ?? siteConfig.configuredSiteUrl;
  try {
    const publicUrl = new URL(configuredUrl);
    if (
      publicUrl.origin !== siteConfig.url ||
      publicUrl.pathname !== "/" ||
      publicUrl.search ||
      publicUrl.hash
    ) {
      issues.push(
        `Set SITE_URL=${siteConfig.url} with no path, query, or fragment.`,
      );
    }
  } catch {
    issues.push(`Set SITE_URL to the canonical production origin ${siteConfig.url}.`);
  }

  if (!siteConfig.founderPortraitSrc) {
    issues.push("Add the approved founder portrait to siteConfig.founderPortraitSrc.");
  }

  if (!launchApprovals.privacyNoticeApproved) {
    issues.push("Approve the production privacy notice.");
  }

  if (!launchApprovals.websiteTermsApproved) {
    issues.push("Approve the production website terms.");
  }

  const emailSettings = [
    ["RESEND_API_KEY", options.resendApiKey ?? process.env.RESEND_API_KEY],
    ["EMAIL_FROM", options.emailFrom ?? process.env.EMAIL_FROM],
    ["LEAD_INBOX", options.leadInbox ?? process.env.LEAD_INBOX],
  ] as const;

  for (const [name, value] of emailSettings) {
    if (!value) issues.push(`Configure ${name} for production lead delivery.`);
  }

  for (const profileUrl of siteConfig.socialProfileUrls) {
    try {
      const parsed = new URL(profileUrl);
      if (parsed.protocol !== "https:") {
        issues.push(`Use an HTTPS URL for the profile ${profileUrl}.`);
      }
    } catch {
      issues.push(`Replace the invalid social/profile URL ${profileUrl}.`);
    }
  }

  return issues;
}

export function assertLaunchReady(options: LaunchReadinessOptions = {}) {
  const isLive = options.isLive ?? siteConfig.isLive;
  if (!isLive) return;

  const issues = getLaunchReadinessIssues(options);
  if (issues.length > 0) {
    throw new Error(
      `SITE_LIVE=true is blocked by ${issues.length} launch issue${
        issues.length === 1 ? "" : "s"
      }:\n- ${issues.join("\n- ")}`,
    );
  }
}
