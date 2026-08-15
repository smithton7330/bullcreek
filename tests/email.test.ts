import { describe, expect, it } from "vitest";
import { buildLeadEmail, escapeHtml } from "../src/lib/email";
import type { LeadSubmission } from "../src/lib/lead-schema";

describe("email helpers", () => {
  it("escapes user-provided HTML", () => {
    expect(escapeHtml(`<script>alert("x")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;",
    );
  });

  it("builds a safe internal lead email", () => {
    const lead: LeadSubmission = {
      kind: "residential",
      name: "<b>Jordan</b>",
      email: "jordan@example.com",
      phone: "512-555-0100",
      location: "78746",
      contactPreference: "text",
      message: "No gate code included",
      consent: "on",
      website: "",
      startedAt: Date.now(),
      waterBody: "pool",
      condition: "clear",
      serviceNeed: "weekly",
      timing: "This month",
    };

    const email = buildLeadEmail(lead, "lead-123");
    expect(email.html).toContain("&lt;b&gt;Jordan&lt;/b&gt;");
    expect(email.html).not.toContain("<b>Jordan</b>");
    expect(email.text).toContain("Lead ID: lead-123");
  });
});
