import { NextResponse } from "next/server";
import OpenAI from "openai";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  prompt: z.string().min(1).max(8000),
});

// Minimal in-memory rate limit: N requests per minute per user.
// Note: In serverless, this is best-effort only.
const WINDOW_MS = 60_000;
const MAX_REQ = 20;
const buckets = new Map<string, { resetAt: number; count: number }>();

function rateLimit(key: string): { ok: boolean; retryAfterMs?: number } {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || now >= b.resetAt) {
    buckets.set(key, { resetAt: now + WINDOW_MS, count: 1 });
    return { ok: true };
  }
  if (b.count >= MAX_REQ) {
    return { ok: false, retryAfterMs: b.resetAt - now };
  }
  b.count += 1;
  return { ok: true };
}

export async function POST(req: Request) {
  const session = await auth();
  const userId = (session?.user as unknown as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const limited = rateLimit(userId);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Rate limited" },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil((limited.retryAfterMs ?? 0) / 1000)),
        },
      }
    );
  }

  const json = await req.json().catch(() => null);
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "OPENAI_API_KEY not set" }, { status: 500 });
  }

  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const client = new OpenAI({ apiKey });

  const prompt = parsed.data.prompt;

  const completion = await client.chat.completions.create({
    model,
    messages: [
      { role: "system", content: "You are a helpful assistant." },
      { role: "user", content: prompt },
    ],
  });

  const text = completion.choices?.[0]?.message?.content ?? "";
  const usage = completion.usage;

  const record = await prisma.prompt.create({
    data: {
      userId,
      prompt,
      response: text,
      model,
      tokensIn: usage?.prompt_tokens ?? null,
      tokensOut: usage?.completion_tokens ?? null,
    },
    select: {
      id: true,
      prompt: true,
      response: true,
      model: true,
      tokensIn: true,
      tokensOut: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ ok: true, record });
}
