"use client";

import { useId, useState } from "react";

type Status =
    | { type: "idle" }
    | { type: "submitting" }
    | { type: "success" }
    | { type: "error"; message: string };

const inputClasses =
    "mt-1.5 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-orange-500/50 focus:outline-none focus:ring-2 focus:ring-orange-500/20";

const labelClasses = "block text-sm font-medium text-white/70";

export function QuoteForm() {
    const nameId = useId();
    const phoneId = useId();
    const emailId = useId();
    const serviceId = useId();
    const messageId = useId();

    const [status, setStatus] = useState<Status>({ type: "idle" });

    async function onSubmit(formData: FormData) {
        const name = String(formData.get("name") ?? "").trim();
        const phone = String(formData.get("phone") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const service = String(formData.get("service") ?? "").trim();
        const message = String(formData.get("message") ?? "").trim();

        if (!name || !phone) {
            setStatus({ type: "error", message: "Please add your name and phone number." });
            return;
        }

        setStatus({ type: "submitting" });

        try {
            const res = await fetch("/api/quote", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, phone, email, service, message }),
            });

            if (!res.ok) {
                throw new Error("Request failed");
            }

            setStatus({ type: "success" });
        } catch {
            setStatus({
                type: "error",
                message: "Could not send your request. Please call 022 676 8816.",
            });
        }
    }

    if (status.type === "success") {
        return (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-green-500/20 bg-green-500/[0.04] p-10 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-400">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="mt-4 text-lg font-semibold">Quote Request Sent</h3>
                <p className="mt-2 text-sm text-white/60">
                    Thanks for getting in touch. We&apos;ll review your enquiry and call you within 24 hours.
                </p>
            </div>
        );
    }

    return (
        <form
            action={onSubmit}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
            aria-label="Request a free quote"
        >
            <h3 className="text-lg font-semibold tracking-tight">Request a Free Quote</h3>
            <p className="mt-1 text-sm text-white/50">
                Tell us about your project and we&apos;ll get back to you within 24 hours.
            </p>

            <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor={nameId} className={labelClasses}>
                            Name *
                        </label>
                        <input
                            id={nameId}
                            name="name"
                            autoComplete="name"
                            required
                            className={inputClasses}
                            placeholder="Your full name"
                        />
                    </div>
                    <div>
                        <label htmlFor={phoneId} className={labelClasses}>
                            Phone *
                        </label>
                        <input
                            id={phoneId}
                            name="phone"
                            inputMode="tel"
                            autoComplete="tel"
                            required
                            className={inputClasses}
                            placeholder="022 000 0000"
                        />
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor={emailId} className={labelClasses}>
                            Email
                        </label>
                        <input
                            id={emailId}
                            name="email"
                            type="email"
                            autoComplete="email"
                            className={inputClasses}
                            placeholder="you@example.com"
                        />
                    </div>
                    <div>
                        <label htmlFor={serviceId} className={labelClasses}>
                            Service
                        </label>
                        <select
                            id={serviceId}
                            name="service"
                            className={inputClasses + " appearance-none"}
                            defaultValue=""
                        >
                            <option value="" disabled>
                                Select a service
                            </option>
                            <option>New Build</option>
                            <option>Renovation</option>
                            <option>Extension</option>
                            <option>Kitchen or Bathroom</option>
                            <option>Deck or Outdoor</option>
                            <option>General Building</option>
                            <option>Other</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label htmlFor={messageId} className={labelClasses}>
                        Project Details
                    </label>
                    <textarea
                        id={messageId}
                        name="message"
                        rows={4}
                        className={inputClasses + " resize-none"}
                        placeholder="Tell us about your project — scope, location, timeframe, budget range..."
                    />
                </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                    type="submit"
                    disabled={status.type === "submitting"}
                    className="inline-flex items-center justify-center rounded-lg bg-orange-500 px-6 py-3.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-orange-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 disabled:opacity-60"
                >
                    {status.type === "submitting" ? "Sending\u2026" : "Send Quote Request"}
                </button>

                {status.type === "error" ? (
                    <p className="text-sm text-orange-300">{status.message}</p>
                ) : (
                    <p className="text-xs text-white/40">
                        Prefer to talk? Call 022 676 8816
                    </p>
                )}
            </div>
        </form>
    );
}
