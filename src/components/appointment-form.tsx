"use client";

import { useState, type FormEvent } from "react";

import { CheckIcon } from "@/components/icons";
import { appointmentSchema, fieldErrors } from "@/lib/schemas";

type FormErrors = Record<string, string>;

type Confirmation = {
  reference: string;
  name: string;
  date: string;
  time: string;
};

const departments = [
  "General Medicine",
  "Pediatrics",
  "Women's Health",
  "Dental Care",
  "Laboratory",
];

const doctors = [
  "No preference",
  "Dr. Ada Sample (General Medicine)",
  "Dr. Ben Demo (Pediatrics)",
  "Dr. Chioma Example (Women's Health)",
];

const times = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
];

const fieldIds: Record<string, string> = {
  name: "patient-name",
  phone: "appointment-phone",
  department: "department",
  doctor: "doctor",
  date: "appointment-date",
  time: "appointment-time",
  reason: "reason",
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
  return `APT-${random}`;
}

export default function AppointmentForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const parsed = appointmentSchema.safeParse({
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      department: String(data.get("department") ?? ""),
      doctor: String(data.get("doctor") ?? ""),
      date: String(data.get("date") ?? ""),
      time: String(data.get("time") ?? ""),
      reason: String(data.get("reason") ?? ""),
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
      date: parsed.data.date,
      time: parsed.data.time,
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
          Demo appointment request received
        </h3>
        <p className="mt-3 text-sm leading-6 text-ink-700">
          This is a concept demo. Nothing was booked, and no real hospital
          received this form.
        </p>
        <p className="mt-5 rounded-2xl border border-accent-200 bg-white px-4 py-3 text-sm font-semibold text-ink-900">
          Reference number:{" "}
          <span className="font-mono text-accent-800">
            {confirmation.reference}
          </span>
        </p>
        <dl className="mt-4 grid gap-3 rounded-2xl border border-ink-900/10 bg-white/70 p-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="font-semibold text-ink-500">Patient</dt>
            <dd className="mt-1 font-bold text-ink-950">{confirmation.name}</dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-500">Date</dt>
            <dd className="mt-1 font-bold text-ink-950">{confirmation.date}</dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-500">Time</dt>
            <dd className="mt-1 font-bold text-ink-950">{confirmation.time}</dd>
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
          <label htmlFor="patient-name" className="label">
            Patient name
          </label>
          <input
            id="patient-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "patient-name-error" : undefined}
            className="input"
          />
          <FieldError id="patient-name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="appointment-phone" className="label">
            Phone number
          </label>
          <input
            id="appointment-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0704 311 8841"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={
              errors.phone ? "appointment-phone-error" : undefined
            }
            className="input"
          />
          <FieldError id="appointment-phone-error" message={errors.phone} />
        </div>

        <div>
          <label htmlFor="department" className="label">
            Department
          </label>
          <select
            id="department"
            name="department"
            required
            defaultValue=""
            aria-invalid={Boolean(errors.department)}
            aria-describedby={errors.department ? "department-error" : undefined}
            className="input"
          >
            <option value="" disabled>
              Choose a department
            </option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
          <FieldError id="department-error" message={errors.department} />
        </div>

        <div>
          <label htmlFor="doctor" className="label">
            Doctor <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <select
            id="doctor"
            name="doctor"
            defaultValue="No preference"
            aria-invalid={Boolean(errors.doctor)}
            aria-describedby={errors.doctor ? "doctor-error" : undefined}
            className="input"
          >
            {doctors.map((doctor) => (
              <option key={doctor} value={doctor}>
                {doctor}
              </option>
            ))}
          </select>
          <FieldError id="doctor-error" message={errors.doctor} />
        </div>

        <div>
          <label htmlFor="appointment-date" className="label">
            Preferred date
          </label>
          <input
            id="appointment-date"
            name="date"
            type="date"
            required
            min={new Date().toISOString().slice(0, 10)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "appointment-date-error" : undefined}
            className="input"
          />
          <FieldError id="appointment-date-error" message={errors.date} />
        </div>

        <div>
          <label htmlFor="appointment-time" className="label">
            Preferred time
          </label>
          <select
            id="appointment-time"
            name="time"
            required
            defaultValue=""
            aria-invalid={Boolean(errors.time)}
            aria-describedby={errors.time ? "appointment-time-error" : undefined}
            className="input"
          >
            <option value="" disabled>
              Choose a time
            </option>
            {times.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          <FieldError id="appointment-time-error" message={errors.time} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="reason" className="label">
            Reason for visit{" "}
            <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <textarea
            id="reason"
            name="reason"
            rows={4}
            placeholder="Tell the hospital what the visit is about."
            aria-invalid={Boolean(errors.reason)}
            aria-describedby={errors.reason ? "reason-error" : undefined}
            className="input resize-y"
          />
          <FieldError id="reason-error" message={errors.reason} />
        </div>
      </div>

      <div>
        <button type="submit" className="btn-primary">
          Book demo appointment
        </button>
        <p className="mt-3 text-xs leading-5 text-ink-500">
          This is a concept demo. Nothing is booked and no real hospital
          receives this form.
        </p>
      </div>
    </form>
  );
}
