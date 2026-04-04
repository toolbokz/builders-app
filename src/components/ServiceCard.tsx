import type { ReactNode } from "react";

export function ServiceCard({
    title,
    description,
    icon,
}: {
    title: string;
    description: string;
    icon?: ReactNode;
}) {
    return (
        <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-orange-500/30 hover:bg-white/[0.06]">
            {icon ? (
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 ring-1 ring-orange-500/20 transition-colors group-hover:bg-orange-500/15">
                    {icon}
                </div>
            ) : null}
            <h3 className="mt-4 text-lg font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/60">{description}</p>
        </div>
    );
}
