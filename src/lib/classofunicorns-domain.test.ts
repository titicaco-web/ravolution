import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { classOfUnicornsRedirect, COU_BETA_TARGET } from "./classofunicorns-domain";

describe("ClassOfUnicorns beta domain", () => {
  test("sends classofunicorns.com and www to the beta page with a temporary redirect", () => {
    for (const host of ["classofunicorns.com", "WWW.ClassOfUnicorns.com:443"]) {
      const r = classOfUnicornsRedirect(new Request("https://x/any/path", { headers: { "x-forwarded-host": host } }));
      assert.equal(r?.status, 302);
      assert.equal(r?.headers.get("location"), COU_BETA_TARGET);
    }
  });
  test("leaves ravolution.se and look-alike hosts alone", () => {
    for (const host of ["ravolution.se", "classofunicorns.com.evil.example", "evilclassofunicorns.com"]) {
      assert.equal(classOfUnicornsRedirect(new Request("https://x/", { headers: { "x-forwarded-host": host } })), null);
    }
  });
});
