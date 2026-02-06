import { z } from "zod";

export const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .refine(
      (val) => {
        const digits = val.replace(/\D/g, "");
        return (
          digits.length === 10 ||
          (digits.length === 11 && digits.startsWith("1"))
        );
      },
      { message: "Enter a valid 10-digit US phone number" }
    ),
});

export const homeSchema = z.object({
  street: z.string().min(1, "Street address is required"),
  city: z.string().min(1, "City is required"),
  state: z
    .string()
    .min(2, "Use 2-letter state code")
    .max(2, "Use 2-letter state code")
    .toUpperCase(),
  zip: z.string().regex(/^\d{5}$/, "Enter a valid 5-digit ZIP code"),
  homeowner: z.enum(["yes", "no"], {
    message: "Select homeowner status",
  }),
  roofType: z.string().optional(),
});

export const energySchema = z.object({
  utilityProvider: z.string().min(1, "Utility provider is required"),
  avgMonthlyBill: z.string().min(1, "Average monthly bill is required"),
  shading: z.enum(["yes", "no"], {
    message: "Select shading status",
  }),
  timeframe: z.enum(["0-3", "3-6", "6-12"], {
    message: "Select your timeframe",
  }),
});

export const confirmSchema = z.object({
  consent: z.literal(true, {
    message: "You must agree to continue",
  }),
});

export const leadSchema = contactSchema
  .merge(homeSchema)
  .merge(energySchema)
  .merge(confirmSchema);

export type ContactData = z.infer<typeof contactSchema>;
export type HomeData = z.infer<typeof homeSchema>;
export type EnergyData = z.infer<typeof energySchema>;
export type ConfirmData = z.infer<typeof confirmSchema>;
export type LeadData = z.infer<typeof leadSchema>;
