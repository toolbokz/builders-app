import type { ReactNode } from "react";

export function SectionHeading({
    eyebrow,
    title,
    children,
    centered,
}: {
    eyebrow?: string;
    title: string;
    children?: ReactNode;
    centered?: boolean;
}) {
    return (
        <header className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
            {eyebrow ? (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                    {eyebrow}
                </p>
            ) : null}
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                {title}
            </h2>
            {children ? (
                <div className="mt-4 text-pretty text-base leading-7 text-white/60">
                    {children}
                </div>
            ) : null}
        </header>
    );
}
