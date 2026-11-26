"use client";

import { useState, type FormEvent } from "react";

import { CheckIcon } from "@/components/icons";
import { admissionSchema, fieldErrors } from "@/lib/schemas";

type FormErrors = Record<string, string>;

type Confirmation = {
  reference: string;
  parentName: string;
  childName: string;
  classApplying: string;
};

const classes = [
  "Early Years",
  "Primary",
  "Junior Secondary",
  "Senior Secondary",
];

const fieldIds: Record<string, string> = {
  parentName: "parent-name",
  phone: "admission-phone",
  childName: "child-name",
  classApplying: "class-applying",
  message: "admission-message",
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
  return `ADM-${random}`;
}

export default function AdmissionForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const parsed = admissionSchema.safeParse({
      parentName: String(data.get("parentName") ?? ""),
      phone: String(data.get("phone") ?? ""),
      childName: String(data.get("childName") ?? ""),
      classApplying: String(data.get("classApplying") ?? ""),
      message: String(data.get("message") ?? ""),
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
      parentName: parsed.data.parentName,
      childName: parsed.data.childName,
      classApplying: parsed.data.classApplying,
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
          Demo enquiry received
        </h3>
        <p className="mt-3 text-sm leading-6 text-ink-700">
          This is a concept demo. Nothing was sent to a real school, and no
          admission decision was made.
        </p>
        <p className="mt-5 rounded-2xl border border-accent-200 bg-white px-4 py-3 text-sm font-semibold text-ink-900">
          Reference number:{" "}
          <span className="font-mono text-accent-800">
            {confirmation.reference}
          </span>
        </p>
        <dl className="mt-4 grid gap-3 rounded-2xl border border-ink-900/10 bg-white/70 p-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="font-semibold text-ink-500">Parent</dt>
            <dd className="mt-1 font-bold text-ink-950">
              {confirmation.parentName}
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-500">Child</dt>
            <dd className="mt-1 font-bold text-ink-950">
              {confirmation.childName}
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-500">Class</dt>
            <dd className="mt-1 font-bold text-ink-950">
              {confirmation.classApplying}
            </dd>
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
          <label htmlFor="parent-name" className="label">
            Parent or guardian name
          </label>
          <input
            id="parent-name"
            name="parentName"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.parentName)}
            aria-describedby={errors.parentName ? "parent-name-error" : undefined}
            className="input"
          />
          <FieldError id="parent-name-error" message={errors.parentName} />
        </div>

        <div>
          <label htmlFor="admission-phone" className="label">
            Phone number
          </label>
          <input
            id="admission-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0704 311 8841"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={
              errors.phone ? "admission-phone-error" : undefined
            }
            className="input"
          />
          <FieldError id="admission-phone-error" message={errors.phone} />
        </div>

        <div>
          <label htmlFor="child-name" className="label">
            Child&apos;s name
          </label>
          <input
            id="child-name"
            name="childName"
            type="text"
            required
            aria-invalid={Boolean(errors.childName)}
            aria-describedby={errors.childName ? "child-name-error" : undefined}
            className="input"
          />
          <FieldError id="child-name-error" message={errors.childName} />
        </div>

        <div>
          <label htmlFor="class-applying" className="label">
            Class applying for
          </label>
          <select
            id="class-applying"
            name="classApplying"
            required
            defaultValue=""
            aria-invalid={Boolean(errors.classApplying)}
            aria-describedby={
              errors.classApplying ? "class-applying-error" : undefined
            }
            className="input"
          >
            <option value="" disabled>
              Choose a class
            </option>
            {classes.map((className) => (
              <option key={className} value={className}>
                {className}
              </option>
            ))}
          </select>
          <FieldError id="class-applying-error" message={errors.classApplying} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="admission-message" className="label">
            Anything else?{" "}
            <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <textarea
            id="admission-message"
            name="message"
            rows={4}
            placeholder="Tell the school a little about your child or your questions."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "admission-message-error" : undefined
            }
            className="input resize-y"
          />
          <FieldError id="admission-message-error" message={errors.message} />
        </div>
      </div>

      <div>
        <button type="submit" className="btn-primary">
          Send demo enquiry
        </button>
        <p className="mt-3 text-xs leading-5 text-ink-500">
          This is a concept demo. Nothing is sent to a real school.
        </p>
      </div>
    </form>
  );
}
