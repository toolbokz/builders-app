export function TestimonialCard({
    quote,
    name,
}: {
    quote: string;
    name?: string;
}) {
    return (
        <figure className="rounded-xl border border-white/10 bg-white/5 p-5">
            <blockquote className="text-sm leading-6 text-white/85">
                “{quote}”
            </blockquote>
            <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
                {name ?? "Auckland homeowner"}
            </figcaption>
        </figure>
    );
}
