import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
        return NextResponse.json(
            { ok: false, error: "Invalid payload" },
            { status: 400 },
        );
    }

    const { name, phone, email, service, message } = body as Record<string, unknown>;

    const safe = {
        name: typeof name === "string" ? name.slice(0, 120) : "",
        phone: typeof phone === "string" ? phone.slice(0, 60) : "",
        email: typeof email === "string" ? email.slice(0, 200) : "",
        service: typeof service === "string" ? service.slice(0, 100) : "",
        message: typeof message === "string" ? message.slice(0, 1000) : "",
    };

    // Placeholder endpoint for a real email/CRM integration.
    // Keeps the site runnable while enabling a simple quote form UX.
    console.log("[ROC Build] Quote enquiry:", safe);

    return NextResponse.json({ ok: true });
}
