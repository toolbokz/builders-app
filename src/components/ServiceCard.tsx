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
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-start gap-3">
                {icon ? (
                    <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400 ring-1 ring-orange-500/20">
                        {icon}
                    </div>
                ) : null}
                <div>
                    <h3 className="text-base font-semibold tracking-tight">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-white/75">{description}</p>
                </div>
            </div>
        </div>
    );
}
