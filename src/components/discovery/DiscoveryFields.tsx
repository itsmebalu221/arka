import type { ChangeEvent } from "react";
import { fieldLabels, types, type Draft, type Field } from "@/features/project-discovery/brief";

type Props = { draft: Draft; errors: Partial<Draft>; change: (field: Field, value: string) => void };

export function DiscoveryFields({ draft, errors, change }: Props) {
  function attributes(field: Field) {
    return {
      id: "brief-" + field,
      name: field,
      value: draft[field],
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? field + "-error" : undefined,
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        change(field, event.target.value),
    };
  }

  function message(field: Field) {
    return errors[field] && <p className="field-error" id={field + "-error"}>{errors[field]}</p>;
  }

  return <>
    <div className="brief-field">
      <label htmlFor="brief-fullName">{fieldLabels.fullName}</label>
      <input {...attributes("fullName")} autoComplete="name" maxLength={100} placeholder="Your name" required />
      {message("fullName")}
    </div>
    <div className="brief-field">
      <label htmlFor="brief-email">{fieldLabels.email}</label>
      <input {...attributes("email")} type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required />
      {message("email")}
    </div>
    <div className="brief-field">
      <label htmlFor="brief-whatsapp">{fieldLabels.whatsapp}</label>
      <input {...attributes("whatsapp")} type="tel" autoComplete="tel" maxLength={30} placeholder="+91 …" />
      {message("whatsapp")}
    </div>
    <div className="brief-field">
      <label htmlFor="brief-type">{fieldLabels.type}</label>
      <select {...attributes("type")}>
        <option>Not sure yet</option>
        {types.filter(type => type !== "Not sure yet").map(type => <option key={type}>{type}</option>)}
      </select>
      {message("type")}
    </div>
    <div className="brief-field brief-field--wide">
      <label htmlFor="brief-problem">{fieldLabels.problem}</label>
      <textarea {...attributes("problem")} rows={4} maxLength={1200} placeholder="What would you like to build? Share any budget or timing details if you have them." required />
      {message("problem")}
    </div>
  </>;
}
