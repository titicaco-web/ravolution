import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { schoolApplicationPayload, storeSchoolApplication } from "./school-applications.server";

describe("ClassOfUnicorns applications to TheCreator", () => {
  test("trims fields and drops non-https links", () => {
    assert.deepEqual(schoolApplicationPayload({ name: " Ann ", email: " a@b.se ", idea: " x ", link: "http://x.se" }), { _name: "Ann", _email: "a@b.se", _idea: "x", _link: null, _kind: "application" });
    assert.equal(schoolApplicationPayload({ name: "A", email: "a@b.se", idea: "x", link: "https://deck.example" })._link, "https://deck.example");
  });
  test("calls only the public submit RPC and returns the id", async () => {
    let url = "";
    const fake = (async (u: string) => { url = u; return new Response(JSON.stringify("id-1"), { status: 200 }); }) as unknown as typeof fetch;
    assert.equal(await storeSchoolApplication({ name: "A", email: "a@b.se", idea: "x" }, fake), "id-1");
    assert.match(url, /\/rest\/v1\/rpc\/school_application_submit$/);
  });
  test("reports throttling clearly", async () => {
    const fake = (async () => new Response('{"message":"Too many applications, try again later"}', { status: 400 })) as unknown as typeof fetch;
    await assert.rejects(storeSchoolApplication({ name: "A", email: "a@b.se", idea: "x" }, fake), /Too many applications/);
  });
});
