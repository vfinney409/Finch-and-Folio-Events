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

export async function submitInquiry(data, recipient, fetcher = fetch, timeoutMs = 10000) {
  if (data.get("_honey")) throw new Error("Submission unavailable");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetcher(`https://formsubmit.co/ajax/${recipient}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(data)),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("Delivery was not confirmed");
    const result = await response.json();
    if (result.success !== true && result.success !== "true") {
      throw new Error("Delivery was not confirmed");
    }
  } finally {
    clearTimeout(timeout);
  }
}
