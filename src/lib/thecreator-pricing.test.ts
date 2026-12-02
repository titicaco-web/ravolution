import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { OFFER_BY_MODEL_INDEX, THECREATOR_OFFERS } from "./thecreator-pricing";

describe("TheCreator online offers", () => {
  test("Discovery sprint is a one-time 39,000 SEK payment", () => {
    assert.equal(THECREATOR_OFFERS.discovery.amount, 39000);
    assert.equal(THECREATOR_OFFERS.discovery.recurring, false);
  });
  test("Pro is 14,900 SEK per month", () => {
    assert.equal(THECREATOR_OFFERS.pro.amount, 14900);
    assert.equal(THECREATOR_OFFERS.pro.recurring, true);
  });
  test("the venture partnership cannot be bought online", () => {
    assert.equal(OFFER_BY_MODEL_INDEX[2], null);
  });
});
