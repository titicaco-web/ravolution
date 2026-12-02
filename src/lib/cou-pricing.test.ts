import { describe, expect, test } from "vitest";
import { COU_AI_INCLUDED, COU_MONTHLY, COU_PLANS, couLineItems } from "./cou-pricing";

describe("ClassOfUnicorns cost models", () => {
  test("starting fee depends on the equity share", () => {
    expect(COU_PLANS.map((p) => [p.share, p.start])).toEqual([
      [10, 39000],
      [5, 89000],
      [0, 149000],
    ]);
  });

  test("every model pays 14,900 SEK a month including 4,900 SEK AI operations", () => {
    expect(COU_MONTHLY).toBe(14900);
    expect(COU_AI_INCLUDED).toBe(4900);
  });

  test("checkout charges the plan's starting fee plus the monthly membership", () => {
    expect(couLineItems("share5")).toEqual(["cou_start_5_once", "cou_monthly_sek"]);
    expect(() => couLineItems("share50")).toThrow();
  });
});
