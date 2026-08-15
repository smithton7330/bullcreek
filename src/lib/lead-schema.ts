import { z } from "zod";

const trimmed = (minimum: number, maximum: number, label: string) =>
  z
    .string()
    .trim()
    .min(minimum, `${label} is required.`)
    .max(maximum, `${label} is too long.`);

const commonFields = {
  name: trimmed(2, 80, "Name"),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(30, "Phone number is too long."),
  location: trimmed(2, 100, "Neighborhood or ZIP code"),
  contactPreference: z.enum(["call", "text", "email"]),
  message: z.string().trim().max(1200, "Message is too long.").default(""),
  consent: z.literal("on", {
    error: "Confirm that we may contact you about this request.",
  }),
  website: z.string().max(0, "Unable to submit this form."),
  startedAt: z.coerce.number().int().positive(),
};

export const residentialLeadSchema = z.object({
  kind: z.literal("residential"),
  ...commonFields,
  waterBody: z.enum(["pool", "pool-spa", "not-sure"]),
  condition: z.enum(["clear", "needs-attention", "green", "not-sure"]),
  serviceNeed: z.enum([
    "weekly",
    "baseline",
    "filter",
    "recovery",
    "not-sure",
  ]),
  timing: trimmed(2, 80, "Preferred start timing"),
});

export const hospitalityLeadSchema = z.object({
  kind: z.literal("hospitality"),
  ...commonFields,
  organization: trimmed(2, 120, "Organization"),
  role: trimmed(2, 80, "Role"),
  propertyType: z.enum(["managed-str", "hotel", "other"]),
  poolCount: z.coerce.number().int().min(1).max(20),
  desiredStart: trimmed(2, 80, "Desired start timing"),
  requirements: z.string().trim().max(1200, "Requirements are too long.").default(""),
});

export const leadSchema = z.discriminatedUnion("kind", [
  residentialLeadSchema,
  hospitalityLeadSchema,
]);

export type LeadSubmission = z.infer<typeof leadSchema>;

function value(formData: FormData, key: string) {
  const entry = formData.get(key);
  return typeof entry === "string" ? entry : "";
}

export function formDataToLead(formData: FormData) {
  const kind = value(formData, "kind");
  const shared = {
    kind,
    name: value(formData, "name"),
    email: value(formData, "email"),
    phone: value(formData, "phone"),
    location: value(formData, "location"),
    contactPreference: value(formData, "contactPreference"),
    message: value(formData, "message"),
    consent: value(formData, "consent"),
    website: value(formData, "website"),
    startedAt: value(formData, "startedAt"),
  };

  if (kind === "hospitality") {
    return {
      ...shared,
      organization: value(formData, "organization"),
      role: value(formData, "role"),
      propertyType: value(formData, "propertyType"),
      poolCount: value(formData, "poolCount"),
      desiredStart: value(formData, "desiredStart"),
      requirements: value(formData, "requirements"),
    };
  }

  return {
    ...shared,
    kind: "residential",
    waterBody: value(formData, "waterBody"),
    condition: value(formData, "condition"),
    serviceNeed: value(formData, "serviceNeed"),
    timing: value(formData, "timing"),
  };
}
