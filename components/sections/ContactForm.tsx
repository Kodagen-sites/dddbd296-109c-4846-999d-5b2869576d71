"use client";

import { useState } from "react";
import { FadeUp, MagneticButton } from "@/components/motion";
import { siteConfig } from "@/content/site-config";

type Status = "idle" | "submitting" | "ok" | "err";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          message: data.get("message"),
        }),
        headers: { "content-type": "application/json" },
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("err");
    }
  }

  return (
    <FadeUp>
      <form
        onSubmit={onSubmit}
        className="bg-[var(--bg-secondary)] border border-[var(--hairline)] p-8 md:p-10"
      >
        <div className="eyebrow mb-8">Sales inquiry</div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-7">
          <Field name="name" label="Name" required />
          <Field name="email" label="Work email" type="email" required />
          <Field name="company" label="Company" className="md:col-span-2" />
          <Field
            name="message"
            label="What are you trying to upgrade?"
            multiline
            className="md:col-span-2"
            required
          />
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <p className="text-xs text-muted max-w-[40ch]">
            By submitting you agree to be contacted by Lexora about your
            inquiry. We respond within one business day.
          </p>
          <MagneticButton
            as="button"
            type="submit"
            disabled={status === "submitting"}
            className="min-h-[48px] px-7 py-3.5 rounded-full bg-ink text-[var(--text-inverse)] font-display font-medium text-sm tracking-[0.08em] uppercase hover:brightness-110 transition-all inline-flex items-center justify-center disabled:opacity-60"
          >
            {status === "submitting" ? "Sending…" : siteConfig.cta.primary.label}
            <span className="ml-2">→</span>
          </MagneticButton>
        </div>

        <p
          aria-live="polite"
          className={`mt-6 text-sm transition-opacity ${
            status === "ok" || status === "err" ? "opacity-100" : "opacity-0 h-0"
          }`}
        >
          {status === "ok"
            ? "Thanks — we'll be in touch within one business day."
            : status === "err"
              ? "Something went wrong. Email us directly at " +
                siteConfig.contact.email
              : " "}
        </p>
      </form>
    </FadeUp>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  multiline,
  className,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  multiline?: boolean;
  className?: string;
}) {
  const base =
    "block w-full bg-transparent border-0 border-b border-[var(--hairline-strong)] text-ink text-base md:text-lg pb-2 pt-1 focus:outline-none focus:border-ink transition-colors placeholder:text-muted";
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="eyebrow block mb-2">{label}</span>
      {multiline ? (
        <textarea
          name={name}
          required={required}
          rows={4}
          className={`${base} resize-none`}
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          className={base}
          autoComplete="off"
        />
      )}
    </label>
  );
}
