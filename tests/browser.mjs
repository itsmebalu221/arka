import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium } from "playwright-core";
import { AxeBuilder } from "@axe-core/playwright";

const base = process.env.ARKA_TEST_URL || "http://localhost:3000";
let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
});
after(async () => { await browser?.close(); });

async function createTestContext(options) {
  const context = await browser.newContext(options);
  await context.route("https://www.googletagmanager.com/gtm.js?*", route =>
    route.fulfill({ contentType: "application/javascript", body: "" })
  );
  return context;
}

async function checkAccessibility(page) {
  const scan = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  assert.deepEqual(scan.violations.map(v => [v.id, v.nodes.map(n => n.target)]), []);
}

test("a visitor can validate, revise and send a project enquiry", async () => {
  const context = await createTestContext({ viewport: {width: 390, height: 844}, reducedMotion: "reduce" });
  const page = await context.newPage();
  try {
    const invalid = await context.request.post(base + "/api/enquiries", { headers: { Origin: new URL(base).origin }, data: {} });
    assert.equal(invalid.status(), 422);
    const errors = [];
    const writes = [];
    const submissions = [];
    await page.route("**/api/enquiries", async route => {
      submissions.push(route.request().postDataJSON());
      if (submissions.length === 1) await route.fulfill({ status: 502, json: { message: "Your answers are still here." } });
      else await route.fulfill({ json: { ok: true } });
    });
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    page.on("request", req => { if (req.method() !== "GET" && req.method() !== "HEAD") writes.push(req.url()); });
    await page.goto(base + "/contact#discovery");
    const attribution = { landing_path: "/contact", referral_group: "unknown" };
    const start = { ...attribution, event: "arka_quote_start", form_location: "contact" };
    const leadEvents = () => page.evaluate(() => (window.dataLayer ?? []).filter(entry => entry?.event?.startsWith("arka_")));
    const button = name => page.getByRole("button", {name, exact: true});
    const fill = (name, value) => page.locator('[name="' + name + '"]').fill(value);
    await button("Send enquiry").click();
    await page.getByText("Enter your full name.").waitFor();
    await page.waitForFunction(() => document.activeElement?.name === "fullName");
    await fill("fullName","Example Visitor");
    await fill("email","invalid");
    await fill("whatsapp","abc");
    await fill("problem","Build a small business website");
    await button("Send enquiry").click();
    await page.getByText("Enter a valid email address.").waitFor();
    await page.getByText("Enter a valid WhatsApp number with country code where applicable.").waitFor();
    await fill("email","visitor@example.com");
    await fill("whatsapp","");
    assert.equal(await page.locator('[name="type"]').inputValue(), "Not sure yet");
    assert.equal(await page.locator(".brief-inputs :is(input, select, textarea)").count(), 5);
    await checkAccessibility(page);
    assert.equal(await page.getByRole("link", {name:/balajinarayanadas@gmail/}).first().getAttribute("href"), "mailto:balajinarayanadas@gmail.com");
    assert.equal(await page.getByRole("link", {name:/WhatsApp \+91/}).first().getAttribute("href"), "https://wa.me/919640040089");
    assert.equal(submissions.length, 0);
    assert.deepEqual(await leadEvents(), [start]);
    await button("Send enquiry").click();
    await page.getByRole("alert").getByText("Your answers are still here.").waitFor();
    assert.deepEqual(await leadEvents(), [start]);
    assert.equal(await page.locator('[name="email"]').inputValue(), "visitor@example.com");
    await button("Send enquiry").click();
    await page.getByRole("heading",{name:"Your enquiry was sent."}).waitFor();
    assert.deepEqual(await leadEvents(), [start, { ...attribution, event: "arka_enquiry_success", form_location: "contact" }]);
    assert.equal(await page.locator('[name="email"]').count(),0);
    await button("Send another enquiry").click();
    assert.equal(await page.locator('[name="type"]').inputValue(), "Not sure yet");
    assert.equal(await page.locator('[name="email"]').inputValue(), "");
    assert.deepEqual(writes, [base + "/api/enquiries", base + "/api/enquiries"]);
    assert.deepEqual(submissions[0], submissions[1]);
    assert.equal(submissions[1].email, "visitor@example.com");
    assert.equal(submissions[1].whatsapp, "");
    assert.equal(submissions[1].problem, "Build a small business website");
    assert.equal(submissions[1].type, "Not sure yet");
    assert.equal(submissions[1].budget, undefined);
    assert.deepEqual(errors.filter(e => !e.includes("502")), []);
    await page.evaluate(() => {
      document.addEventListener("click", event => {
        if (event.target.closest?.('a[href^="https://wa.me/"]')) event.preventDefault();
      });
    });
    await page.getByRole("link", {name:/WhatsApp \+91/}).first().click();
    assert.deepEqual(await leadEvents(), [
      start, { ...attribution, event: "arka_enquiry_success", form_location: "contact" },
      { ...attribution, event: "arka_whatsapp_click", link_location: "contact" },
    ]);
  } finally { await context.close(); }
});

