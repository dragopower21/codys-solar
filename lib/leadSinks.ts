import type { LeadData } from "./schema";

type SinkType = "email" | "webhook" | "both";

function getSinkType(): SinkType {
  return (process.env.LEAD_SINK as SinkType) || "both";
}

async function sendEmail(lead: LeadData): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[leadSinks] RESEND_API_KEY not set — skipping email sink");
    return;
  }

  const { Resend } = await import("resend");
  const resend = new Resend(apiKey);

  const to = process.env.LEAD_EMAIL_TO || "leads@codyssolar.com";
  const from = process.env.RESEND_FROM || "Cody's Solar <leads@codyssolar.com>";

  await resend.emails.send({
    from,
    to,
    subject: `New Solar Lead: ${lead.firstName} ${lead.lastName}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;">
        <h2 style="color:#0b4a7b;">New Lead from Cody&rsquo;s Solar</h2>
        <table style="border-collapse:collapse;width:100%;">
          <tr><td style="padding:6px 12px;font-weight:bold;">Name</td><td style="padding:6px 12px;">${lead.firstName} ${lead.lastName}</td></tr>
          <tr style="background:#f5f7fa;"><td style="padding:6px 12px;font-weight:bold;">Email</td><td style="padding:6px 12px;">${lead.email}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold;">Phone</td><td style="padding:6px 12px;">${lead.phone}</td></tr>
          <tr style="background:#f5f7fa;"><td style="padding:6px 12px;font-weight:bold;">Address</td><td style="padding:6px 12px;">${lead.street}, ${lead.city}, ${lead.state} ${lead.zip}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold;">Homeowner</td><td style="padding:6px 12px;">${lead.homeowner === "yes" ? "Yes" : "No"}</td></tr>
          <tr style="background:#f5f7fa;"><td style="padding:6px 12px;font-weight:bold;">Roof Type</td><td style="padding:6px 12px;">${lead.roofType || "Not specified"}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold;">Utility Provider</td><td style="padding:6px 12px;">${lead.utilityProvider}</td></tr>
          <tr style="background:#f5f7fa;"><td style="padding:6px 12px;font-weight:bold;">Avg Monthly Bill</td><td style="padding:6px 12px;">$${lead.avgMonthlyBill}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold;">Shading</td><td style="padding:6px 12px;">${lead.shading === "yes" ? "Yes" : "No"}</td></tr>
          <tr style="background:#f5f7fa;"><td style="padding:6px 12px;font-weight:bold;">Timeframe</td><td style="padding:6px 12px;">${lead.timeframe} months</td></tr>
        </table>
        <p style="color:#6b7280;font-size:12px;margin-top:16px;">Submitted at ${new Date().toISOString()}</p>
      </div>
    `,
  });
}

async function sendWebhook(lead: LeadData): Promise<void> {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!url) {
    console.warn(
      "[leadSinks] GOOGLE_SHEETS_WEBHOOK_URL not set — skipping webhook sink"
    );
    return;
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      firstName: lead.firstName,
      lastName: lead.lastName,
      email: lead.email,
      phone: lead.phone,
      street: lead.street,
      city: lead.city,
      state: lead.state,
      zip: lead.zip,
      homeowner: lead.homeowner,
      roofType: lead.roofType || "",
      utilityProvider: lead.utilityProvider,
      avgMonthlyBill: lead.avgMonthlyBill,
      shading: lead.shading,
      timeframe: lead.timeframe,
      submittedAt: new Date().toISOString(),
    }),
  });

  if (!res.ok) {
    throw new Error(`Webhook responded with ${res.status}`);
  }
}

export async function submitLead(lead: LeadData): Promise<void> {
  const sink = getSinkType();
  const errors: Error[] = [];

  if (sink === "email" || sink === "both") {
    try {
      await sendEmail(lead);
    } catch (e) {
      console.error("[leadSinks] Email sink error:", e);
      errors.push(e as Error);
    }
  }

  if (sink === "webhook" || sink === "both") {
    try {
      await sendWebhook(lead);
    } catch (e) {
      console.error("[leadSinks] Webhook sink error:", e);
      errors.push(e as Error);
    }
  }

  // Only throw if ALL configured sinks failed
  const expectedSinks = sink === "both" ? 2 : 1;
  if (errors.length > 0 && errors.length >= expectedSinks) {
    throw new Error("All lead sinks failed");
  }
}
