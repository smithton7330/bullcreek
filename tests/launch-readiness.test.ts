import { describe, expect, it } from "vitest";
import {
  assertLaunchReady,
  getLaunchReadinessIssues,
  siteConfig,
} from "../src/content/site";

const deterministicLiveOptions = {
  isLive: true,
  siteUrl: siteConfig.url,
  resendApiKey: "",
  emailFrom: "",
  leadInbox: "",
} as const;

describe("launch readiness gate", () => {
  it("does not block the intentionally private preview", () => {
    expect(() => assertLaunchReady({ isLive: false })).not.toThrow();
  });

  it("reports every current live-launch issue instead of stopping at the first", () => {
    const issues = getLaunchReadinessIssues(deterministicLiveOptions);

    expect(issues).toHaveLength(16);
    expect(issues).toEqual(
      expect.arrayContaining([
        "Replace the owner name placeholder in src/content/site.ts.",
        "Replace the display phone number placeholder in src/content/site.ts.",
        "Replace the click-to-call link placeholder in src/content/site.ts.",
        "Replace the click-to-text link placeholder in src/content/site.ts.",
        "Replace the display email address placeholder in src/content/site.ts.",
        "Replace the click-to-email link placeholder in src/content/site.ts.",
        "Replace the business hours placeholder in src/content/site.ts.",
        "Add the approved production logo path to siteConfig.logo.src.",
        "Assign a real content owner in contentGovernance.owner.",
        "Record the identity verification date in contentGovernance.",
        "Add the approved founder portrait to siteConfig.founderPortraitSrc.",
        "Approve the production privacy notice.",
        "Approve the production website terms.",
        "Configure RESEND_API_KEY for production lead delivery.",
        "Configure EMAIL_FROM for production lead delivery.",
        "Configure LEAD_INBOX for production lead delivery.",
      ]),
    );
  });

  it("throws one actionable error containing the complete issue list in live mode", () => {
    const issues = getLaunchReadinessIssues(deterministicLiveOptions);

    expect(() => assertLaunchReady(deterministicLiveOptions)).toThrowError(
      new RegExp(
        `SITE_LIVE=true is blocked by ${issues.length} launch issues:[\\s\\S]*Assign a real content owner[\\s\\S]*Record the identity verification date[\\s\\S]*Configure LEAD_INBOX`,
      ),
    );
  });
});