test("first homepage visit is skippable and repeat visits do not load the film", async () => {
  const context = await createTestContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  try {
    const videos = [];
    page.on("request", req => { if (req.url().endsWith(".mp4")) videos.push(req.url()); });
    await page.goto(base + "/?utm_source=preview");
    await page.waitForFunction(() => document.querySelector(".film-dialog video")?.currentTime > 0);
    assert.ok(videos.some(url => url.endsWith("sunbirth-mobile.mp4")));
    await page.getByRole("button", { name: "Skip intro" }).click();
    await page.getByRole("heading", { level: 1 }).waitFor();
    assert.equal(new URL(page.url()).search, "?utm_source=preview");
    assert.equal(await page.evaluate(() => scrollY), 0);
    videos.length = 0;
    await page.reload({ waitUntil: "networkidle" });
    assert.equal(await page.locator(".film-dialog[open]").count(), 0);
    assert.equal(videos.length, 0);
  } finally { await context.close(); }
});

test("homepage anchors and reduced motion bypass the intro", async () => {
  const context = await createTestContext({});
  try {
    const page = await context.newPage();
    await page.goto(base + "/#work");
    assert.equal(await page.locator(".film-dialog[open]").count(), 0);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(base + "/?campaign=direct");
    await page.getByRole("heading", { level: 1 }).waitFor();
    assert.equal(await page.locator("video[src]").count(), 0);
  } finally { await context.close(); }
});

