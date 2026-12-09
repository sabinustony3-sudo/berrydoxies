import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pups, type Pup } from "@/lib/pups";
import { normalizePhoneDigits, validateInquiry, type Inquiry } from "@/lib/inquiry";
import { defaultPhoneCountryCode, phoneCountries } from "@/data/phone-countries";

type ResponsePayload = {
  error?: unknown;
  message?: unknown;
};

function responseMessage(payload: unknown, key: keyof ResponsePayload): string | undefined {
  if (typeof payload !== "object" || payload === null) return undefined;
  const value = Reflect.get(payload, key);
  return typeof value === "string" ? value : undefined;
}

function emptyInquiry(puppy = ""): Inquiry {
  return {
    name: "",
    email: "",
    phone: "",
    country: "",
    city: "",
    puppy,
    message: "",
  };
}

export function InquiryForm({ puppy }: { puppy?: Pup }) {
  const [values, setValues] = useState<Inquiry>(() => emptyInquiry(puppy?.name ?? ""));
  const [phoneCountryCode, setPhoneCountryCode] = useState(defaultPhoneCountryCode);
  const [errors, setErrors] = useState<Partial<Record<keyof Inquiry, string>>>({});
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState<"success" | "error">("success");
  const [submitting, setSubmitting] = useState(false);

  function field(key: keyof Inquiry, value: string) {
    setValues((old) => ({ ...old, [key]: value }));
    setErrors((old) => ({ ...old, [key]: undefined }));
    setFeedback("");
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const dialCode =
      phoneCountries.find((country) => country.code === phoneCountryCode)?.dialCode ?? "+1";
    const phone = values.phone ? `${dialCode}${values.phone}` : "";
    const next = validateInquiry({ ...values, phone });
    setErrors(next);
    setFeedback("");
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, phone, puppy: puppy?.name ?? values.puppy }),
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        setFeedbackType("error");
        setFeedback(
          responseMessage(payload, "error") ??
            "We couldn't send your inquiry. Please try again later.",
        );
        return;
      }

      setFeedbackType("success");
      setFeedback(responseMessage(payload, "message") ?? "Your inquiry was sent successfully.");
      setValues(emptyInquiry(puppy?.name ?? ""));
      setErrors({});
    } catch (error) {
      console.error("Puppy inquiry submission failed", error);
      setFeedbackType("error");
      setFeedback("We couldn't send your inquiry. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="inquiry-form" onSubmit={submit} noValidate>
      <div className="form-grid">
        {(["name", "email"] as const).map((key) => (
          <label key={key}>
            {key === "name" ? "Your name *" : "Email address *"}
            <input
              autoComplete={key === "name" ? "name" : "email"}
              type={key === "email" ? "email" : "text"}
              maxLength={key === "name" ? 120 : 254}
              required
              value={values[key]}
              onChange={(e) => field(key, e.target.value)}
              aria-invalid={Boolean(errors[key])}
              aria-describedby={errors[key] ? `error-${key}` : undefined}
            />
            {errors[key] ? (
              <span id={`error-${key}`} className="field-error">
                {errors[key]}
              </span>
            ) : null}
          </label>
        ))}
        <div className="phone-number-field">
          <label htmlFor="phone-number">Phone number (optional)</label>
          <div className="phone-number-controls">
            <select
              aria-label="Phone country code"
              autoComplete="tel-country-code"
              value={phoneCountryCode}
              onChange={(e) => {
                const nextCountryCode = e.target.value;
                const nextDialCode =
                  phoneCountries.find((country) => country.code === nextCountryCode)?.dialCode ??
                  "+1";
                setPhoneCountryCode(nextCountryCode);
                field("phone", values.phone.slice(0, 15 - nextDialCode.length + 1));
              }}
            >
              {phoneCountries.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.flag} {country.dialCode} {country.name}
                </option>
              ))}
            </select>
            <input
              id="phone-number"
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="tel-national"
              maxLength={
                15 -
                (phoneCountries.find((country) => country.code === phoneCountryCode)?.dialCode
                  .length ?? 2) +
                1
              }
              value={values.phone}
              onChange={(e) => {
                const dialCode =
                  phoneCountries.find((country) => country.code === phoneCountryCode)?.dialCode ??
                  "+1";
                field("phone", normalizePhoneDigits(e.target.value, 15 - dialCode.length + 1));
              }}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "error-phone" : undefined}
            />
          </div>
          {errors.phone ? (
            <span id="error-phone" className="field-error">
              {errors.phone}
            </span>
          ) : null}
        </div>
        {puppy ? (
          <label>
            Puppy of interest
            <input value={puppy.name} readOnly />
          </label>
        ) : (
          <label>
            Puppy of interest
            <select value={values.puppy} onChange={(e) => field("puppy", e.target.value)}>
              <option value="">General inquiry</option>
              {pups.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} (sample{p.status === "reserve" ? ", reserved" : ""})
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <div className="form-grid inquiry-location" role="group" aria-labelledby="inquiry-location">
        <h3 id="inquiry-location" className="inquiry-location-title">
          Location
        </h3>
        {(["country", "city"] as const).map((key) => (
          <label key={key}>
            {key === "country" ? "Country *" : "City *"}
            <input
              autoComplete={key === "country" ? "country-name" : "address-level2"}
              type="text"
              maxLength={100}
              required
              value={values[key]}
              onChange={(e) => field(key, e.target.value)}
              aria-invalid={Boolean(errors[key])}
              aria-describedby={errors[key] ? `error-${key}` : undefined}
            />
            {errors[key] ? (
              <span id={`error-${key}`} className="field-error">
                {errors[key]}
              </span>
            ) : null}
          </label>
        ))}
      </div>
      <label>
        Your message *
        <textarea
          rows={5}
          maxLength={3000}
          required
          value={values.message}
          onChange={(e) => field("message", e.target.value)}
          placeholder="Tell us a little about yourself and the companion you’re looking for…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "error-message" : undefined}
        />
        {errors.message ? (
          <span id="error-message" className="field-error">
            {errors.message}
          </span>
        ) : null}
      </label>
      <div className="form-actions">
        <Button size="lg" type="submit" disabled={submitting}>
          <Mail /> {submitting ? "Sending inquiry..." : "Send inquiry"} <ArrowUpRight />
        </Button>
      </div>
      {feedback ? (
        <p role={feedbackType === "success" ? "status" : "alert"} className="form-feedback">
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
