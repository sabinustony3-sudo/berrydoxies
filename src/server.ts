import "./lib/error-capture";

import { site } from "./config/site";
import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { formatInquiryEmailBody, validateInquiry, type Inquiry } from "./lib/inquiry";
import { pups } from "./lib/pups";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

const maxInquiryBodyLength = 16_384;
const inquiryFieldLimits = {
  name: 120,
  email: 254,
  phone: 40,
  country: 100,
  city: 100,
  puppy: 100,
  message: 3000,
} satisfies Record<keyof Inquiry, number>;

function jsonResponse(status: number, payload: Record<string, unknown>, headers?: HeadersInit) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...headers,
    },
  });
}

function readStringBinding(env: unknown, key: string): string | undefined {
  if (typeof env === "object" && env !== null) {
    const value = Reflect.get(env, key);
    if (typeof value === "string") {
      const trimmedValue = value.trim();
      if (trimmedValue) return trimmedValue;
    }
  }

  return undefined;
}

function readCloudflareEnv(request: Request): unknown {
  const runtime = Reflect.get(request, "runtime");
  if (typeof runtime !== "object" || runtime === null) return undefined;

  const cloudflare = Reflect.get(runtime, "cloudflare");
  if (typeof cloudflare !== "object" || cloudflare === null) return undefined;

  return Reflect.get(cloudflare, "env");
}

function readEnvProperty(container: unknown): unknown {
  if (typeof container !== "object" || container === null) return undefined;
  return Reflect.get(container, "env");
}

function readCloudflareEnvFromContainer(container: unknown): unknown {
  if (typeof container !== "object" || container === null) return undefined;

  const cloudflare = Reflect.get(container, "cloudflare");
  if (typeof cloudflare !== "object" || cloudflare === null) return undefined;

  return Reflect.get(cloudflare, "env");
}

function readProcessEnv(): unknown {
  const processObject = Reflect.get(globalThis, "process");
  if (typeof processObject !== "object" || processObject === null) return undefined;
  return Reflect.get(processObject, "env");
}

async function readCloudflareWorkersEnv(): Promise<unknown> {
  try {
    const cloudflareWorkersSpecifier = "cloudflare:workers";
    const workersModule = await import(cloudflareWorkersSpecifier);
    return Reflect.get(workersModule, "env");
  } catch {
    return undefined;
  }
}

const inquiryEnvSourceKeys = ["RESEND_API_KEY", "INQUIRY_FROM_EMAIL", "TO_EMAIL"] as const;

async function resolveInquiryEnv(request: Request, env: unknown, ctx: unknown) {
  const sources = [
    { label: "env", value: env },
    { label: "request.runtime.cloudflare.env", value: readCloudflareEnv(request) },
    { label: "ctx.cloudflare.env", value: readCloudflareEnvFromContainer(ctx) },
    { label: "ctx.env", value: readEnvProperty(ctx) },
    {
      label: "globalThis.cloudflare.env",
      value: readCloudflareEnvFromContainer(globalThis),
    },
    { label: "globalThis.env", value: readEnvProperty(globalThis) },
    {
      label: "cloudflare:workers.env",
      value: await readCloudflareWorkersEnv(),
    },
    { label: "process.env", value: readProcessEnv() },
  ];

  const resolveKey = (key: (typeof inquiryEnvSourceKeys)[number]): string | undefined => {
    for (const source of sources) {
      const value = readStringBinding(source.value, key);
      if (value) return value;
    }
    return undefined;
  };

  return {
    apiKey: resolveKey("RESEND_API_KEY"),
    from: resolveKey("INQUIRY_FROM_EMAIL"),
    recipient: resolveKey("TO_EMAIL") || site.email,
    checkedSources: sources.map((source) => source.label),
    checkedSourceKeys: [...inquiryEnvSourceKeys],
  };
}

function readStringField(body: Record<string, unknown>, key: keyof Inquiry): string {
  const value = body[key];
  return typeof value === "string" ? value : "";
}

