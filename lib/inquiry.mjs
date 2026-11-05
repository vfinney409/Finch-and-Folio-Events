export const INQUIRY_ENDPOINT = "https://formspree.io/f/xzeewjro";

const inquiryFields = [
  "Name", "Partner's name", "email", "Phone", "Event date", "Venue or city",
  "Service", "Wedding or event details",
];

export function inquiryText(data) {
  return inquiryFields
    .filter((field) => String(data.get(field) ?? "").trim())
    .map((field) => `${field}: ${String(data.get(field)).trim()}`)
    .join("\r\n\r\n");
}

export function inquiryEmail(data, recipient, subject) {
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(inquiryText(data))}`;
}

export async function submitInquiry(data, fetcher = fetch, timeoutMs = 10000) {
  if (data.get("_gotcha")) throw new Error("Submission unavailable");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetcher(INQUIRY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(data)),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("Delivery was not confirmed");
    const result = await response.json();
    // Formspree's client recognizes a next URL as confirmation of acceptance.
    // Keep the visitor on our own success page; never navigate to this value.
    if (!result || result.error || result.errors || typeof result.next !== "string") {
      throw new Error("Delivery was not confirmed");
    }
  } finally {
    clearTimeout(timeout);
  }
}
