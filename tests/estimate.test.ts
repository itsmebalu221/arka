import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate, options, type Feature } from "../src/features/project-discovery/estimate";
import { allowEnquiry } from "../src/features/project-discovery/limit";

test("scope is ungated and prices stay private without approval", () => {
  const result = estimate("Website", 3, ["payments","payments","roles"]);
  assert.equal(result.range, null);
  assert.equal(result.recurring.length, 3);
  assert.match(result.summary, /3 layouts/);
});

test("synthetic rate fixture adds extra layouts and each feature once", () => {
  const pair = [10, 20] as const;
  const features = Object.fromEntries(Object.keys(options).map(key => [key, pair])) as Record<Feature, typeof pair>;
  const result = estimate("Website", 3, ["roles", "roles"], {
    currency: "USD", features, additionalLayout: pair,
    base: { Website: pair, "E-commerce": pair, "Web application": pair, "AI automation": pair },
  });
  assert.match(result.range!, /40\.00.*80\.00/);
});

test("enquiry throttling isolates callers and recovers after a minute", () => {
  for (let i = 0; i < 5; i++) assert.ok(allowEnquiry("one", 100));
  assert.equal(allowEnquiry("one", 500), false);
  assert.ok(allowEnquiry("two", 500));
  assert.ok(allowEnquiry("one", 60100));
});
