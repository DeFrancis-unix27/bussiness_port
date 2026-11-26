"use client";

import { useState, type FormEvent } from "react";

import { CheckIcon, WhatsAppIcon } from "@/components/icons";
import {
  budgetOptions,
  enquirySchema,
  fieldErrors,
  needOptions,
} from "@/lib/schemas";
import { buildEnquiryWhatsAppMessage } from "@/lib/whatsapp";

type FormErrors = Record<string, string>;

type ReadyState = {
  whatsappUrl: string;
  name: string;
};

const fieldIds: Record<string, string> = {
  name: "name",
  business: "business",
  phone: "phone",
  email: "email",
  need: "need",
  budget: "budget",
  message: "message",
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) {
    return null;
  }

  return (
    <p id={id} className="field-error" role="alert">
      {message}
    </p>
  );
}

export default function ContactForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [ready, setReady] = useState<ReadyState | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const parsed = enquirySchema.safeParse({
      name: String(data.get("name") ?? ""),
      business: String(data.get("business") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      need: String(data.get("need") ?? ""),
      budget: String(data.get("budget") ?? ""),
      message: String(data.get("message") ?? ""),
    });

    if (!parsed.success) {
      const nextErrors = fieldErrors(parsed.error);
      setErrors(nextErrors);
      setReady(null);

      const firstKey = Object.keys(nextErrors)[0];
      const firstId = firstKey ? fieldIds[firstKey] : undefined;
      if (firstId) {
        document.getElementById(firstId)?.focus();
      }
      return;
    }

    setErrors({});
    const whatsappUrl = buildEnquiryWhatsAppMessage(parsed.data);
    setReady({ whatsappUrl, name: parsed.data.name });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="card p-5 sm:p-7">
      <div className="mb-6 rounded-2xl border border-accent-200 bg-accent-50/70 p-4">
        <p className="text-sm font-bold text-ink-900">
          This form opens WhatsApp. It doesn&apos;t send anything by itself.
        </p>
        <p className="mt-1.5 text-sm leading-6 text-ink-700">
          Your details are checked in your browser, then added to a WhatsApp
          message. Nothing leaves your phone until you press send there.
        </p>
      </div>

      {ready ? (
        <div
          className="mb-6 rounded-2xl border border-accent-300 bg-accent-50 p-5"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-600 text-ink-950">
              <CheckIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink-950">
                Your message is ready in WhatsApp, {ready.name}.
              </p>
              <p className="mt-1 text-sm leading-6 text-ink-700">
                Nothing has been sent yet. Press send in WhatsApp to deliver
                it. If a new tab did not open, use the button below.
              </p>
              <a
                href={ready.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-4"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Open WhatsApp
              </a>
            </div>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="label">
              Your name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="input"
            />
            <FieldError id="name-error" message={errors.name} />
          </div>

          <div>
            <label htmlFor="business" className="label">
              Business name
            </label>
            <input
              id="business"
              name="business"
              type="text"
              autoComplete="organization"
              required
              aria-invalid={Boolean(errors.business)}
              aria-describedby={errors.business ? "business-error" : undefined}
              className="input"
            />
            <FieldError id="business-error" message={errors.business} />
          </div>

          <div>
            <label htmlFor="phone" className="label">
              Phone number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="0704 311 8841"
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className="input"
            />
            <FieldError id="phone-error" message={errors.phone} />
          </div>

          <div>
            <label htmlFor="email" className="label">
              Email <span className="font-normal text-ink-500">(optional)</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="input"
            />
            <FieldError id="email-error" message={errors.email} />
          </div>

          <div>
            <label htmlFor="need" className="label">
              What do you need?
            </label>
            <select
              id="need"
              name="need"
              required
              defaultValue=""
              aria-invalid={Boolean(errors.need)}
              aria-describedby={errors.need ? "need-error" : undefined}
              className="input"
            >
              <option value="" disabled>
                Choose one
              </option>
              {needOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <FieldError id="need-error" message={errors.need} />
          </div>

          <div>
            <label htmlFor="budget" className="label">
              Budget range
            </label>
            <select
              id="budget"
              name="budget"
              required
              defaultValue=""
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={errors.budget ? "budget-error" : undefined}
              className="input"
            >
              <option value="" disabled>
                Choose one
              </option>
              {budgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <FieldError id="budget-error" message={errors.budget} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="message" className="label">
              Tell me about the project
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              placeholder="What does your business do? What should the website help you do?"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className="input resize-y"
            />
            <FieldError id="message-error" message={errors.message} />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button type="submit" className="btn-primary w-full sm:w-auto">
            <WhatsAppIcon className="h-4 w-4" />
            Continue on WhatsApp
          </button>
          <p className="text-xs leading-5 text-ink-500">
            Nothing is sent until you press send in WhatsApp.
          </p>
        </div>
      </form>
    </div>
  );
}
