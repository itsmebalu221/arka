import { InnerHero } from "@/components/common/InnerPage";
import { pageMetadata } from "@/lib/seo/metadata";

const description = "Terms for using the ARKA website and sending a project enquiry.";
export const metadata = pageMetadata("Terms and Conditions", description, "/terms");

export default function TermsPage() {
  return <>
    <InnerHero crumbs={[{ label: "Terms and Conditions", href: "/terms" }]} title="Terms and Conditions" description={description} />
    <div className="shell prose-section">
      <h2>Project enquiries</h2>
      <p>The enquiry form lets you share what you want to build. Paid work is subject to a separate agreement that covers the scope, timeline and fees.</p>
    </div>
  </>;
}
