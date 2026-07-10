"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics";
import {
  contactSchema,
  homeSchema,
  energySchema,
  type ContactData,
  type HomeData,
  type EnergyData,
  type LeadData,
} from "@/lib/schema";
import {
  CheckCircle2,
  Phone,
  ArrowLeft,
  ArrowRight,
  Loader2,
} from "lucide-react";

/* ── Constants ───────────────────────────────────────────── */
const STEPS = ["Contact", "Home", "Energy", "Confirm"] as const;

const ROOF_TYPES = [
  "Asphalt Shingle",
  "Metal",
  "Tile",
  "Flat / Membrane",
  "Wood Shake",
  "Other",
];

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN",
  "IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV",
  "NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN",
  "TX","UT","VT","VA","WA","WV","WI","WY",
];

/* ── Main Wizard ─────────────────────────────────────────── */
interface Props {
  onSuccess?: () => void;
}

export default function QuoteFormWizard({ onSuccess }: Props) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Partial<LeadData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function goNext(data: Partial<LeadData>) {
    const merged = { ...formData, ...data };
    setFormData(merged);
    trackEvent(`step_complete_${step + 1}` as AnalyticsEvent);
    setStep((s) => s + 1);
  }

  function goBack() {
    setStep((s) => Math.max(0, s - 1));
  }

  async function handleSubmit(consent: boolean) {
    if (!consent) return;
    const final = { ...formData, consent: true as const };
    setFormData(final);
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(final),
      });
      if (res.ok) {
        trackEvent("submit_quote_success");
        setIsSuccess(true);
        onSuccess?.();
      } else {
        trackEvent("submit_quote_error");
        setSubmitError("Something went wrong. Please try again.");
      }
    } catch {
      trackEvent("submit_quote_error");
      setSubmitError("Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSuccess) {
    return <SuccessView formData={formData} />;
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Progress bar */}
      <div className="flex items-center justify-center gap-1 mb-6">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center">
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors",
                i < step && "bg-cta text-cta-foreground",
                i === step && "bg-primary text-primary-foreground",
                i > step && "bg-muted text-muted-foreground"
              )}
            >
              {i < step ? "✓" : i + 1}
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={cn(
                  "w-6 sm:w-10 h-0.5 mx-0.5",
                  i < step ? "bg-cta" : "bg-muted"
                )}
              />
            )}
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground mb-6 text-center">
        Step {step + 1} of {STEPS.length} &mdash; {STEPS[step]}
      </p>

      {step === 0 && (
        <ContactStep defaultValues={formData} onNext={goNext} />
      )}
      {step === 1 && (
        <HomeStep defaultValues={formData} onNext={goNext} onBack={goBack} />
      )}
      {step === 2 && (
        <EnergyStep defaultValues={formData} onNext={goNext} onBack={goBack} />
      )}
      {step === 3 && (
        <ConfirmStep
          formData={formData}
          onBack={goBack}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          error={submitError}
        />
      )}
    </div>
  );
}

