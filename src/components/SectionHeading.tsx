import type { ReactNode } from "react";

export function SectionHeading({
    eyebrow,
    title,
    children,
}: {
    eyebrow?: string;
    title: string;
    children?: ReactNode;
}) {
    return (
        <header className="max-w-2xl">
            {eyebrow ? (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                    {eyebrow}
                </p>
            ) : null}
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                {title}
            </h2>
            {children ? (
                <div className="mt-3 text-pretty text-sm leading-6 text-white/75">
                    {children}
                </div>
            ) : null}
        </header>
    );
}
