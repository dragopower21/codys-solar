import { NextRequest, NextResponse } from "next/server";
import { leadSchema } from "@/lib/schema";
import { submitLead } from "@/lib/leadSinks";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await submitLead(parsed.data);

    console.log(
      `[lead] ✓ New lead: ${parsed.data.firstName} ${parsed.data.lastName} <${parsed.data.email}>`
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[lead] Error processing lead:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process lead submission" },
      { status: 500 }
    );
  }
}
