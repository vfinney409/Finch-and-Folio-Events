"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { inquiryEmail, inquiryText, submitInquiry } from "@/lib/inquiry.mjs";

export function InquiryForm({ children, recipient, subject, successUrl }: {
  children: ReactNode;
  recipient: string;
  subject: string;
  successUrl: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  const [emailDraft, setEmailDraft] = useState(`mailto:${recipient}?subject=${encodeURIComponent(subject)}`);
  const [copied, setCopied] = useState(false);
  const sending = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);

  function updateDraft(form: HTMLFormElement) {
    setEmailDraft(inquiryEmail(new FormData(form), recipient, subject));
    setCopied(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    updateDraft(form);
    sending.current = true;
    setStatus("sending");
    try {
      await submitInquiry(data, recipient);
      window.location.assign(successUrl);
    } catch {
      setStatus("failed");
      requestAnimationFrame(() => errorRef.current?.focus());
    } finally {
      sending.current = false;
    }
  }

  async function copyInquiry() {
    if (!formRef.current) return;
    try {
      await navigator.clipboard.writeText(inquiryText(new FormData(formRef.current)));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form ref={formRef} id="inquiry-form" action={emailDraft} method="POST" encType="text/plain"
      className="inquiry-form" onSubmit={handleSubmit} onChange={(event) => updateDraft(event.currentTarget)}
      aria-busy={status === "sending"}>
      {children}
      <Button type="submit" size="lg" disabled={status === "sending"}>
        {status === "sending" ? "Sending your inquiry…" : "Send my inquiry"}<ArrowRight aria-hidden="true" />
      </Button>
      {status === "failed" && (
        <p className="form-error" role="alert" ref={errorRef} tabIndex={-1}>
          We couldn&apos;t confirm that your inquiry was sent. Your details are still here.
          You can email them directly below. If you try again, please send only once.
        </p>
      )}
      <div className="inquiry-email-fallback">
        <a className="text-link" href={emailDraft}><Mail aria-hidden="true" />Open an email draft instead</a>
        <p className="form-note">Opens your email app with your inquiry. Review it and press Send.</p>
        {status === "failed" && <>
          <button className="copy-inquiry" type="button" onClick={copyInquiry}>Copy inquiry details</button>
          <p className="form-note" role="status">{copied ? "Details copied. Paste them into an email to " : "You can also email "}<a href={`mailto:${recipient}`}>{recipient}</a>.</p>
        </>}
      </div>
    </form>
  );
}
