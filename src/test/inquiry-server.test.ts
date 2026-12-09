import { afterEach, describe, expect, it, vi } from "vitest";
import server from "../server";

const originalApiKey = process.env.RESEND_API_KEY;
const originalFromEmail = process.env.INQUIRY_FROM_EMAIL;
const originalToEmail = process.env.TO_EMAIL;

afterEach(() => {
  if (originalApiKey === undefined) {
    delete process.env.RESEND_API_KEY;
  } else {
    process.env.RESEND_API_KEY = originalApiKey;
  }
  if (originalFromEmail === undefined) {
    delete process.env.INQUIRY_FROM_EMAIL;
  } else {
    process.env.INQUIRY_FROM_EMAIL = originalFromEmail;
  }
  if (originalToEmail === undefined) {
    delete process.env.TO_EMAIL;
  } else {
    process.env.TO_EMAIL = originalToEmail;
  }
  vi.unstubAllGlobals();
});

describe("Local inquiry delivery configuration", () => {
  it("uses server process variables when Cloudflare bindings are unavailable", async () => {
    process.env.RESEND_API_KEY = "re_test_local_only";
    process.env.INQUIRY_FROM_EMAIL = "test@example.com";
    process.env.TO_EMAIL = "berrydoxies@gmail.com";
    const resendFetch = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response('{"id":"test-email"}', { status: 200 }));
    vi.stubGlobal("fetch", resendFetch);

    const response = await server.fetch(
      new Request("http://localhost/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "Test Adopter",
          email: "adopter@example.com",
          country: "Canada",
          city: "Toronto",
          puppy: "Teddy",
          message: "Testing local inquiry delivery configuration.",
        }),
      }),
      {},
      {},
    );

    expect(response.status).toBe(200);
    const [url, options] = resendFetch.mock.calls[0] ?? [];
    expect(url).toBe("https://api.resend.com/emails");
    expect(new Headers(options?.headers).get("authorization")).toBe("Bearer re_test_local_only");
    const emailPayload = JSON.parse(String(options?.body)) as { to?: string[] };
    expect(emailPayload.to).toEqual(["berrydoxies@gmail.com"]);
  });

  it("explains Resend test-sender recipient restrictions without exposing provider errors", async () => {
    process.env.RESEND_API_KEY = "re_test_local_only";
    process.env.INQUIRY_FROM_EMAIL = "onboarding@resend.dev";
    const resendFetch = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response('{"message":"Forbidden"}', { status: 403 }));
    vi.stubGlobal("fetch", resendFetch);

    const response = await server.fetch(
      new Request("http://localhost/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "Test Adopter",
          email: "adopter@example.com",
          country: "Canada",
          city: "Toronto",
          puppy: "Teddy",
          message: "Testing local inquiry delivery configuration.",
        }),
      }),
      {},
      {},
    );

    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toMatchObject({
      error: expect.stringContaining("TO_EMAIL must match the verified email"),
    });
  });
});
