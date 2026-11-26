import { z } from "zod";

const phonePattern = /^(?:\+?234|0)[789][01]\d{8}$/;

export const phoneSchema = z
  .string()
  .trim()
  .min(1, "Enter your phone number.")
  .transform((value) => value.replace(/[\s()-]/g, ""))
  .pipe(
    z
      .string()
      .regex(phonePattern, "Enter a phone number like 0704 311 8841."),
  );

const optionalEmail = z
  .string()
  .trim()
  .max(180, "Keep your email address under 180 characters.")
  .optional()
  .or(z.literal(""))
  .refine(
    (value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    "Enter a valid email address, or leave it blank.",
  );

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep this under ${max} characters.`)
    .optional()
    .or(z.literal(""));

export const needOptions = [
  "A new business website",
  "An online shop with WhatsApp ordering",
  "Fix a broken or slow website",
  "Website speed optimisation",
  "Something else",
] as const;

export const budgetOptions = [
  "Under ₦150,000",
  "₦150,000 – ₦300,000",
  "₦300,000 – ₦500,000",
  "Above ₦500,000",
  "I am not sure yet",
] as const;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Tell me your name.")
    .max(120, "Keep your name under 120 characters."),
  business: z
    .string()
    .trim()
    .min(2, "Tell me the name of your business.")
    .max(160, "Keep your business name under 160 characters."),
  phone: phoneSchema,
  email: optionalEmail,
  need: z
    .string()
    .trim()
    .min(1, "Choose what you need help with.")
    .max(120, "Choose one option."),
  budget: z
    .string()
    .trim()
    .min(1, "Choose a budget range.")
    .max(80, "Choose one option."),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little about what you need.")
    .max(2000, "Keep your message under 2,000 characters."),
});

export type EnquiryFormInput = z.infer<typeof enquirySchema>;

export const appointmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter the patient's name.")
    .max(120, "Keep the name under 120 characters."),
  phone: phoneSchema,
  department: z
    .string()
    .trim()
    .min(1, "Choose a department.")
    .max(100, "Choose one department."),
  doctor: optionalText(120),
  date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date.")
    .refine(
      (value) => value >= new Date().toISOString().slice(0, 10),
      "Choose today or a later date.",
    ),
  time: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}$/, "Choose a time."),
  reason: optionalText(1000),
});

export type AppointmentFormInput = z.infer<typeof appointmentSchema>;

export const admissionSchema = z.object({
  parentName: z
    .string()
    .trim()
    .min(2, "Enter the parent or guardian's name.")
    .max(120, "Keep the name under 120 characters."),
  phone: phoneSchema,
  childName: z
    .string()
    .trim()
    .min(2, "Enter the child's name.")
    .max(120, "Keep the name under 120 characters."),
  classApplying: z
    .string()
    .trim()
    .min(1, "Choose a class.")
    .max(100, "Choose one class."),
  message: optionalText(1200),
});

export type AdmissionFormInput = z.infer<typeof admissionSchema>;

export const partRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name.")
    .max(120, "Keep the name under 120 characters."),
  phone: phoneSchema,
  vehicle: z
    .string()
    .trim()
    .min(2, "Tell us the vehicle make and model.")
    .max(120, "Keep the vehicle details under 120 characters."),
  part: z
    .string()
    .trim()
    .min(2, "Tell us which part you need.")
    .max(200, "Keep the part details under 200 characters."),
  note: optionalText(800),
});

export type PartRequestFormInput = z.infer<typeof partRequestSchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {};

  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !result[key]) {
      result[key] = issue.message;
    }
  }

  return result;
}
