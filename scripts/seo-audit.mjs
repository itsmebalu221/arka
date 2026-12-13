import { parse } from "parse5";
import { readFileSync, readdirSync, existsSync, writeFileSync } from "node:fs";
import { join, sep } from "node:path";

const origin = "https://arkaonline.live";
const preview = Boolean(process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production");
// Next.js 16.5 adapters namespace prerenders by route owner. Match the full
// public path after the "$" directory without depending on the owner's hash.
const cache = ".next/server/route-cache";
const files = new Map();
if (existsSync(cache)) {
  for (const entry of readdirSync(cache, { recursive: true })) {
    const [kind, , marker, ...segments] = entry.split(sep);
    if (marker !== "$" || !["APP_PAGE", "APP_ROUTE"].includes(kind)) continue;
    const name = segments.join("/");
    if (!name.endsWith(kind === "APP_PAGE" ? ".html" : ".body")) continue;
    if (files.has(name)) throw new Error("Ambiguous prerender for " + name);
    files.set(name, join(cache, entry));
  }
}
const outputFile = name => files.get(name) ?? join(".next/server/app", name);
const read = name => readFileSync(outputFile(name), "utf8");
const errors = [], warnings = [], pages = new Map(), edges = [];
const check = (pass, message) => { if (!pass) errors.push(message); };
const robots = read("robots.txt.body").trim().replaceAll("\r", "");
check(robots === (preview ? "User-Agent: *\nDisallow: /" :
  "User-Agent: *\nAllow: /\n\nSitemap: " + origin + "/sitemap.xml"), "Unexpected robots policy");

const xml = read("sitemap.xml.body");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
check(xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">') &&
  xml.trim().endsWith("</urlset>") && urls.length === xml.split("<url>").length - 1, "Invalid sitemap structure");
const manifest = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));
for (const path of Object.keys(manifest.routes)) {
  if (!path.startsWith("/_") && !["/robots.txt", "/sitemap.xml"].includes(path))
    check(urls.includes(origin + path), "Missing sitemap entry " + path);
}
const required = ["/", "/services", "/work", "/contact", "/about", "/blog", "/pricing", "/tools/project-cost-estimator",
  "/services/website-development", "/services/web-application-development", "/services/ai-automation",
  "/services/ecommerce-development", "/blog/website-development-cost", "/blog/event-ticketing-requirements",
  "/work/tedx-hitam", "/work/elysian-hitam", "/work/rraynex", "/work/strangerloop"];
for (const path of required) check(urls.includes(origin + path), "Missing priority page " + path);

