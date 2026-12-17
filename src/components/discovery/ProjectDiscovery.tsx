"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { emptyDraft, type Draft, type Field } from "@/features/project-discovery/brief";
import { trackLeadEvent } from "@/lib/analytics";
import { DiscoveryFields } from "./DiscoveryFields";
import "./discovery.css";

const subscribeToHydration = () => () => {};

function formLocation() {
  const path = window.location.pathname;
  return path === "/" ? "home" : path === "/tools/project-cost-estimator" ? "estimator" : "contact";
}

export function ProjectDiscovery({ initial }: { initial?: Partial<Draft> }) {
  const interactive = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [draft, setDraft] = useState<Draft>({ ...emptyDraft, ...initial });
  const [errors, setErrors] = useState<Partial<Draft>>({});
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const started = useRef(false);
  const lock = useRef(false);
  const panel = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const invalidField = useRef<Field | null>(null);

  useEffect(() => {
    if (done) heading.current?.focus();
  }, [done]);

  useEffect(() => {
    const field = invalidField.current;
    if (!busy && field && errors[field]) {
      panel.current?.querySelector<HTMLElement>('[name="' + field + '"]')?.focus();
      invalidField.current = null;
    }
  }, [busy, errors]);

  function start() {
    if (started.current) return;
    started.current = true;
    trackLeadEvent({ event: "arka_quote_start", form_location: formLocation() });
  }

  function change(field: Field, value: string) {
    start();
    setDraft(previous => ({ ...previous, [field]: value }));
    setErrors(previous => ({ ...previous, [field]: undefined }));
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current || done) return;
    lock.current = true;
    setBusy(true);
    setFailure("");
    const honeypot = String(new FormData(event.currentTarget).get("_gotcha") ?? "");
    try {
      const { briefSchema } = await import("@/features/project-discovery/brief-schema");
      const submission = briefSchema.safeParse(draft);
      if (!submission.success) {
        const issues: Partial<Draft> = {};
        for (const issue of submission.error.issues) {
          const field = issue.path[0] as Field;
          issues[field] ??= issue.message;
        }
        invalidField.current = Object.keys(issues)[0] as Field;
        setErrors(issues);
        return;
      }
      setErrors({});
      start();
      const { submitEnquiry } = await import("@/services/discovery.service");
      const response = await submitEnquiry(submission.data, honeypot);
      if (!response.ok) {
        setFailure(response.message);
        return;
      }
      trackLeadEvent({ event: "arka_enquiry_success", form_location: formLocation() });
      setDraft(emptyDraft);
      started.current = false;
      setDone(true);
    } catch {
      setFailure("We couldn’t confirm your enquiry. Your answers are still here.");
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  return <section className="section discovery-section" id="discovery" aria-labelledby="discovery-title">
    <div className="shell discovery-layout">
      <div className="discovery-intro">
        <p className="eyebrow">Start a project</p>
        <h2 id="discovery-title">Tell us about your idea.</h2>
        <p>Share a few details and we’ll get in touch to discuss your project.</p>
      </div>
      <form ref={panel} className="brief-panel" noValidate onSubmit={send} aria-labelledby="brief-question" aria-busy={busy}>
        <input hidden type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        {done ? <div className="brief-confirmation">
          <Check aria-hidden="true" size={28} />
          <h3 id="brief-question" ref={heading} tabIndex={-1}>Your enquiry was sent.</h3>
          <p role="status" className="brief-notice">Thank you for reaching out. We’ll be in touch to discuss your project.</p>
          <button type="button" className="action action--outline" onClick={() => {
            setDraft(emptyDraft);
            setDone(false);
            requestAnimationFrame(() => panel.current?.querySelector<HTMLInputElement>('[name="fullName"]')?.focus());
          }}>Send another enquiry</button>
        </div> : <>
          <h3 id="brief-question">Send an enquiry</h3>
          <fieldset disabled={!interactive || busy} className="brief-inputs">
            <legend className="sr-only">Your project and contact details</legend>
            <DiscoveryFields {...{ draft, errors, change }} />
          </fieldset>
          {failure && <p role="alert" className="field-error">{failure}</p>}
          <div className="brief-footer">
            <button className="action action--primary" disabled={!interactive || busy} type="submit">
              {busy ? "Sending…" : "Send enquiry"}<ArrowUpRight size={17} aria-hidden="true" />
            </button>
            <p className="brief-note">We’ll use your details to respond to your enquiry. <a href="/privacy">Privacy policy</a></p>
          </div>
          {!interactive && <p className="brief-note">Enable JavaScript to send an enquiry through this form.</p>}
        </>}
      </form>
    </div>
  </section>;
}
