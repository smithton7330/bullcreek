"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { track } from "@vercel/analytics";
import { submitLead, type LeadFormState } from "@/app/actions";

type LeadKind = "residential" | "hospitality";
type ResidentialService = "weekly" | "baseline" | "filter" | "recovery" | "not-sure";

const initialLeadFormState: LeadFormState = {
  status: "idle",
  message: "",
};

function ErrorMessage({ state, name }: { state: LeadFormState; name: string }) {
  const message = state.fieldErrors?.[name]?.[0];
  if (!message) return null;
  return (
    <span className="field-error" id={`${name}-error`}>
      {message}
    </span>
  );
}

function SubmitButton({ kind }: { kind: LeadKind }) {
  const { pending } = useFormStatus();
  return (
    <button className="button button-primary form-submit" type="submit" disabled={pending}>
      {pending
        ? "Sending request…"
        : kind === "hospitality"
          ? "Request a Site Evaluation"
          : "Request My Quote"}
    </button>
  );
}

export function LeadForm({
  defaultKind = "residential",
  defaultService = "weekly",
}: {
  defaultKind?: LeadKind;
  defaultService?: ResidentialService;
}) {
  const [kind, setKind] = useState<LeadKind>(defaultKind);
  const [startedAt] = useState(() => Date.now().toString());
  const [state, formAction] = useActionState(submitLead, initialLeadFormState);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "error") {
      const summary = errorSummaryRef.current;
      summary?.focus();
      summary?.scrollIntoView({ block: "center", behavior: "auto" });
    }
    if (state.status === "success") {
      track("lead_submitted", { kind });
    }
  }, [kind, state]);

  if (state.status === "success") {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <h2>Your request is in.</h2>
        <p>{state.message}</p>
        <Link className="text-link" href="/">
          Return home
        </Link>
      </div>
    );
  }

  const invalid = (name: string) => Boolean(state.fieldErrors?.[name]);
  const describedBy = (name: string) => (invalid(name) ? `${name}-error` : undefined);

  return (
    <form className="lead-form" action={formAction} noValidate>
      {state.status === "error" ? (
        <div
          ref={errorSummaryRef}
          className="form-error-summary"
          role="alert"
          tabIndex={-1}
        >
          <strong>We couldn’t send this yet.</strong>
          <p>{state.message}</p>
        </div>
      ) : null}

      <p className="required-note">
        <span aria-hidden="true">*</span> Required fields
      </p>

      <fieldset className="kind-choice">
        <legend>I’m requesting care for</legend>
        <label>
          <input
            type="radio"
            name="kind"
            value="residential"
            required
            checked={kind === "residential"}
            onChange={() => setKind("residential")}
          />
          <span>My home</span>
        </label>
        <label>
          <input
            type="radio"
            name="kind"
            value="hospitality"
            required
            checked={kind === "hospitality"}
            onChange={() => setKind("hospitality")}
          />
          <span>A hospitality property</span>
        </label>
      </fieldset>

      <div className="form-grid">
        <label className="field">
          <span>Full name</span>
          <input
            name="name"
            autoComplete="name"
            required
            aria-invalid={invalid("name")}
            aria-describedby={describedBy("name")}
          />
          <ErrorMessage state={state} name="name" />
        </label>

        <label className="field">
          <span>Mobile phone</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={invalid("phone")}
            aria-describedby={describedBy("phone")}
          />
          <ErrorMessage state={state} name="phone" />
        </label>

        <label className="field">
          <span>Email address</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={invalid("email")}
            aria-describedby={describedBy("email")}
          />
          <ErrorMessage state={state} name="email" />
        </label>

        <label className="field">
          <span>Neighborhood or ZIP code</span>
          <input
            name="location"
            autoComplete="postal-code"
            required
            aria-invalid={invalid("location")}
            aria-describedby={describedBy("location")}
          />
          <ErrorMessage state={state} name="location" />
        </label>

        <label className="field">
          <span>Preferred contact</span>
          <select name="contactPreference" defaultValue="text" required>
            <option value="text">Text</option>
            <option value="call">Call</option>
            <option value="email">Email</option>
          </select>
        </label>

        {kind === "residential" ? (
          <>
            <label className="field">
              <span>Pool, spa, or both?</span>
              <select name="waterBody" defaultValue="pool" required>
                <option value="pool">Pool</option>
                <option value="pool-spa">Pool + spa</option>
                <option value="not-sure">Not sure</option>
              </select>
            </label>

            <label className="field">
              <span>Current condition</span>
              <select name="condition" defaultValue="clear" required>
                <option value="clear">Clear and operating normally</option>
                <option value="needs-attention">Needs attention</option>
                <option value="green">Green or non-circulating</option>
                <option value="not-sure">Not sure</option>
              </select>
            </label>

            <label className="field">
              <span>What do you need?</span>
              <select name="serviceNeed" defaultValue={defaultService} required>
                <option value="weekly">Recurring weekly care</option>
                <option value="baseline">$99 Pool Health Baseline</option>
                <option value="filter">Filter deep clean</option>
                <option value="recovery">Green-pool recovery</option>
                <option value="not-sure">Not sure yet</option>
              </select>
            </label>

            <label className="field">
              <span>Preferred start timing</span>
              <input
                name="timing"
                placeholder="For example: within two weeks"
                required
                aria-invalid={invalid("timing")}
                aria-describedby={describedBy("timing")}
              />
              <ErrorMessage state={state} name="timing" />
            </label>
          </>
        ) : (
          <>
            <label className="field">
              <span>Organization or management company</span>
              <input
                name="organization"
                autoComplete="organization"
                required
                aria-invalid={invalid("organization")}
                aria-describedby={describedBy("organization")}
              />
              <ErrorMessage state={state} name="organization" />
            </label>

            <label className="field">
              <span>Your role</span>
              <input
                name="role"
                autoComplete="organization-title"
                required
                aria-invalid={invalid("role")}
                aria-describedby={describedBy("role")}
              />
              <ErrorMessage state={state} name="role" />
            </label>

            <label className="field">
              <span>Property type</span>
              <select name="propertyType" defaultValue="managed-str" required>
                <option value="managed-str">Professionally managed STR</option>
                <option value="hotel">Hotel or boutique hotel</option>
                <option value="other">Other guest-facing property</option>
              </select>
            </label>

            <label className="field">
              <span>Number of pools</span>
              <input
                name="poolCount"
                type="number"
                min="1"
                max="20"
                defaultValue="1"
                required
              />
            </label>

            <label className="field">
              <span>Desired start timing</span>
              <input
                name="desiredStart"
                placeholder="For example: next month"
                required
                aria-invalid={invalid("desiredStart")}
                aria-describedby={describedBy("desiredStart")}
              />
              <ErrorMessage state={state} name="desiredStart" />
            </label>

            <label className="field field-wide">
              <span>Vendor, reporting, or service-window requirements</span>
              <textarea name="requirements" rows={4} />
            </label>
          </>
        )}

        <label className="field field-wide">
          <span>Anything else we should know?</span>
          <textarea name="message" rows={4} />
          <ErrorMessage state={state} name="message" />
        </label>
      </div>

      <label className="consent-field">
        <input name="consent" type="checkbox" value="on" required />
        <span>
          I agree to be contacted by call, text, or email about this request.
          Submitting does not create a service agreement or guarantee route
          availability.
        </span>
      </label>
      <ErrorMessage state={state} name="consent" />

      <label className="honeypot" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <input name="startedAt" type="hidden" value={startedAt} />

      <div className="form-actions">
        <SubmitButton kind={kind} />
        <p>
          We use this information only to respond to your request. Read our{" "}
          <Link href="/privacy">privacy notice</Link>.
        </p>
      </div>
    </form>
  );
}