/* ── Step 1: Contact ─────────────────────────────────────── */
function ContactStep({
  defaultValues,
  onNext,
}: {
  defaultValues: Partial<LeadData>;
  onNext: (d: Partial<LeadData>) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: defaultValues.firstName || "",
      lastName: defaultValues.lastName || "",
      email: defaultValues.email || "",
      phone: defaultValues.phone || "",
    },
  });

  return (
    <form onSubmit={handleSubmit((d) => onNext(d))} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="firstName">First Name *</Label>
          <Input id="firstName" {...register("firstName")} placeholder="Cody" />
          {errors.firstName && (
            <p className="text-destructive text-xs mt-1">
              {errors.firstName.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="lastName">Last Name *</Label>
          <Input id="lastName" {...register("lastName")} placeholder="Smith" />
          {errors.lastName && (
            <p className="text-destructive text-xs mt-1">
              {errors.lastName.message}
            </p>
          )}
        </div>
      </div>
      <div>
        <Label htmlFor="email">Email *</Label>
        <Input
          id="email"
          type="email"
          {...register("email")}
          placeholder="cody@example.com"
        />
        {errors.email && (
          <p className="text-destructive text-xs mt-1">
            {errors.email.message}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor="phone">Phone *</Label>
        <Input
          id="phone"
          type="tel"
          {...register("phone")}
          placeholder="(555) 123-4567"
        />
        {errors.phone && (
          <p className="text-destructive text-xs mt-1">
            {errors.phone.message}
          </p>
        )}
      </div>
      <Button
        type="submit"
        className="w-full bg-cta text-cta-foreground hover:bg-cta/90 font-semibold h-11"
      >
        Next <ArrowRight className="ml-1 size-4" />
      </Button>
    </form>
  );
}

/* ── Step 2: Home ────────────────────────────────────────── */
function HomeStep({
  defaultValues,
  onNext,
  onBack,
}: {
  defaultValues: Partial<LeadData>;
  onNext: (d: Partial<LeadData>) => void;
  onBack: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<HomeData>({
    resolver: zodResolver(homeSchema),
    defaultValues: {
      street: defaultValues.street || "",
      city: defaultValues.city || "",
      state: defaultValues.state || "",
      zip: defaultValues.zip || "",
      homeowner: defaultValues.homeowner || undefined,
      roofType: defaultValues.roofType || "",
    },
  });

  const homeowner = watch("homeowner");

  return (
    <form onSubmit={handleSubmit((d) => onNext(d))} className="space-y-4">
      <div>
        <Label htmlFor="street">Street Address *</Label>
        <Input
          id="street"
          {...register("street")}
          placeholder="123 Solar Lane"
        />
        {errors.street && (
          <p className="text-destructive text-xs mt-1">
            {errors.street.message}
          </p>
        )}
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <Label htmlFor="city">City *</Label>
          <Input id="city" {...register("city")} placeholder="Austin" />
          {errors.city && (
            <p className="text-destructive text-xs mt-1">
              {errors.city.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="state">State *</Label>
          <select
            id="state"
            {...register("state")}
            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <option value="">--</option>
            {US_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.state && (
            <p className="text-destructive text-xs mt-1">
              {errors.state.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="zip">ZIP *</Label>
          <Input
            id="zip"
            {...register("zip")}
            placeholder="78701"
            maxLength={5}
          />
          {errors.zip && (
            <p className="text-destructive text-xs mt-1">
              {errors.zip.message}
            </p>
          )}
        </div>
      </div>
      <div>
        <Label>Are you the homeowner? *</Label>
        <div className="flex gap-4 mt-1">
          {(["yes", "no"] as const).map((v) => (
            <button
              type="button"
              key={v}
              onClick={() => setValue("homeowner", v, { shouldValidate: true })}
              className={cn(
                "px-6 py-2 rounded-lg border text-sm font-medium transition-colors",
                homeowner === v
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-foreground border-input hover:bg-muted"
              )}
            >
              {v === "yes" ? "Yes" : "No"}
            </button>
          ))}
        </div>
        {errors.homeowner && (
          <p className="text-destructive text-xs mt-1">
            {errors.homeowner.message}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor="roofType">Roof Type (optional)</Label>
        <select
          id="roofType"
          {...register("roofType")}
          className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <option value="">Select...</option>
          {ROOF_TYPES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>
      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="flex-1 h-11"
        >
          <ArrowLeft className="mr-1 size-4" /> Back
        </Button>
        <Button
          type="submit"
          className="flex-1 bg-cta text-cta-foreground hover:bg-cta/90 font-semibold h-11"
        >
          Next <ArrowRight className="ml-1 size-4" />
        </Button>
      </div>
    </form>
  );
}

/* ── Step 3: Energy ──────────────────────────────────────── */
function EnergyStep({
  defaultValues,
  onNext,
  onBack,
}: {
  defaultValues: Partial<LeadData>;
  onNext: (d: Partial<LeadData>) => void;
  onBack: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<EnergyData>({
    resolver: zodResolver(energySchema),
    defaultValues: {
      utilityProvider: defaultValues.utilityProvider || "",
      avgMonthlyBill: defaultValues.avgMonthlyBill || "",
      shading: defaultValues.shading || undefined,
      timeframe: defaultValues.timeframe || undefined,
    },
  });

  const shading = watch("shading");
  const timeframe = watch("timeframe");

  return (
    <form onSubmit={handleSubmit((d) => onNext(d))} className="space-y-4">
      <div>
        <Label htmlFor="utilityProvider">Utility Provider *</Label>
        <Input
          id="utilityProvider"
          {...register("utilityProvider")}
          placeholder="e.g. Austin Energy"
        />
        {errors.utilityProvider && (
          <p className="text-destructive text-xs mt-1">
            {errors.utilityProvider.message}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor="avgMonthlyBill">Average Monthly Electric Bill *</Label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
            $
          </span>
          <Input
            id="avgMonthlyBill"
            {...register("avgMonthlyBill")}
            placeholder="150"
            className="pl-7"
          />
        </div>
        {errors.avgMonthlyBill && (
          <p className="text-destructive text-xs mt-1">
            {errors.avgMonthlyBill.message}
          </p>
        )}
      </div>
      <div>
        <Label>Significant tree shading on your roof? *</Label>
        <div className="flex gap-4 mt-1">
          {(["yes", "no"] as const).map((v) => (
            <button
              type="button"
              key={v}
              onClick={() => setValue("shading", v, { shouldValidate: true })}
              className={cn(
                "px-6 py-2 rounded-lg border text-sm font-medium transition-colors",
                shading === v
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-foreground border-input hover:bg-muted"
              )}
            >
              {v === "yes" ? "Yes" : "No"}
            </button>
          ))}
        </div>
        {errors.shading && (
          <p className="text-destructive text-xs mt-1">
            {errors.shading.message}
          </p>
        )}
      </div>
      <div>
        <Label>When are you looking to go solar? *</Label>
        <div className="grid grid-cols-3 gap-2 mt-1">
          {(
            [
              ["0-3", "0–3 months"],
              ["3-6", "3–6 months"],
              ["6-12", "6–12 months"],
            ] as const
          ).map(([val, label]) => (
            <button
              type="button"
              key={val}
              onClick={() =>
                setValue("timeframe", val, { shouldValidate: true })
              }
              className={cn(
                "px-3 py-2 rounded-lg border text-sm font-medium transition-colors text-center",
                timeframe === val
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-foreground border-input hover:bg-muted"
              )}
            >
              {label}
            </button>
          ))}
        </div>
        {errors.timeframe && (
          <p className="text-destructive text-xs mt-1">
            {errors.timeframe.message}
          </p>
        )}
      </div>
      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="flex-1 h-11"
        >
          <ArrowLeft className="mr-1 size-4" /> Back
        </Button>
        <Button
          type="submit"
          className="flex-1 bg-cta text-cta-foreground hover:bg-cta/90 font-semibold h-11"
        >
          Next <ArrowRight className="ml-1 size-4" />
        </Button>
      </div>
    </form>
  );
}

/* ── Step 4: Confirm ─────────────────────────────────────── */
function ConfirmStep({
  formData,
  onBack,
  onSubmit,
  isSubmitting,
  error,
}: {
  formData: Partial<LeadData>;
  onBack: () => void;
  onSubmit: (consent: boolean) => void;
  isSubmitting: boolean;
  error: string | null;
}) {
  const [consent, setConsent] = useState(false);

  const rows = [
    ["Name", `${formData.firstName} ${formData.lastName}`],
    ["Email", formData.email],
    ["Phone", formData.phone],
    [
      "Address",
      `${formData.street}, ${formData.city}, ${formData.state} ${formData.zip}`,
    ],
    ["Homeowner", formData.homeowner === "yes" ? "Yes" : "No"],
    ["Roof Type", formData.roofType || "Not specified"],
    ["Utility Provider", formData.utilityProvider],
    ["Avg Monthly Bill", `$${formData.avgMonthlyBill}`],
    ["Tree Shading", formData.shading === "yes" ? "Yes" : "No"],
    ["Timeframe", `${formData.timeframe} months`],
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-muted p-4 space-y-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between text-sm">
            <span className="text-muted-foreground">{label}</span>
            <span className="font-medium text-right max-w-[60%]">{value}</span>
          </div>
        ))}
      </div>

      <div className="flex items-start gap-2">
        <Checkbox
          id="consent"
          checked={consent}
          onCheckedChange={(v) => setConsent(v === true)}
        />
        <label htmlFor="consent" className="text-xs text-muted-foreground">
          I agree to be contacted by Cody&rsquo;s Solar about my solar quote. I
          have read and accept the{" "}
          <a href="/privacy" className="underline text-primary">
            Privacy Policy
          </a>
          .
        </label>
      </div>

      {error && (
        <p className="text-destructive text-sm text-center">{error}</p>
      )}

      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="flex-1 h-11"
          disabled={isSubmitting}
        >
          <ArrowLeft className="mr-1 size-4" /> Back
        </Button>
        <Button
          onClick={() => onSubmit(consent)}
          disabled={!consent || isSubmitting}
          className="flex-1 bg-cta text-cta-foreground hover:bg-cta/90 font-semibold h-11"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-1 size-4 animate-spin" /> Submitting…
            </>
          ) : (
            "Submit My Quote Request"
          )}
        </Button>
      </div>
    </div>
  );
}

/* ── Success View ────────────────────────────────────────── */
function SuccessView({ formData }: { formData: Partial<LeadData> }) {
  const phone = process.env.NEXT_PUBLIC_PHONE || "1-800-555-0199";
  return (
    <div className="text-center py-6 space-y-4">
      <CheckCircle2 className="size-16 text-green-500 mx-auto" />
      <h3 className="font-display text-xl text-foreground">
        Thank You, {formData.firstName}!
      </h3>
      <p className="text-muted-foreground max-w-sm mx-auto">
        Your free solar quote request has been submitted. One of our energy
        advisors will reach out within 24 hours to discuss your custom system
        design.
      </p>
      <div className="pt-2">
        <p className="text-sm text-muted-foreground mb-2">
          Want to talk sooner?
        </p>
        <a
          href={`tel:${phone.replace(/\D/g, "")}`}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
        >
          <Phone className="size-4" />
          Call {phone}
        </a>
      </div>
    </div>
  );
}
