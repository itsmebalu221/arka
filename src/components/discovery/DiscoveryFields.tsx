import { AppWindow, Cloud, CodeXml, Globe, ShoppingBag, Smartphone, Workflow } from "lucide-react";
import { budgets, emptyDraft, featurePrompts, fieldLabels, releases, startingPoints, timelines, types, type Draft, type Field } from "@/features/project-discovery/brief";

const icons = [Globe, AppWindow, ShoppingBag, Smartphone, Workflow, Cloud, CodeXml];
const contactInputs: Partial<Record<Field, { autoComplete: string; maxLength: number }>> = {
  fullName: { autoComplete: "name", maxLength: 100 }, email: { autoComplete: "email", maxLength: 254 },
  whatsapp: { autoComplete: "tel", maxLength: 30 }, company: { autoComplete: "organization", maxLength: 120 },
};
type Props = { step: number; draft: Draft; errors: Partial<Draft>; change: (field: Field, value: string) => void };

export function DiscoveryFields({ step, draft, errors, change }: Props) {
  function message(field: Field) {
    return errors[field] && <p className="field-error" id={field + "-error"}>{errors[field]}</p>;
  }
  function attributes(field: Field) {
    return { name: field, "aria-invalid": Boolean(errors[field]), "aria-describedby": errors[field] ? field + "-error" : undefined };
  }
  function choices(field: Field, options: readonly string[], showIcons = false) {
    return <fieldset className="brief-field" key={field}>
      <legend className={field === "type" || field === "timeline" ? "sr-only" : undefined}>{fieldLabels[field]}</legend>
      <div className="brief-options">
        {options.map((value, index) => {
          const Icon = icons[index];
          return <label key={value} className="brief-option">
            {showIcons && <Icon size={18} strokeWidth={1.5} aria-hidden="true" />}
            <span>{value}</span>
            <input type="radio" {...attributes(field)} value={value} checked={draft[field] === value} onChange={() => change(field, value)} required />
          </label>;
        })}
      </div>{message(field)}
    </fieldset>;
  }
  function input(field: Field, placeholder = "", multiline = false) {
    const props = { ...attributes(field), id: "brief-" + field, placeholder, value: draft[field], required: field !== "company" };
    return <div className="brief-field" key={field}>
      <label htmlFor={props.id}>{fieldLabels[field]}</label>
      {multiline ? <textarea {...props} rows={2} maxLength={1200} onChange={e => change(field, e.target.value)} /> :
        <input {...props} type={field === "email" ? "email" : field === "whatsapp" ? "tel" : "text"}
          maxLength={1200} {...contactInputs[field]}
          onChange={e => change(field, e.target.value)} />}
      {message(field)}
    </div>;
  }
  switch (step) {
    case 0: return choices("type", types, true);
    case 1: return <>
      {input("problem", "Describe the challenge or opportunity", true)}
      {input("features", featurePrompts[draft.type as typeof types[number]], true)}
      {input("audience", "For example, customers, partners or your internal team")}
    </>;
    case 2: return <>
      <div className="brief-field"><label htmlFor="brief-budget">{fieldLabels.budget}</label>
        <select id="brief-budget" {...attributes("budget")} value={draft.budget} onChange={e => change("budget", e.target.value)} required>
          <option value={emptyDraft.budget}>Select a range</option>{budgets.map(v => <option key={v}>{v}</option>)}
        </select>{message("budget")}
      </div>
      {choices("release", releases)}{choices("start", startingPoints)}
      {draft.start === "Existing project" && input("existing", "Current platform, tools or website")}
    </>;
    case 3: return choices("timeline", timelines);
    default: return <div className="contact-fields">{input("fullName")}{input("email")}{input("whatsapp", "+91 …")}{input("company")}</div>;
  }
}