function nodes(root) {
  const all = [];
  function visit(node) {
    if (node.tagName) all.push(node);
    for (const child of node.childNodes ?? []) visit(child);
  }
  visit(root);
  return all;
}
function content(node) {
  if (node?.nodeName === "#text") return node.value;
  return (node?.childNodes ?? []).map(content).join(" ").trim();
}
const attr = (node, name) => node?.attrs.find(a => a.name === name)?.value;
const titles = new Set(), descriptions = new Set();
for (const url of urls) {
  const { pathname: path } = new URL(url);
  check(origin + path === url && !pages.has(path), "Duplicate or noncanonical URL " + url);
  if (!/^\/[a-z0-9/-]*$/.test(path)) { errors.push("Invalid path " + path); continue; }
  const file = (path === "/" ? "index" : path.slice(1)) + ".html";
  if (!existsSync(outputFile(file))) { errors.push("Missing HTML " + path); continue; }
  const all = nodes(parse(read(file)));
  const tag = name => all.filter(n => n.tagName === name);
  function one(list, field) {
    check(list.length === 1, path + " needs exactly one " + field);
    return list[0];
  }
  const meta = key => attr(one(tag("meta").filter(n => [attr(n,"name"), attr(n,"property")].includes(key)), key), "content");
  const title = content(one(tag("title"), "title"));
  const description = meta("description")?.trim();
  const h1 = content(one(tag("h1"), "h1"));
  const canonical = attr(one(tag("link").filter(n => attr(n, "rel") === "canonical"), "canonical"), "href");
  check(title && !titles.has(title), path + " empty or duplicate title");
  check(description && !descriptions.has(description), path + " empty or duplicate description");
  titles.add(title); descriptions.add(description);
  if (title.length > 70 || description?.length > 165) warnings.push(path + " review search snippet");
  check(new URL(canonical || "about:blank").href === url, path + " canonical mismatch");
  check(meta("robots") === (preview ? "noindex, nofollow" : "index, follow"), path + " robots mismatch");
  check(!tag("meta").some(n => attr(n, "name")?.toLowerCase() === "googlebot" && !preview &&
    /noindex|none|nofollow/i.test(attr(n,"content"))), path + " restrictive Google directive");
  const image = meta("og:image");
  check(image?.startsWith(origin + "/images/") && image === meta("twitter:image") &&
    existsSync("public" + new URL(image).pathname), path + " invalid social image");
  check(new URL(meta("og:url") || "about:blank").href === url && meta("og:title") && meta("twitter:title") &&
    meta("og:description") === description && meta("twitter:description") === description, path + " invalid social metadata");
  const main = one(tag("main"), "main");
  const text = nodes(main).filter(n => ["p", "h1", "h2", "li"].includes(n.tagName)).map(content).join(" ");
  check(h1 && text.length > 100 && !/lorem ipsum|page not found|coming soon|placeholder text/i.test(text), path + " missing or placeholder copy");
  const types = [];
  for (const script of tag("script").filter(n => attr(n,"type") === "application/ld+json")) {
    try {
      const entity = JSON.parse(content(script));
      types.push(entity["@type"]);
      check(entity["@context"] === "https://schema.org" && entity["@id"]?.startsWith(url + "#") &&
        (entity.url === url || entity.itemListElement?.at(-1)?.item === url), path + " invalid schema identity");
    } catch { errors.push(path + " invalid JSON-LD"); }
  }
  const expected = path === "/" ? ["Organization","WebSite"] : ["BreadcrumbList"];
  if (path.startsWith("/services/")) expected.push("Service");
  if (path.startsWith("/blog/")) expected.push("BlogPosting");
  check(["WebPage", ...expected].every(type => types.includes(type)) && types.length === new Set(types).size, path + " missing or duplicate entity");
  const ids = new Set(all.map(n => attr(n,"id")).filter(Boolean));
  const links = new Set();
  for (const a of tag("a")) {
    const href = attr(a,"href");
    if (!href) continue;
    const target = new URL(href, url);
    if (target.origin !== origin) {
      check(!/(^|\.)arkaonline\.live$|\.vercel\.app$|^localhost$/.test(target.hostname), path + " noncanonical link " + href);
      continue;
    }
    edges.push({ from: path, to: target.pathname, hash: target.hash.slice(1) });
    if (target.pathname !== path) links.add(target.pathname);
  }
  const commercial = [...new Set(nodes(main).filter(n => n.tagName === "a").map(n => attr(n,"href"))
    .filter(h => /^\/(contact|services|pricing|tools)\b|^#discovery/.test(h)))];
  pages.set(path, { path, title, h1, types, ids, links, commercial, incoming: new Set(), depth: null });
}
for (const {from,to,hash} of edges) {
  const page = pages.get(to);
  check(page && (!hash || page.ids.has(hash)), "Broken link " + from + " → " + to + (hash ? "#" + hash : ""));
  if (page && from !== to) page.incoming.add(from);
}
const queue = [];
if (pages.has("/")) { pages.get("/").depth = 0; queue.push(pages.get("/")); }
for (const page of queue) for (const dest of page.links) {
  const next = pages.get(dest);
  if (next?.depth === null) { next.depth = page.depth + 1; queue.push(next); }
}
const graph = [...pages.values()].map(({ids, links, incoming, ...page}) => {
  check(page.depth !== null && (page.path === "/" || incoming.size > 0), "Unreachable " + page.path);
  if (!page.commercial.length) warnings.push(page.path + " no contextual commercial link");
  return { ...page, fragmentCount: ids.size, incoming: [...incoming], outgoing: [...links] };
});
const report = { environment: preview ? "preview" : "production build", errors, warnings, graph };
writeFileSync(".next/seo-report.json", JSON.stringify(report, null, 2));
const summary = ["# Generated HTML and link graph", "", report.environment + " · " + graph.length + " pages · " + errors.length + " errors · " + warnings.length + " warnings", "",
  "| URL | Incoming | Outgoing | Depth | Commercial links in main |", "|---|---:|---:|---:|---:|",
  ...graph.map(p => "| " + [p.path,p.incoming.length,p.outgoing.length,p.depth,p.commercial.length].join(" | ") + " |"),
  "", ...errors.map(e => "- ERROR " + e), ...warnings.map(w => "- Review " + w)];
writeFileSync(".next/seo-report.md", summary.join("\n") + "\n");
console.log(summary[2], "· .next/seo-report.md");
if (errors.length) { console.error(errors.join("\n")); process.exitCode = 1; }
