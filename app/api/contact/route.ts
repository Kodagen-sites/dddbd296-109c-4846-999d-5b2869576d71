import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
};

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { name, email, message } = body;
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Landing-mode build — no DB / no Resend wired. Log to stderr for now.
  // Production deploy should wire this to Resend / a CRM webhook.
  console.log("[contact-inquiry]", {
    ts: new Date().toISOString(),
    name,
    email,
    company: body.company ?? "",
    message: message.slice(0, 2000),
  });

  return NextResponse.json({ ok: true }, { status: 200 });
}
