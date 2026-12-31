import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "../src/app/api/contact/route";

test("correction requires a provider receipt, with transport fully mocked", async (t) => {
  const previous = process.env.RESEND_API_KEY;
  process.env.RESEND_API_KEY = "test-only";
  t.after(() => {
    if (previous === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = previous;
  });
  let receipt = false;
  const mock = t.mock.method(
    globalThis,
    "fetch",
    async (url: string, init: RequestInit) => {
      assert.equal(url, "https://api.resend.com/emails");
      assert.equal(JSON.parse(String(init.body)).subject, "EA · Correction");
      return Response.json(receipt ? { id: "fixture" } : {});
    },
  );
  const submit = () =>
    POST(
      new Request("https://example.test/api/contact", {
        method: "POST",
        headers: {
          origin: "https://example.test",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          name: "Test",
          topic: "Correction",
          email: "test@example.test",
          message: "Opening hours changed.",
          id: crypto.randomUUID(),
        }),
      }),
    );
  assert.equal((await submit()).status, 502);
  receipt = true;
  assert.equal((await submit()).status, 200);
  assert.equal(mock.mock.callCount(), 2);
});
