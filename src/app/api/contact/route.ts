import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  phone?: string;
  email?: string;
  interest?: string;
  company?: string;
  message?: string;
  humanCheck?: string;
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (body.name || "").trim();
  const phone = (body.phone || "").trim();
  const email = (body.email || "").trim();
  const interest = (body.interest || "").trim();
  const company = (body.company || "").trim();
  const message = (body.message || "").trim();
  const humanCheck = (body.humanCheck || "").trim();

  if (humanCheck !== "13") {
    return NextResponse.json(
      { ok: false, error: "Quick check failed: please enter 13 for 7 + 6." },
      { status: 400 }
    );
  }

  if (!name || !phone || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Please complete all required fields." },
      { status: 400 }
    );
  }

  const referenceId = `RP-${Date.now().toString(36).toUpperCase()}`;

  // Optional Resend email delivery when RESEND_API_KEY is configured in deployment env
  const resendKey = process.env.RESEND_API_KEY;
  let deliveredViaEmail = false;

  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: ["rampalla234@gmail.com"],
          reply_to: email,
          subject: `[Portfolio Inquiry ${referenceId}] ${interest} — ${name}`,
          text: [
            `Reference: ${referenceId}`,
            `Name: ${name}`,
            `Phone / WhatsApp: ${phone}`,
            `Email: ${email}`,
            `Interested In: ${interest}`,
            `Company / URL: ${company || "Not provided"}`,
            "",
            `Message:\n${message}`,
          ].join("\n"),
        }),
      });
      deliveredViaEmail = res.ok;
    } catch {
      deliveredViaEmail = false;
    }
  }

  return NextResponse.json({
    ok: true,
    referenceId,
    deliveredViaEmail,
  });
}
