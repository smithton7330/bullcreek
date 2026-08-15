import { describe, expect, it } from "vitest";
import {
  formDataToLead,
  hospitalityLeadSchema,
  leadSchema,
  residentialLeadSchema,
} from "../src/lib/lead-schema";

function shared(kind: "residential" | "hospitality") {
  return {
    kind,
    name: "Jordan Lee",
    email: "jordan@example.com",
    phone: "512-555-0100",
    location: "78746",
    contactPreference: "text",
    message: "A short note",
    consent: "on",
    website: "",
    startedAt: Date.now(),
  };
}

describe("lead schemas", () => {
  it("accepts a valid residential request", () => {
    const result = residentialLeadSchema.safeParse({
      ...shared("residential"),
      waterBody: "pool-spa",
      condition: "clear",
      serviceNeed: "weekly",
      timing: "Within two weeks",
    });

    expect(result.success).toBe(true);
  });

  it("accepts a valid hospitality request", () => {
    const result = hospitalityLeadSchema.safeParse({
      ...shared("hospitality"),
      organization: "Example Hospitality",
      role: "General Manager",
      propertyType: "hotel",
      poolCount: 2,
      desiredStart: "Next month",
      requirements: "Weekday access window",
    });

    expect(result.success).toBe(true);
  });

  it("rejects honeypot content and malformed contact data", () => {
    const result = leadSchema.safeParse({
      ...shared("residential"),
      email: "not-an-email",
      website: "spam.example",
      waterBody: "pool",
      condition: "clear",
      serviceNeed: "weekly",
      timing: "Soon",
    });

    expect(result.success).toBe(false);
  });

  it("normalizes a residential FormData payload", () => {
    const form = new FormData();
    Object.entries({
      ...shared("residential"),
      waterBody: "pool",
      condition: "clear",
      serviceNeed: "baseline",
      timing: "This month",
    }).forEach(([key, value]) => form.set(key, String(value)));

    const result = leadSchema.safeParse(formDataToLead(form));
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.kind).toBe("residential");
  });
});
