"use client";

import { useState, type FormEvent } from "react";

import { CheckIcon } from "@/components/icons";
import { fieldErrors, partRequestSchema } from "@/lib/schemas";

type FormErrors = Record<string, string>;

type Confirmation = {
  reference: string;
  name: string;
  vehicle: string;
  part: string;
};

const fieldIds: Record<string, string> = {
  name: "part-name",
  phone: "part-phone",
  vehicle: "part-vehicle",
  part: "part-needed",
  note: "part-note",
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

function makeReference(): string {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `PRT-${random}`;
}

export default function PartRequestForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const parsed = partRequestSchema.safeParse({
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      vehicle: String(data.get("vehicle") ?? ""),
      part: String(data.get("part") ?? ""),
      note: String(data.get("note") ?? ""),
    });

    if (!parsed.success) {
      const nextErrors = fieldErrors(parsed.error);
      setErrors(nextErrors);

      const firstKey = Object.keys(nextErrors)[0];
      const firstId = firstKey ? fieldIds[firstKey] : undefined;
      if (firstId) {
        document.getElementById(firstId)?.focus();
      }
      return;
    }

    setErrors({});
    setConfirmation({
      reference: makeReference(),
      name: parsed.data.name,
      vehicle: parsed.data.vehicle,
      part: parsed.data.part,
    });
    form.reset();
  }

  if (confirmation) {
    return (
      <div
        className="rounded-3xl border border-accent-200 bg-accent-50 p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <div className="grid h-12 w-12 place-items-center rounded-full bg-accent-600 text-ink-950">
          <CheckIcon className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold text-ink-950">
          Demo part request received
        </h3>
        <p className="mt-3 text-sm leading-6 text-ink-700">
          This is a concept demo. Nothing was sent to a real shop, no stock was
          checked and no order was placed.
        </p>
        <p className="mt-5 rounded-2xl border border-accent-200 bg-white px-4 py-3 text-sm font-semibold text-ink-900">
          Reference number:{" "}
          <span className="font-mono text-accent-800">
            {confirmation.reference}
          </span>
        </p>
        <dl className="mt-4 grid gap-3 rounded-2xl border border-ink-900/10 bg-white/70 p-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="font-semibold text-ink-500">Name</dt>
            <dd className="mt-1 font-bold text-ink-950">{confirmation.name}</dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-500">Vehicle</dt>
            <dd className="mt-1 font-bold text-ink-950">
              {confirmation.vehicle}
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-500">Part</dt>
            <dd className="mt-1 font-bold text-ink-950">{confirmation.part}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => setConfirmation(null)}
          className="btn-secondary mt-5"
        >
          Try the form again
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
      {Object.keys(errors).length > 0 ? (
        <div
          className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold leading-6 text-red-800"
          role="alert"
        >
          Please check the highlighted fields.
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="part-name" className="label">
            Your name
          </label>
          <input
            id="part-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "part-name-error" : undefined}
            className="input"
          />
          <FieldError id="part-name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="part-phone" className="label">
            Phone number
          </label>
          <input
            id="part-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0704 311 8841"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "part-phone-error" : undefined}
            className="input"
          />
          <FieldError id="part-phone-error" message={errors.phone} />
        </div>

        <div>
          <label htmlFor="part-vehicle" className="label">
            Vehicle make and model
          </label>
          <input
            id="part-vehicle"
            name="vehicle"
            type="text"
            placeholder="e.g. Toyota Corolla 2015"
            required
            aria-invalid={Boolean(errors.vehicle)}
            aria-describedby={errors.vehicle ? "part-vehicle-error" : undefined}
            className="input"
          />
          <FieldError id="part-vehicle-error" message={errors.vehicle} />
        </div>

        <div>
          <label htmlFor="part-needed" className="label">
            Part you need
          </label>
          <input
            id="part-needed"
            name="part"
            type="text"
            placeholder="e.g. Front brake pads"
            required
            aria-invalid={Boolean(errors.part)}
            aria-describedby={errors.part ? "part-needed-error" : undefined}
            className="input"
          />
          <FieldError id="part-needed-error" message={errors.part} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="part-note" className="label">
            Extra details{" "}
            <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <textarea
            id="part-note"
            name="note"
            rows={4}
            placeholder="Engine size, year, or any other detail that helps identify the right part."
            aria-invalid={Boolean(errors.note)}
            aria-describedby={errors.note ? "part-note-error" : undefined}
            className="input resize-y"
          />
          <FieldError id="part-note-error" message={errors.note} />
        </div>
      </div>

      <div>
        <button type="submit" className="btn-primary">
          Request this part
        </button>
        <p className="mt-3 text-xs leading-5 text-ink-500">
          This is a concept demo. Nothing is sent to a real shop and no order is
          placed.
        </p>
      </div>
    </form>
  );
}
