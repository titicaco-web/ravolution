import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { COU_AI_INCLUDED, COU_MONTHLY, COU_PLANS, couLineItems } from "./cou-pricing";

describe("ClassOfUnicorns cost models", () => {
  test("starting fee depends on the equity share", () => {
    assert.deepEqual(COU_PLANS.map((p) => [p.share, p.start]), [
      [10, 39000],
      [5, 89000],
      [0, 149000],
    ]);
  });

  test("every model pays 14,900 SEK a month including 4,900 SEK AI operations", () => {
    assert.equal(COU_MONTHLY, 14900);
    assert.equal(COU_AI_INCLUDED, 4900);
  });

  test("checkout charges the plan's starting fee plus the monthly membership", () => {
    assert.deepEqual(couLineItems("share5"), ["cou_start_5_once", "cou_monthly_sek"]);
    assert.throws(() => couLineItems("share50"));
  });
});
