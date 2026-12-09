export type Inquiry = {
  name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  puppy: string;
  message: string;
};

export function normalizePhoneDigits(value: string, maxDigits: number) {
  return value.replace(/\D/g, "").slice(0, maxDigits);
}

export function validateInquiry(v: Inquiry) {
  const errors: Partial<Record<keyof Inquiry, string>> = {};
  if (!v.name.trim()) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (v.phone && !/^\+[1-9]\d{6,14}$/.test(v.phone))
    errors.phone = "Enter a valid phone number with its country code.";
  if (!v.country.trim()) errors.country = "Please enter your country.";
  if (!v.city.trim()) errors.city = "Please enter your city.";
  if (!v.message.trim()) errors.message = "Please tell us a little about your inquiry.";
  return errors;
}

export function formatInquiryEmailBody(v: Inquiry) {
  return [
    "New puppy inquiry",
    "",
    `Name: ${v.name.trim()}`,
    `Email: ${v.email.trim()}`,
    `Phone: ${v.phone.trim() || "Not provided"}`,
    `Location: ${v.city.trim()}, ${v.country.trim()}`,
    `Puppy: ${v.puppy.trim() || "General inquiry"}`,
    "",
    "Message:",
    v.message.trim(),
  ].join("\n");
}