test("navigation, disclosures, project filters and responsive layouts", async () => {
  const context = await createTestContext({viewport:{width:1440,height:900}});
  const page = await context.newPage();
  try {
    await page.goto(base);
    await page.getByRole("button", { name: "Skip intro" }).waitFor();
    await page.keyboard.press("Escape");
    const nav = page.getByRole("navigation",{name:"Main",exact:true});
    await nav.locator("[aria-current]").waitFor();
    assert.equal(await nav.locator("[aria-current]").innerText(),"Home");
    assert.equal(await nav.locator("svg").count(),0);
    await nav.getByRole("link",{name:"Services"}).click();
    await page.waitForURL("**/services");
    await page.locator(".desktop-nav[data-lit]").waitFor();
    assert.equal(await nav.locator("[aria-current]").innerText(),"Services");
    await page.waitForFunction(() => {
      const nav = document.querySelector(".desktop-nav");
      const active = nav.querySelector("[aria-current]");
      const beam = getComputedStyle(nav, "::before");
      const centre = new DOMMatrix(beam.transform).m41 + parseFloat(beam.width) / 2;
      return Math.abs(centre - active.offsetLeft - active.offsetWidth / 2) < 1;
    });
    for (const summary of await page.locator(".service-row summary").all()) {
      await summary.focus();
      await page.keyboard.press("Enter");
      assert.equal(await summary.locator("..").getAttribute("open"),"");
    }
    await page.locator(".service-expanded a").first().click();
    await page.waitForURL("**/services/website-development");
    assert.equal(await nav.locator("[aria-current]").getAttribute("aria-current"),"location");
    await page.goto(base + "/#work");
    assert.deepEqual(await page.locator(".work-card h3").allTextContents(), [
      "Rraynex Pharmaceuticals", "StrangerLoop", "Elysian HITAM", "TEDxHITAM",
    ]);
    const projectCounts = {
      "All work": 4, "Website Development": 1, "Web Application": 1, "Event Platforms": 2,
    };
    for (const filter of await page.locator(".filter-button").all()) {
      await filter.click();
      assert.equal(await page.locator(".work-card").count(), projectCounts[await filter.innerText()]);
    }
    await page.getByRole("link", {name:/TEDxHITAM/}).click();
    await page.waitForURL("**/work/tedx-hitam");
    await page.goto(base);
    for (const summary of await page.locator(".principle summary").all()) {
      const open = await summary.locator("..").getAttribute("open");
      await summary.click();
      assert.notEqual(await summary.locator("..").getAttribute("open"),open);
    }
    for (const [selector, fragment] of [
      [".hero-scroll","#studio"], [".hero-actions .action--text","#work"],
      [".project-cta .action","#discovery"], [".hero-actions .action--primary","#discovery"],
    ]) {
      await page.locator(selector).click();
      await page.waitForURL(url => url.hash === fragment);
    }
    await checkAccessibility(page);
    for (const width of [320,390,650,768,880,881,1024,1440,1920]) {
      await page.setViewportSize({width,height:900});
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth), "Overflow at " + width);
    }
    await page.setViewportSize({width:390,height:844});
    const menu = page.getByRole("button",{name:"Open menu"});
    await menu.click(); await page.keyboard.press("Escape");
    assert.equal(await menu.getAttribute("aria-expanded"),"false");
    await menu.click();
    await page.getByRole("navigation",{name:"Mobile"}).getByRole("link",{name:"Contact",exact:true}).click();
    await page.waitForURL("**/contact");
  } finally {await context.close();}
});

test("server content and service links remain available without JavaScript", async () => {
  const context = await createTestContext({javaScriptEnabled:false});
  try {
    const page = await context.newPage();
    await page.goto(base);
    assert.equal(await page.getByRole("heading",{level:1}).innerText(),"Software Development Studio");
    assert.equal(await page.getByRole("button",{name:"Send enquiry",exact:true}).isDisabled(),true);
    await page.getByText("Enable JavaScript to send an enquiry through this form.").waitFor();
    await page.locator(".service-row summary").first().click();
    await page.locator(".service-expanded a").first().click();
    await page.waitForURL("**/services/website-development");
  } finally {await context.close();}
});

test("service topic links focus their answers on mobile without JavaScript", async () => {
  const context = await createTestContext({
    javaScriptEnabled: false, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce",
  });
  try {
    const page = await context.newPage();
    const service = base + "/services/web-application-development";
    await page.goto(service + "?from=topic-test");
    const topics = page.getByRole("navigation", { name: "On this page" });
    const links = topics.getByRole("link");
    assert.deepEqual(await links.evaluateAll(items => items.map(link => link.getAttribute("href"))), [
      "#startup-mvp", "#customer-portals", "#web-app-cost", "#api-integrations", "#event-booking",
    ]);
    await links.first().focus();
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute("href")), "#customer-portals");
    await page.keyboard.press("Enter");
    await page.waitForURL(url => url.hash === "#customer-portals");
    assert.equal(new URL(page.url()).hash, "#customer-portals");
    assert.equal(await page.evaluate(() => document.activeElement.id), "customer-portals");
    await links.first().tap();
    assert.equal(new URL(page.url()).hash, "#startup-mvp");
    await topics.getByRole("link", { name: "What Affects Web App Cost?" }).tap();
    assert.equal(new URL(page.url()).hash, "#web-app-cost");
    assert.ok(await page.locator("#web-app-cost").evaluate(heading => {
      const top = heading.getBoundingClientRect().top;
      return top >= document.querySelector(".site-header").getBoundingClientRect().bottom && top < innerHeight;
    }));
    await topics.getByRole("link", { name: "Event Ticketing and Seat Booking" }).tap();
    assert.equal(new URL(page.url()).hash, "#event-booking");
    assert.equal(await page.evaluate(() => document.activeElement.id), "event-booking");
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://arkaonline.live/services/web-application-development");
    assert.equal(await page.title(), "Custom Web Application Development | ARKA Technospace");
  } finally { await context.close(); }
});

