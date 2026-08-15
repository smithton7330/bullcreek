"use server";

import { Resend } from "resend";
import { siteConfig } from "@/content/site";
import { buildConfirmationEmail, buildLeadEmail } from "@/lib/email";
import { formDataToLead, leadSchema } from "@/lib/lead-schema";

export type LeadFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Record<string, string[]>;
};

export async function submitLead(
  _previousState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const result = leadSchema.safeParse(formDataToLead(formData));

  if (!result.success) {
    return {
      status: "error",
      message: "Check the highlighted fields and try again.",
      fieldErrors: result.error.flatten().fieldErrors,
    };
  }

  const lead = result.data;
  if (siteConfig.isLive && Date.now() - lead.startedAt < 1500) {
    return {
      status: "error",
      message: "Please take a moment to review the form, then submit again.",
    };
  }

  if (!siteConfig.isLive) {
    return {
      status: "success",
      message:
        "Preview request validated. Email delivery will activate when the launch settings and real contact details are added.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const inbox = process.env.LEAD_INBOX;

  if (!apiKey || !from || !inbox) {
    return {
      status: "error",
      message:
        "Email delivery is not configured. Please call or text us while we restore the form.",
    };
  }

  const leadId = crypto.randomUUID();
  const internal = buildLeadEmail(lead, leadId);
  const confirmation = buildConfirmationEmail(lead);
  const resend = new Resend(apiKey);

  try {
    const response = await resend.batch.send(
      [
        {
          from,
          to: inbox,
          replyTo: lead.email,
          subject: internal.subject,
          html: internal.html,
          text: internal.text,
        },
        {
          from,
          to: lead.email,
          subject: confirmation.subject,
          html: confirmation.html,
          text: confirmation.text,
        },
      ],
      { idempotencyKey: `lead-${leadId}` },
    );

    if (response.error) throw response.error;
    console.info("lead-delivery", { leadId, kind: lead.kind, status: "sent" });
  } catch {
    console.error("lead-delivery", { leadId, kind: lead.kind, status: "failed" });
    return {
      status: "error",
      message:
        "We couldn’t deliver the request. Please try again or use the call/text option.",
    };
  }

  return {
    status: "success",
    message: `Your request is in. ${siteConfig.responseWindow}`,
  };
}
