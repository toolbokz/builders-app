import { IconStar } from "@/components/Icons";

export function TestimonialCard({
    quote,
    name,
    project,
}: {
    quote: string;
    name?: string;
    project?: string;
}) {
    return (
        <figure className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex gap-1 text-orange-400">
                {Array.from({ length: 5 }).map((_, i) => (
                    <IconStar key={i} className="h-4 w-4" />
                ))}
            </div>
            <blockquote className="mt-4 flex-1 text-sm leading-7 text-white/80">
                &ldquo;{quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 border-t border-white/10 pt-4">
                <p className="text-sm font-semibold">{name ?? "Auckland Homeowner"}</p>
                {project ? (
                    <p className="mt-0.5 text-xs text-white/50">{project}</p>
                ) : null}
            </figcaption>
        </figure>
    );
}