test("all sitemap routes render HTML, unique metadata, working images and internal destinations", async () => {
  const context = await createTestContext({reducedMotion:"reduce"});
  const page = await context.newPage();
  try {
    const canonicalOrigin = "https://arkaonline.live";
    const robotsResponse = await page.request.get(base+"/robots.txt", { maxRedirects: 0 });
    assert.equal(robotsResponse.status(), 200);
    assert.match(robotsResponse.headers()["content-type"] ?? "", /^text\/plain(?:;|$)/i);
    const robots = await robotsResponse.text();
    const indexable = /^Allow: \/\s*$/m.test(robots);
    if (new URL(base).origin === canonicalOrigin || process.env.VERCEL_ENV === "production") {
      assert.ok(indexable, "Production robots.txt must allow crawling");
    }
    if (indexable) {
      assert.ok(robots.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`));
      assert.doesNotMatch(robots, /^Disallow: \/\s*$/m);
    } else {
      assert.match(robots, /^Disallow: \/\s*$/m);
      assert.doesNotMatch(robots, /^Sitemap:/m);
    }
    const sitemapResponse = await page.request.get(base+"/sitemap.xml", { maxRedirects: 0 });
    assert.equal(sitemapResponse.status(), 200);
    assert.match(sitemapResponse.headers()["content-type"] ?? "", /^(?:application|text)\/xml(?:;|$)/i);
    const xml = await sitemapResponse.text();
    assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
    const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => {
      const url = new URL(match[1]);
      assert.equal(url.origin, canonicalOrigin);
      return url.pathname;
    });
    assert.equal(new Set(paths).size, paths.length);
    assert.ok(paths.includes("/pricing") && paths.includes("/tools/project-cost-estimator"));
    assert.ok(paths.includes("/blog"));
    assert.equal(paths.filter(path => path.startsWith("/blog/")).length, 33);
    assert.ok(paths.includes("/blog/spreadsheet-to-web-app"));
    assert.ok(paths.includes("/blog/appointment-booking-website"));
    assert.ok(paths.includes("/blog/event-ticketing-requirements"));
    assert.ok(paths.includes("/blog/mvp-development-cost-india"));
    assert.ok(paths.includes("/blog/bilingual-website-development-dubai"));
    for (const slug of ["rraynex", "strangerloop", "elysian-hitam", "tedx-hitam"]) {
      assert.ok(paths.includes("/work/" + slug));
    }
    const destinations = new Set();
    const titles = new Set();
    const descriptions = new Set();
    const brief = {
      "/": ["ARKA Technospace | Software Development Studio", "Business Website Development", "Custom Web Applications", "Workflow Automation", "Selected Projects"],
      "/services/website-development": ["Business Website Development | ARKA Technospace", "New Websites and Redesigns", "What Affects Website Development Cost?", "CMS Handover and Content Ownership"],
      "/services/web-application-development": ["Custom Web Application Development | ARKA Technospace", "What Goes Into a Startup MVP?", "Customer Portals and Internal Dashboards", "What Affects Web App Cost?"],
      "/services/ai-automation": ["AI and Business Workflow Automation | ARKA Technospace", "Workflows We Can Automate", "When Does a Workflow Need AI?", "What Affects Automation Cost?"],
      "/services/ecommerce-development": ["E-commerce Website Development | ARKA Technospace", "Product Catalogues and Search", "Checkout and Payment Integration", "Stock and Order Management"],
    };
    for (const path of paths) {
      const response = await page.goto(base+path);
      assert.equal(response.status(),200,path);
      assert.equal(response.url(), new URL(path, base).href, path);
      if (indexable) {
        assert.doesNotMatch(response.headers()["x-robots-tag"] ?? "", /\b(noindex|nofollow|none)\b/i, path);
      }
      assert.match(await response.text(),/<h1[ >]/);
      assert.equal(await page.locator("h1").count(),1,path);
      assert.equal(await page.locator("head > title").count(),1,path);
      assert.equal(await page.locator('meta[name="description"]').count(),1,path);
      assert.equal(await page.locator('link[rel="canonical"]').count(),1,path);
      titles.add(await page.title());
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      assert.ok(description?.trim(),path);
      descriptions.add(description);
      const expectedUrl = new URL(path, canonicalOrigin).href;
      assert.equal(new URL(await page.locator('link[rel="canonical"]').getAttribute("href")).href, expectedUrl);
      assert.equal(new URL(await page.locator('meta[property="og:url"]').getAttribute("content")).href, expectedUrl);
      assert.equal(new URL(await page.locator('meta[property="og:image"]').getAttribute("content")).origin, canonicalOrigin);
      assert.equal(await page.locator('meta[name="robots"]').getAttribute("content"), indexable ? "index, follow" : "noindex, nofollow");
      assert.equal(await page.locator('meta[property="og:title"]').count(),1,path);
      if (brief[path]) {
        const [title, ...headings] = brief[path];
        assert.equal(await page.title(), title, path);
        for (const heading of headings) {
          assert.equal(await page.getByRole("heading", { level: 2, name: heading, exact: true }).count(), 1, path);
        }
        for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
          assert.equal(await page.locator(selector).getAttribute("content"), title, path);
        }
        for (const selector of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) {
          assert.equal(await page.locator(selector).getAttribute("content"), description, path);
        }
        assert.equal(await page.locator('meta[name="twitter:image"]').getAttribute("content"), await page.locator('meta[property="og:image"]').getAttribute("content"), path);
      }
      if (["website-development", "web-application-development", "ai-automation"].some(slug => path === "/services/" + slug)) {
        assert.equal(await page.getByRole("link", {name:"Request a consultation", exact:true}).getAttribute("href"), "/contact?service=" + path.split("/").at(-1) + "#discovery");
        assert.equal(await page.getByRole("heading", {name:"Common questions", exact:true}).count(), 1);
        assert.ok(await page.locator('main a[href^="/work/"]').count(), path);
      }
      const schema = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
        scripts.map(script => JSON.parse(script.textContent))
      );
      if (path === "/") {
        const organization = schema.find(item => item["@type"] === "Organization");
        const website = schema.find(item => item["@type"] === "WebSite");
        assert.equal(organization?.url, expectedUrl);
        assert.equal(website?.url, expectedUrl);
        assert.equal(website?.name, "ARKA Technospace");
        assert.equal(website?.publisher["@id"], organization?.["@id"]);
      }
      if (path.startsWith("/blog/")) {
        assert.equal(await page.locator('meta[property="og:type"]').getAttribute("content"), "article");
        assert.ok(schema.some(item => item["@type"] === "BlogPosting" && item.url === expectedUrl));
        assert.ok(schema.some(item => item["@type"] === "BreadcrumbList"));
        assert.ok(await page.locator("img.article-cover").getAttribute("alt"));
        assert.equal(await page.locator('main a[href="/contact#discovery"]').count(), 1);
      }
      for (const href of await page.locator('a[href]').evaluateAll(links=>links.map(a=>a.href))) {
        const url=new URL(href);
        if(url.origin===new URL(base).origin) destinations.add(url.pathname+url.hash);
      }
      for (const image of await page.locator("img").all()) {
        assert.notEqual(await image.getAttribute("alt"), null, path);
        await image.evaluate(async img=>{img.loading="eager"; await img.decode();});
      }
    }
    assert.equal(titles.size,paths.length);
    assert.equal(descriptions.size,paths.length);
    for (const destination of destinations) {
      const url=new URL(destination,base);
      assert.ok(paths.includes(url.pathname),"Unlisted link "+destination);
      if(url.hash) {
        await page.goto(url.href);
        assert.ok(await page.locator(url.hash).count(),"Missing fragment "+destination);
      }
    }
    for (const slug of ["forma", "signal", "monograph", "relay", "missing-project"]) {
      assert.equal((await page.request.get(base+"/work/"+slug)).status(),404);
    }
    assert.equal((await page.request.get(base+"/services/missing-service")).status(),404);
    assert.equal((await page.request.get(base+"/blog/missing-article")).status(),404);
  } finally {await context.close();}
});

test("mobile estimate is keyboard operable, private and reusable in the quote form", async () => {
  const context = await createTestContext({ viewport: { width: 375, height: 812 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  try {
    await page.goto(base + "/pricing");
    await page.waitForFunction(() => window.dataLayer?.some(e => e.event === "arka_pricing_view"));
    await page.getByRole("link", { name: "Build a project estimate" }).click();
    await page.getByRole("combobox", { name: "Project type" }).selectOption("Web application");
    await page.getByLabel("Distinct page or screen layouts").fill("4");
    await page.getByLabel("Online payments").press("Space");
    await page.getByRole("button", { name: "Review scope" }).press("Enter");
    await page.waitForFunction(() => document.activeElement?.id === "estimate-result");
    const summary = page.getByRole("region", { name: "Estimate summary" });
    assert.match(await summary.innerText(), /Payment processing fees/);
    assert.ok(!page.url().includes("?"));
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await checkAccessibility(page);
    await page.getByRole("link", { name: "Request a detailed quote" }).click();
    assert.equal(await page.locator('.brief-panel [name="type"]').inputValue(), "Web application");
    assert.match(await page.locator('[name="problem"]').inputValue(), /4 layouts.*Online payments/);
    await page.locator('[name="fullName"]').fill("Test Visitor");
    const events = await page.evaluate(() => window.dataLayer.filter(x => x.event?.startsWith("arka_")));
    assert.deepEqual(events.map(e => e.event), ["arka_pricing_view", "arka_calculator_start", "arka_calculator_complete", "arka_quote_start"]);
    assert.ok(events.every(e => e.landing_path === "/pricing"));
    assert.doesNotMatch(JSON.stringify(events), /payments|layouts|application/i);
  } finally { await context.close(); }
});

test("consultation carries only a known service and preserves the original landing", async () => {
  const context = await createTestContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  try {
    await page.goto(base + "/services/web-application-development?contact=private", { referer: "https://www.google.com/" });
    await page.waitForFunction(() => window.dataLayer?.some(e => e.event === "arka_service_view"));
    await page.getByRole("link", {name:"Request a consultation", exact:true}).click();
    await page.waitForFunction(() => document.querySelector('select[name="type"]')?.value === "Web application");
    await page.locator('[name="fullName"]').fill("Test Visitor");
    const event = await page.evaluate(() => window.dataLayer.find(e => e.event === "arka_quote_start"));
    assert.deepEqual(event, { event: "arka_quote_start", form_location: "contact", landing_path: "/services/web-application-development", referral_group: "search-referrer" });
  } finally { await context.close(); }
});
