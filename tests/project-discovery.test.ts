import assert from "node:assert/strict";
import { test } from "node:test";
import { briefSchema } from "../src/features/project-discovery/brief-schema";
import { budgets, emptyDraft, timelines, types } from "../src/features/project-discovery/brief";
import { POST } from "../src/app/api/enquiries/route";

const sample = {
  type: types[0], problem: "Coordinate appointments", features: "Weekly availability and reminders", audience: "Clinic staff",
  budget: budgets[1], release: "MVP", start: "New development", existing: "", timeline: timelines[0],
  fullName: "Sample Visitor", email: "sample@example.com", whatsapp: "+91 98765 43210", company: "",
};

for (const type of types) {
  test(`accepts a complete ${type} brief`, () => assert.equal(briefSchema.parse({...sample, type}).type, type));
}
test("only name, email and project details are needed", () => {
  assert.equal(briefSchema.safeParse(emptyDraft).success, false);
  const minimal = briefSchema.parse({ fullName: sample.fullName, email: sample.email, problem: sample.problem });
  assert.equal(minimal.type, "Not sure yet");
  assert.equal(minimal.whatsapp, undefined);
  assert.equal(briefSchema.safeParse({ ...minimal, whatsapp: "" }).success, true);
});
test("legacy submissions keep their project context", () => {
  const existing = {...sample, start: "Existing project", existing: " "};
  assert.equal(briefSchema.safeParse(existing).success, false);
  assert.equal(briefSchema.parse({...existing, existing: " Current CMS "}).existing, "Current CMS");
  assert.equal(briefSchema.parse({...sample, existing: "previous answer"}).existing, "");
});
test("reports invalid contact details even when the phone is optional", () => {
  const result = briefSchema.safeParse({...sample, fullName:" ", email:"bad", whatsapp:"xyz"});
  assert.ok(!result.success);
  assert.deepEqual(result.error.issues.map(issue => issue.path[0]), ["fullName","email","whatsapp"]);
  assert.equal(briefSchema.safeParse(sample).success, true);
});
test("the enquiry endpoint validates and forwards normalized project and contact fields", async (t) => {
  const payloads: Record<string, string>[] = [];
  const send = t.mock.method(globalThis, "fetch", async (url: string, options: RequestInit) => {
    assert.equal(url, "https://formspree.io/f/xqpbekqy");
    assert.equal(options.method, "POST");
    payloads.push(JSON.parse(String(options.body)));
    return Response.json({ ok: true });
  });
  const request = (data: object, origin = "https://arka.example") => new Request("https://arka.example/api/enquiries", {
    method: "POST",
    headers: { "content-type": "application/json", origin },
    body: JSON.stringify(data),
  });
  assert.equal((await POST(request({...sample, whatsapp:"1"}))).status, 422);
  assert.equal((await POST(request({...sample, _gotcha:"bot"}))).status, 400);
  assert.equal((await POST(request({...sample, problem:"a".repeat(20_000)}))).status, 413);
  assert.equal((await POST(request(sample, "https://other.example"))).status, 403);
  assert.equal(send.mock.callCount(), 0);
  assert.deepEqual(await (await POST(request({...sample, fullName:" Sample Visitor "}))).json(), { ok:true });
  assert.equal(send.mock.callCount(), 1);
  assert.equal(payloads[0].fullName, "Sample Visitor");
  assert.equal(payloads[0].email, sample.email);
  assert.equal(payloads[0].whatsapp, sample.whatsapp);
  assert.equal(payloads[0].problem, sample.problem);
  assert.equal(payloads[0].features, sample.features);
  const minimal = { fullName: sample.fullName, email: sample.email, problem: sample.problem };
  assert.deepEqual(await (await POST(request(minimal))).json(), { ok:true });
  assert.equal(send.mock.callCount(), 2);
  assert.deepEqual(payloads[1], { ...minimal, type: "Not sure yet", _subject: "New ARKA project enquiry" });
});

test("upstream failures are never confirmed as sent", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ error: "Too many requests" }, { status: 429 }));
  const response = await POST(new Request("https://arka.example/api/enquiries", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(sample),
  }));
  assert.equal(response.status, 429);
  assert.equal((await response.json()).ok, undefined);
});
