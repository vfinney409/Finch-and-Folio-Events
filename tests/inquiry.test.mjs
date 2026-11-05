import assert from "node:assert/strict";
import test from "node:test";
import { INQUIRY_ENDPOINT, inquiryEmail, submitInquiry } from "../lib/inquiry.mjs";

function inquiry() {
  const data = new FormData();
  data.set("Name", "Test couple & family");
  data.set("email", "couple@example.com");
  data.set("Service", "Event Services");
  data.set("Wedding or event details", "A celebration with café lights\nPlease call first.");
  data.set("subject", "New Finch and Folio Events inquiry");
  data.set("_gotcha", "");
  return data;
}

test("keeps all entered details in a correctly encoded email fallback", () => {
  const draft = new URL(inquiryEmail(inquiry(), "owner@example.com", "Wedding & event inquiry"));
  assert.equal(draft.pathname, "owner@example.com");
  assert.equal(draft.searchParams.get("subject"), "Wedding & event inquiry");
  assert.match(draft.searchParams.get("body"), /Name: Test couple & family/);
  assert.match(draft.searchParams.get("body"), /email: couple@example.com/);
  assert.match(draft.searchParams.get("body"), /Service: Event Services/);
  assert.match(draft.searchParams.get("body"), /café lights\nPlease call first\./);
  assert.doesNotMatch(draft.searchParams.get("body"), /_gotcha/);
});

test("rejects provider outages and unsuccessful responses without changing form values", async () => {
  const data = inquiry();
  const before = [...data.entries()];
  for (const response of [new Response("Connection timed out", { status: 522 }), Response.json({ errors: [{ message: "Please verify your email" }] }), Response.json({ error: "Invalid form", next: "/thanks" }), Response.json({ success: "true" }), Response.json(null), new Response("<html>Activate email</html>")]) {
    await assert.rejects(submitInquiry(data, async () => response));
    assert.deepEqual([...data.entries()], before);
  }
});

test("uses the exact supplied Formspree endpoint and recognizes its success response", async () => {
  assert.equal(INQUIRY_ENDPOINT, "https://formspree.io/f/xzeewjro");
  await submitInquiry(inquiry(), async (url, options) => {
    assert.equal(url, INQUIRY_ENDPOINT);
    assert.equal(options.method, "POST");
    assert.equal(options.headers.Accept, "application/json");
    const body = JSON.parse(options.body);
    assert.equal(body.email, "couple@example.com");
    assert.equal(body.subject, "New Finch and Folio Events inquiry");
    assert.equal(body.Service, "Event Services");
    assert.equal(body._gotcha, "");
    assert.ok(body["Wedding or event details"]);
    assert.equal(body._honey, undefined);
    return Response.json({ next: "https://formspree.io/thanks", ok: true });
  });
});

test("stops waiting for an unavailable provider", async () => {
  await assert.rejects(submitInquiry(inquiry(), async (_, { signal }) =>
    new Promise((_, reject) => signal.addEventListener("abort", () => reject(new Error("Timed out")), { once: true })), 5), /Timed out/);
});

test("blocks the honeypot without contacting the provider", async () => {
  const data = inquiry();
  data.set("_gotcha", "spam");
  await assert.rejects(submitInquiry(data, async () => assert.fail("Must not send")));
});
