import type { LeadSubmission } from "./lead-schema";
import { siteConfig } from "../content/site";

export function escapeHtml(value: string | number) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function rows(lead: LeadSubmission) {
  const shared = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Neighborhood / ZIP", lead.location],
    ["Preferred contact", lead.contactPreference],
  ];

  const specific =
    lead.kind === "residential"
      ? [
          ["Water body", lead.waterBody],
          ["Current condition", lead.condition],
          ["Service need", lead.serviceNeed],
          ["Timing", lead.timing],
        ]
      : [
          ["Organization", lead.organization],
          ["Role", lead.role],
          ["Property type", lead.propertyType],
          ["Pool count", lead.poolCount],
          ["Desired start", lead.desiredStart],
          ["Operating requirements", lead.requirements],
        ];

  return [...shared, ...specific, ["Additional details", lead.message]];
}

export function buildLeadEmail(lead: LeadSubmission, leadId: string) {
  const subject = `${lead.kind === "hospitality" ? "Hospitality site evaluation" : "Residential quote"} · ${lead.location}`;
  const tableRows = rows(lead)
    .map(
      ([label, content]) =>
        `<tr><th align="left" style="padding:8px 16px 8px 0;color:#17483d;vertical-align:top">${escapeHtml(label)}</th><td style="padding:8px 0;color:#1d211f">${escapeHtml(content ?? "")}</td></tr>`,
    )
    .join("");

  return {
    subject,
    html: `<div style="font-family:Tahoma,Verdana,sans-serif;max-width:680px;margin:auto"><h1 style="color:#17483d">New Bull Creek inquiry</h1><p>Lead ID: ${escapeHtml(leadId)}</p><table style="border-collapse:collapse;width:100%">${tableRows}</table></div>`,
    text: [`New Bull Creek inquiry`, `Lead ID: ${leadId}`, ...rows(lead).map(([label, content]) => `${label}: ${content ?? ""}`)].join("\n"),
  };
}

export function buildConfirmationEmail(lead: LeadSubmission) {
  const nextStep =
    lead.kind === "hospitality"
      ? "We’ll review the property type, location, and operating requirements before discussing availability or scope."
      : "We’ll review your neighborhood, pool condition, and requested service before recommending the next step.";

  return {
    subject: "We received your Bull Creek request",
    html: `<div style="font-family:Tahoma,Verdana,sans-serif;max-width:620px;margin:auto;color:#1d211f"><h1 style="color:#17483d">Your request is in.</h1><p>Thanks, ${escapeHtml(lead.name)}. ${nextStep}</p><p>${escapeHtml(siteConfig.responseWindow)}</p><p>Submitting a request does not create a service agreement or guarantee route availability.</p><p>— Bull Creek Pool Co.</p></div>`,
    text: `Your request is in.\n\nThanks, ${lead.name}. ${nextStep}\n\n${siteConfig.responseWindow} Submitting a request does not create a service agreement or guarantee route availability.\n\n— Bull Creek Pool Co.`,
  };
}
