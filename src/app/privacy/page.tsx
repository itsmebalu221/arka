import { InnerHero } from "@/components/common/InnerPage";
import { pageMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";

const description = "How ARKA handles the project and contact information you send through this website.";
export const metadata = pageMetadata("Privacy Policy", description, "/privacy");

export default function PrivacyPage() {
  return <>
    <InnerHero crumbs={[{ label: "Privacy Policy", href: "/privacy" }]} title="Privacy Policy" description={description} />
    <div className="shell prose-section">
      <h2>Project enquiries</h2>
      <p>When you submit a project enquiry, we receive the project details and contact information you provide. We use them to respond to your enquiry and discuss your project.</p>
      <h2>Form provider</h2>
      <p>Formspree processes submissions on our behalf. You can learn more in <a href="https://formspree.io/legal/privacy-policy/">Formspree’s privacy policy</a>.</p>
      <h2>Browser storage</h2>
      <p>Draft answers stay in the page until the enquiry is sent or you reload or leave. The enquiry form does not save answers to browser storage.</p>
      <h2>Contact</h2>
      <p>Questions about your submission can be sent to <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.</p>
    </div>
  </>;
}
