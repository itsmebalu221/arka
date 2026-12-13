import { InnerHero } from "@/components/common/InnerPage";
import { Action } from "@/components/common/Action";
import { pageMetadata } from "@/lib/seo/metadata";
import { Estimator } from "./Estimator";
import "./estimate.css";

const description = "Choose layouts and features to build a project scope and see likely recurring expenses. Request a tailored quote when you’re ready.";
export const metadata = pageMetadata("Website and App Cost Estimator", description, "/tools/project-cost-estimator");

export default function EstimatePage() {
  return <>
    <InnerHero title="Project cost estimator" description={description} crumbs={[{ label: "Pricing", href: "/pricing" }, { label: "Project estimator", href: "/tools/project-cost-estimator" }]} />
    <Estimator />
    <section className="shell prose-section">
      <h2>How to count layouts</h2>
      <p>A homepage, a service template used for six services and a contact page count as three layouts. Include different screens for customers and staff if they need different controls.</p>
      <h2>What changes the estimate?</h2>
      <p>Start with a responsive build and one layout. Each extra layout and selected feature adds work. A payment integration, for example, needs testing for successful, declined and interrupted payments. Third-party bills are separate.</p>
      <Action href="/pricing" variant="text">Compare project cost drivers</Action>
      <noscript><p>Enable JavaScript to prepare a scope or <a href="/contact">contact the studio directly</a>.</p></noscript>
    </section>
  </>;
}