async function handleInquiryRequest(
  request: Request,
  env: unknown,
  ctx: unknown,
): Promise<Response> {
  if (request.method !== "POST") {
    return jsonResponse(405, { error: "Use POST to submit an inquiry." }, { allow: "POST" });
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return jsonResponse(415, { error: "Submit the inquiry as JSON." });
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > maxInquiryBodyLength) {
    return jsonResponse(413, { error: "The inquiry is too long." });
  }

  const rawBody = await request.text();
  if (rawBody.length > maxInquiryBodyLength) {
    return jsonResponse(413, { error: "The inquiry is too long." });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return jsonResponse(400, { error: "The inquiry data is invalid." });
  }
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return jsonResponse(400, { error: "The inquiry data is invalid." });
  }

  const body = payload as Record<string, unknown>;
  const inquiry: Inquiry = {
    name: readStringField(body, "name"),
    email: readStringField(body, "email"),
    phone: readStringField(body, "phone"),
    country: readStringField(body, "country"),
    city: readStringField(body, "city"),
    puppy: readStringField(body, "puppy"),
    message: readStringField(body, "message"),
  };
  if (
    Object.entries(inquiryFieldLimits).some(([field, limit]) => {
      const value = inquiry[field as keyof Inquiry];
      return value.length > limit;
    })
  ) {
    return jsonResponse(400, { error: "One or more inquiry fields are too long." });
  }

  const errors = validateInquiry(inquiry);
  if (Object.keys(errors).length > 0) {
    return jsonResponse(400, { error: "Please check the required inquiry fields.", errors });
  }

  const selectedPuppy = pups.find((pup) => pup.name === inquiry.puppy.trim());
  if (inquiry.puppy.trim() && !selectedPuppy) {
    return jsonResponse(400, { error: "Choose a puppy from the available list." });
  }

  const resolvedEnv = await resolveInquiryEnv(request, env, ctx);
  const apiKey = resolvedEnv.apiKey;
  const from = resolvedEnv.from;
  const recipient = resolvedEnv.recipient;
  if (!apiKey || !from) {
    console.error("Inquiry email configuration is incomplete", {
      hasApiKey: Boolean(apiKey),
      hasFrom: Boolean(from),
      sourceKeys: resolvedEnv.checkedSourceKeys,
      checkedSources: resolvedEnv.checkedSources,
    });
    const missing = [
      ...(!apiKey ? ["RESEND_API_KEY"] : []),
      ...(!from ? ["INQUIRY_FROM_EMAIL"] : []),
    ];
    return jsonResponse(503, {
      error: "Email delivery is not configured. Please try again later.",
      missing,
    });
  }

  const puppyDetails = selectedPuppy
    ? `\n\nPuppy details:\n- ${selectedPuppy.sex}, ${selectedPuppy.weeks} weeks, ${selectedPuppy.coatLabel}\n- Listed price: ${selectedPuppy.fee === null ? "Please ask" : `$${selectedPuppy.fee.toLocaleString("en-US")}`}`
    : "";
  const email = {
    from,
    to: [recipient],
    reply_to: inquiry.email.trim(),
    subject: `New puppy inquiry: ${selectedPuppy?.name ?? "General inquiry"}`,
    text: `${formatInquiryEmailBody(inquiry)}${puppyDetails}`,
  };

  let providerResponse: Response;
  try {
    providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(email),
    });
  } catch (error) {
    console.error("Email provider request failed", error);
    return jsonResponse(502, { error: "The email service is temporarily unavailable." });
  }

  if (!providerResponse.ok) {
    const resendErrorText = await providerResponse.text().catch(() => "");
    console.error("Email provider rejected an inquiry", providerResponse.status, resendErrorText);
    const resendDetails = {
      resendStatus: providerResponse.status,
      ...(resendErrorText ? { resendError: resendErrorText.slice(0, 300) } : {}),
    };
    if (providerResponse.status === 403) {
      return jsonResponse(502, {
        error:
          "Resend rejected the sender or recipient. With onboarding@resend.dev, TO_EMAIL must match the verified email on your Resend account; otherwise, verify a sender domain in Resend.",
        ...resendDetails,
      });
    }
    return jsonResponse(502, {
      error: "The inquiry could not be sent. Please try again later.",
      ...resendDetails,
    });
  }

  return jsonResponse(200, { message: "Your inquiry was sent successfully." });
}

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      if (new URL(request.url).pathname === "/api/inquiries") {
        return await handleInquiryRequest(request, env, ctx);
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
