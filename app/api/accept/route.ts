import { NextResponse } from 'next/server';
import { sendAcceptanceEmail } from '@/lib/email';

// UUID v4 regex
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

interface AcceptanceRequest {
  accepted: boolean;
  timestamp: string;
  idempotencyKey: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<AcceptanceRequest>;

    // ── Validate ──────────────────────────────────────────
    if (body.accepted !== true) {
      return NextResponse.json(
        { error: 'accepted must be true' },
        { status: 400 },
      );
    }

    if (!body.timestamp || isNaN(Date.parse(body.timestamp))) {
      return NextResponse.json(
        { error: 'Invalid timestamp — expected ISO 8601' },
        { status: 400 },
      );
    }

    if (!body.idempotencyKey || !UUID_RE.test(body.idempotencyKey)) {
      return NextResponse.json(
        { error: 'Invalid idempotency key format' },
        { status: 400 },
      );
    }

    // ── Send email ────────────────────────────────────────
    const result = await sendAcceptanceEmail(body.idempotencyKey);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Failed to send email', detail: result.errorDetail ?? null },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      emailId: result.emailId,
    });
  } catch (err) {
    console.error('Accept route error:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}
