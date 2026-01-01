"use client";

import { useId, useState } from "react";

type Status =
    | { type: "idle" }
    | { type: "submitting" }
    | { type: "success" }
    | { type: "error"; message: string };

export function QuoteForm() {
    const nameId = useId();
    const phoneId = useId();
    const messageId = useId();

    const [status, setStatus] = useState<Status>({ type: "idle" });

    async function onSubmit(formData: FormData) {
        const name = String(formData.get("name") ?? "").trim();
        const phone = String(formData.get("phone") ?? "").trim();
        const message = String(formData.get("message") ?? "").trim();

        if (!name || !phone) {
            setStatus({ type: "error", message: "Please add your name and phone." });
            return;
        }

        setStatus({ type: "submitting" });

        try {
            const res = await fetch("/api/quote", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, phone, message }),
            });

            if (!res.ok) {
                throw new Error("Request failed");
            }

            setStatus({ type: "success" });
        } catch {
            setStatus({
                type: "error",
                message: "Couldn’t send your request. Please call 022 676 8816.",
            });
        }
    }

    return (
        <form
            action={onSubmit}
            className="mt-6 grid gap-3 rounded-xl border border-white/10 bg-neutral-950/40 p-4"
            aria-label="Quote enquiry form"
        >
            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label
                        htmlFor={nameId}
                        className="block text-xs font-semibold uppercase tracking-[0.18em] text-white/70"
                    >
                        Name
                    </label>
                    <input
                        id={nameId}
                        name="name"
                        autoComplete="name"
                        className="mt-2 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder="Your name"
                    />
                </div>
                <div>
                    <label
                        htmlFor={phoneId}
                        className="block text-xs font-semibold uppercase tracking-[0.18em] text-white/70"
                    >
                        Phone
                    </label>
                    <input
                        id={phoneId}
                        name="phone"
                        inputMode="tel"
                        autoComplete="tel"
                        className="mt-2 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder="022 676 8816"
                    />
                </div>
            </div>

            <div>
                <label
                    htmlFor={messageId}
                    className="block text-xs font-semibold uppercase tracking-[0.18em] text-white/70"
                >
                    What do you need?
                </label>
                <textarea
                    id={messageId}
                    name="message"
                    rows={4}
                    className="mt-2 w-full resize-none rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Tell us about your project (renovation, extension, repairs, timeframe, location…)"
                />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-md bg-orange-500 px-4 py-3 text-sm font-semibold tracking-tight text-neutral-950 transition hover:bg-orange-400 active:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 disabled:opacity-60"
                    disabled={status.type === "submitting" || status.type === "success"}
                >
                    {status.type === "submitting"
                        ? "Sending…"
                        : status.type === "success"
                            ? "Sent — we’ll call you"
                            : "Get a Free Quote"}
                </button>

                <p className="text-xs text-white/65">
                    {status.type === "error" ? (
                        <span className="text-orange-300">{status.message}</span>
                    ) : (
                        "Prefer to talk? Call 022 676 8816."
                    )}
                </p>
            </div>
        </form>
    );
}
