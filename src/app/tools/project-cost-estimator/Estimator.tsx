"use client";

import { useRef, useState } from "react";
import { Action } from "@/components/common/Action";
import { ProjectDiscovery } from "@/components/discovery/ProjectDiscovery";
import { estimate, options, projectKinds, type Kind, type Feature } from "@/features/project-discovery/estimate";
import { trackLeadEvent } from "@/lib/analytics";

export function Estimator() {
  const [kind, setKind] = useState<Kind>("Website");
  const [layouts, setLayouts] = useState("1");
  const [selected, setSelected] = useState<Feature[]>([]);
  const [finished, setFinished] = useState(false);
  const started = useRef(false);
  const result = estimate(kind, Number(layouts), selected);

  function start() {
    if (!started.current) trackLeadEvent({ event: "arka_calculator_start" });
    started.current = true;
  }

  return <>
    <div className="shell detail-layout estimate">
      <form onChange={start} onSubmit={event => {
        event.preventDefault();
        start();
        setFinished(true);
        trackLeadEvent({ event: "arka_calculator_complete" });
        requestAnimationFrame(() => document.getElementById("estimate-result")?.focus());
      }}>
        <h2>Define the first release</h2>
        <fieldset disabled={finished}>
          <legend className="sr-only">Project scope</legend>
          <label>Project type
            <select value={kind} onChange={e => setKind(e.target.value as Kind)}>
              {Object.keys(projectKinds).map(name => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label>Distinct page or screen layouts
            <input type="number" required min="1" max="500" value={layouts} onChange={e => setLayouts(e.target.value)} />
          </label>
          <fieldset>
            <legend>Features and constraints</legend>
            {(Object.keys(options) as Feature[]).map(key => <label key={key}>
              <input type="checkbox" checked={selected.includes(key)} onChange={e => setSelected(e.target.checked ? [...selected, key] : selected.filter(x => x !== key))} />
              {options[key][0]}
            </label>)}
          </fieldset>
          <button className="action action--primary" type="submit">Review scope</button>
        </fieldset>
      </form>
      <section aria-label="Estimate summary">
        <p className="eyebrow">Scope summary</p>
        <h2 id="estimate-result" tabIndex={-1}>{finished ? "Your project brief" : "Your selections"}</h2>
        <p>{layouts && Number(layouts) > 0 ? result.summary : "Enter the number of layouts."}</p>
        <h3>Potential running costs</h3>
        <ul>{result.recurring.map(item => <li key={item}>{item}</li>)}</ul>
        <p>{finished && result.range ? result.range : "This is a preliminary scope. Request a quote for a price based on the work involved."}</p>
        <Action variant="text" href={`/services/${projectKinds[kind]}`}>{kind === "AI automation" ? "Explore workflow automation" : "Explore " + kind.toLowerCase() + " development"}</Action>
        {finished ? <div>
          <Action href="#discovery">Request a detailed quote</Action>
          <button className="action action--text" type="button" onClick={() => {
            setFinished(false);
            requestAnimationFrame(() => document.querySelector<HTMLSelectElement>(".estimate select")?.focus());
          }}>Edit scope</button>
          <p>Editing the scope resets the enquiry below. Nothing is sent until you submit it.</p>
        </div> : <p>Review your choices to prepare an optional enquiry. No contact details are needed to see the summary.</p>}
      </section>
    </div>
    {finished && <ProjectDiscovery initial={{ type: kind, features: result.summary }} />}
  </>;
}
