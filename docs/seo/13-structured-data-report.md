# Structured data

src/lib/seo/schema.ts constructs stable IDs for Organization and WebSite at /#organization and /#website, WebPage at each canonical plus #page and breadcrumbs at #breadcrumbs. Service and BlogPosting point to the corresponding page. Article covers use ImageObject. The studio remains the default publisher and author. Only verified named bylines with public profile URLs should enable Person. No extra local, review or rating entities.

The shared component emits escaped JSON-LD. The generated report checks parseability, identity, URL and type presence in the initial HTML. Tests check the homepage publisher and blog URLs. This is structural validation. Check representative URLs in [Schema Validator](https://validator.schema.org/) and [Rich Results Test](https://search.google.com/test/rich-results) after approval. Eligibility and presentation depend on the platform. See [Google policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).
