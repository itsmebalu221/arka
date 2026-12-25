import Link from "next/link";
import { ArticleTable } from "@/components/blog/ArticleTable";
import type { ArticleContent } from "./types";

export const bilingualWebsiteDevelopmentDubai: ArticleContent = {
  intro: <p>An Arabic–English business website needs paired content, usable right-to-left layouts and an enquiry process that works in each language. Before briefing a developer for a Dubai launch, decide which pages and customer tasks need both languages. Budget for translation review as well as the layouts and software.</p>,
  sections: [
    {
      id: "content",
      title: "Plan both versions of the customer journey",
      body: <>
        <p>List the pages that take a buyer from understanding a service to asking for a quote. Pair each English page with its Arabic counterpart. For a commercial interiors firm, start with services, project examples, enquiry and contact. Decide which case descriptions can ship later, and whether an untranslated translation should be held until approved.</p>
        <p>Assign a fluent reviewer who understands the product. Review service names, captions, calls to action, error messages and automated replies. Give editors a shared glossary for company names, dates, measurements and payment terms.</p>
      </>,
    },
    {
      id: "rtl",
      title: "Test the page direction and mixed content",
      body: <>
        <p>Set the document language and direction for each version. Test navigation, form alignment and directional icons in Arabic at phone widths. Expect a line with an Arabic sentence, Latin project code and phone number to behave differently from a simple English paragraph.</p>
        <ArticleTable caption="Test the page direction and mixed content worksheet" columns={["Area","Test in both languages"]} rows={[
          ["Navigation","Menu order, active states and language switcher on the paired page."],
          ["Forms","Field labels, keyboard focus, validation messages and confirmation email."],
          ["Catalogue","Product codes, prices, units and long titles."],
          ["Sharing","Social preview, text wrapping and meaningful image descriptions."],
        ]} />
      </>,
    },
    {
      id: "search",
      title: "Plan discoverable language URLs",
      body: <>
        <p>Choose a stable URL for each language, such as /en/services and /ar/services. Internal links should reach both versions. For equivalent pages use reciprocal hreflang with the appropriate language code and keep each page’s canonical aligned with its own language URL. A sitemap and crawlable links make both versions easier to discover.</p>
        <p>Run a short keyword review in Arabic with local reviewers. Buyers can use different phrases in each language. Match the title and opening copy to the task served by that version. Review which Arabic and English landing pages generate enquiries after launch.</p>
      </>,
    },
    {
      id: "handover",
      title: "Decide who maintains the translations",
      body: <>
        <p>Agree how editors will see when one version changes. A change to a closing time, phone number or project gallery may need publishing in both languages. Document who approves the update and whether contact messages route to someone who can respond in the language used.</p>
        <p>Ask for separate quote lines for translated copy review, RTL design and QA, URL migration, hosting and support. For a current site, include the <Link href="/blog/website-migration-seo-checklist">migration checklist</Link> in the release plan.</p>
      </>,
    },
  ],
  faq: [
    { question: "Does every page need a translated version at launch?", answer: "Prioritize complete language journeys that buyers need. Publish the additional pages when someone can review and maintain them. Link each available translation to the equivalent page." },
    { question: "Can the site choose a language automatically?", answer: "You can offer a suggestion based on browser settings. Keep a clear path to both languages and preserve the visitor’s choice." },
  ],
};
