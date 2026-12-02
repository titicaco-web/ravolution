import { test } from "node:test";
import assert from "node:assert/strict";
import { invoiceSubscriptionMeta, isRenewal } from "./payment-events.server.ts";

test("only subscription_cycle invoices count as renewals", () => {
  assert.equal(isRenewal({ billing_reason: "subscription_cycle" }), true);
  assert.equal(isRenewal({ billing_reason: "subscription_create" }), false);
});

test("reads programme metadata from the invoice parent", () => {
  const r = invoiceSubscriptionMeta({ parent: { subscription_details: { subscription: "sub_1", metadata: { programme: "classofunicorns" } } } });
  assert.equal(r.subscription, "sub_1");
  assert.equal(r.meta["programme"], "classofunicorns");
});
