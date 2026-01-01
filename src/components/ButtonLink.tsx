import Link from "next/link";
import type { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary";

type Props = ComponentProps<typeof Link> & {
    variant?: ButtonVariant;
};

const base =
    "inline-flex items-center justify-center rounded-md px-4 py-3 text-sm font-semibold tracking-tight transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950";

const variants: Record<ButtonVariant, string> = {
    primary:
        "bg-orange-500 text-neutral-950 hover:bg-orange-400 active:bg-orange-600",
    secondary:
        "bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/15 active:bg-white/10",
};

export function ButtonLink({ variant = "primary", className, ...props }: Props) {
    return (
        <Link
            {...props}
            className={[base, variants[variant], className].filter(Boolean).join(" ")}
        />
    );
}
