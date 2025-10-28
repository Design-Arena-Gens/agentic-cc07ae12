import { NextResponse } from "next/server";
import { z } from "zod";

const payloadSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  company: z.string().max(120).optional(),
  budget: z.string().max(60).optional(),
  message: z.string().min(20).max(5000),
});

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);

  const parsed = payloadSchema.safeParse(data);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid payload", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const submission = {
    ...parsed.data,
    submittedAt: new Date().toISOString(),
    userAgent: request.headers.get("user-agent") ?? "unknown",
  };

  // Forward to optional webhook for persistence or notifications.
  const webhookUrl = process.env.CONTACT_WEBHOOK;

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
    } catch (error) {
      console.error("Failed to send contact webhook", error);
    }
  }

  console.info("New contact submission", submission);

  return NextResponse.json({ ok: true });
}
