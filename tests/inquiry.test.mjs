import assert from "node:assert/strict";
import test from "node:test";
import { inquiryEmail, submitInquiry } from "../lib/inquiry.mjs";

function inquiry() {
  const data = new FormData();
  data.set("Name", "Test couple & family");
  data.set("email", "couple@example.com");
  data.set("Service", "Event Services");
  data.set("Wedding or event details", "A celebration with café lights\nPlease call first.");
  data.set("_honey", "");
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
  assert.doesNotMatch(draft.searchParams.get("body"), /_honey/);
});

test("rejects provider outages and unsuccessful responses without changing form values", async () => {
  const data = inquiry();
  const before = [...data.entries()];
  for (const response of [new Response("Connection timed out", { status: 522 }), Response.json({ success: false }), new Response("<html>Activate email</html>")]) {
    await assert.rejects(submitInquiry(data, "owner@example.com", async () => response));
    assert.deepEqual([...data.entries()], before);
  }
});

test("only accepts explicit provider confirmation and uses the AJAX endpoint", async () => {
  await submitInquiry(inquiry(), "owner@example.com", async (url, options) => {
    assert.equal(url, "https://formsubmit.co/ajax/owner@example.com");
    assert.equal(options.method, "POST");
    assert.equal(JSON.parse(options.body).email, "couple@example.com");
    return Response.json({ success: "true" });
  });
});

test("stops waiting for an unavailable provider", async () => {
  await assert.rejects(submitInquiry(inquiry(), "owner@example.com", async (_, { signal }) =>
    new Promise((_, reject) => signal.addEventListener("abort", () => reject(new Error("Timed out")), { once: true })), 5), /Timed out/);
});

test("blocks the honeypot without contacting the provider", async () => {
  const data = inquiry();
  data.set("_honey", "spam");
  await assert.rejects(submitInquiry(data, "owner@example.com", async () => assert.fail("Must not send")));
});
