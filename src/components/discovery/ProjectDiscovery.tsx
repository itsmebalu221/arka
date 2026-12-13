"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { emptyDraft, fieldLabels, stageFields, stages, type Draft, type Field } from "@/features/project-discovery/brief";
import { trackLeadEvent } from "@/lib/analytics";
import { DiscoveryFields } from "./DiscoveryFields";
import "./discovery.css";

const questions = ["What are you building?", "Tell us what you’re imagining.", "How big is the first release?", "When would you like to launch?", "Who is this brief for?"];
const subscribeToHydration = () => () => {};

export function ProjectDiscovery({ initial }: { initial?: Partial<Draft> }) {
  const interactive = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [step, setStep] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [draft, setDraft] = useState<Draft>({ ...emptyDraft, ...initial });
  const started = useRef(false);
  const formLocation = () => initial?.features ? "estimator" : window.location.pathname === "/" ? "home" : "contact";
  const [errors, setErrors] = useState<Partial<Draft>>({});
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const panel = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusHeading = useRef(false);
  const invalidField = useRef<Field | null>(null);
  const review = step === stages.length;
  const done = step > stages.length;
  const editing = furthest >= stages.length;
  const title = done ? "Your enquiry was sent." : review ? "Review your project brief." : questions[step];

  useEffect(() => {
    if (focusHeading.current) {
      heading.current?.focus();
      focusHeading.current = false;
    }
  }, [step]);

  useEffect(() => {
    const field = invalidField.current;
    if (!busy && field && errors[field]) {
      panel.current?.querySelector<HTMLElement>('[name="' + field + '"]')?.focus();
      invalidField.current = null;
    }
  }, [busy, errors]);

  function go(next: number) {
    focusHeading.current = next !== step;
    setStep(next);
    setErrors({});
    setFailure("");
  }
  function change(field: Field, value: string) {
    setDraft(previous => ({ ...previous, [field]: value, ...(field === "start" && value !== "Existing project" ? {existing: ""} : {}) }));
    setErrors(previous => ({...previous, [field]: undefined}));
  }
  async function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current || done) return;
    lock.current = true;
    setBusy(true);
    setFailure("");
    const honeypot = String(new FormData(event.currentTarget).get("_gotcha") ?? "");
    try {
      const { briefSchema, stageSchemas } = await import("@/features/project-discovery/brief-schema");
      const submission = review ? briefSchema.safeParse(draft) : undefined;
      const result = submission ?? stageSchemas[step].safeParse(draft);
      if (!result.success) {
        const issues: Partial<Draft> = {};
        for (const issue of result.error.issues) {
          const field = issue.path[0] as Field;
          issues[field] ??= issue.message;
        }
        const first = Object.keys(issues)[0] as Field;
        if (review) go(stageFields.findIndex(fields => fields.includes(first)));
        invalidField.current = first;
        setErrors(issues);
        return;
      }
      if (!started.current) {
        trackLeadEvent({ event: "arka_quote_start", form_location: formLocation() });
        started.current = true;
      }
      if (submission?.success) {
        const { submitEnquiry } = await import("@/services/discovery.service");
        const response = await submitEnquiry(submission.data, honeypot);
        if (!response.ok) {
          setFailure(response.message);
          return;
        }
        trackLeadEvent({
          event: "arka_enquiry_success",
          form_location: formLocation(),
        });
        started.current = false;
        setDraft(emptyDraft);
        go(stages.length + 1);
      } else {
        const next = editing ? stages.length : step + 1;
        setFurthest(Math.max(furthest, next));
        go(next);
      }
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
        <p className="eyebrow">Project discovery</p>
        <h2 id="discovery-title">What are we bringing to life?</h2>
        <p>Tell us about your idea. We&apos;ll help you turn it into a digital product.</p>
        <ol className="brief-steps" aria-label="Project brief stages">
          {stages.map((stage, i) => <li key={stage} aria-current={step === i ? "step" : undefined}>
            <button type="button" disabled={busy || done || i >= furthest || i === step} onClick={() => go(i)}>
              <span className="step-index" aria-hidden="true">{i < furthest && step !== i ? <Check size={13} /> : String(i + 1).padStart(2, "0")}</span>{stage}
            </button>
          </li>)}
        </ol>
      </div>
      <form ref={panel} className="brief-panel" noValidate onSubmit={advance} aria-labelledby="brief-question" aria-busy={busy}>
        <input hidden type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        <div className="brief-progress" aria-hidden="true">{stages.map((name, i) => <i key={name} data-filled={i <= step} />)}</div>
        <p className="brief-position">{done ? "Confirmation" : review ? "Final review" : "Step " + (step + 1) + " of 5 · " + stages[step]}</p>
        <div className="brief-page" key={step}>
          <h3 id="brief-question" ref={heading} tabIndex={-1}>{title}</h3>
          {step < stages.length && <fieldset disabled={busy} className="brief-inputs"><legend className="sr-only">{title}</legend><DiscoveryFields {...{step, draft, errors, change}} /></fieldset>}
          {done && <p role="status" className="brief-notice">Thank you for sharing your project. The ARKA team can use the contact details you provided to follow up.</p>}
          {review && <div className="brief-summary">{stages.map((stage, i) =>
            <section key={stage} aria-label={stage}>
              <div><h4>{stage}</h4><button type="button" disabled={busy} onClick={() => go(i)} aria-label={"Edit " + stage}>Edit</button></div>
              <dl>{stageFields[i].filter(f => draft[f]).map(f => <div key={f}><dt>{fieldLabels[f]}</dt><dd>{draft[f]}</dd></div>)}</dl>
            </section>)}</div>}
        </div>
        {failure && <p role="alert" className="field-error">{failure}</p>}
        <div className="brief-footer">
          {done ? <button type="button" className="action action--outline" onClick={() => {setDraft(emptyDraft);setFurthest(0);go(0);}}>Start another brief</button> : <>
            {step > 0 && <button type="button" className="brief-back" disabled={busy} onClick={() => go(step - 1)}><ArrowLeft size={15} /> Back</button>}
            <button className="action action--primary" disabled={!interactive || busy} type="submit">{review ? (busy ? "Sending…" : "Send enquiry") : editing ? "Save changes" : step === 4 ? "Review brief" : "Continue"}<ArrowRight size={16} /></button>
          </>}
        </div>
        {!interactive && <p className="brief-note">Enable JavaScript to send an enquiry through this form.</p>}
        {review && <p className="brief-note">Your brief and contact details are sent to ARKA through Formspree. <a href="/privacy">Privacy policy</a></p>}
      </form>
    </div>
  </section>;
}
