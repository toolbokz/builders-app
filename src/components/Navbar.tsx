"use client";

import Link from "next/link";
import { useState } from "react";

import { Container } from "@/components/Container";

const navItems: Array<{ href: string; label: string }> = [
    { href: "#services", label: "Services" },
    { href: "#projects", label: "Projects" },
    { href: "#about", label: "About" },
    { href: "#reviews", label: "Reviews" },
    { href: "#contact", label: "Contact" },
];

export function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur-xl">
            <Container>
                <div className="flex h-18 items-center justify-between gap-4">
                    <Link
                        href="#top"
                        className="text-lg font-bold tracking-tight"
                        aria-label="ROC Build — Home"
                    >
                        ROC <span className="text-orange-400">Build</span>
                    </Link>

                    <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm font-medium text-white/60 transition-colors hover:text-white"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link
                            href="#contact"
                            className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-orange-400"
                        >
                            Get a Quote
                        </Link>
                    </nav>

                    <button
                        type="button"
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white md:hidden"
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                        aria-label="Toggle navigation menu"
                    >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            {open ? (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {open && (
                    <nav className="border-t border-white/10 pb-4 pt-2 md:hidden" aria-label="Mobile navigation">
                        <div className="flex flex-col gap-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                                    onClick={() => setOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <Link
                                href="#contact"
                                className="mt-2 rounded-lg bg-orange-500 px-5 py-2.5 text-center text-sm font-semibold text-neutral-950 transition-colors hover:bg-orange-400"
                                onClick={() => setOpen(false)}
                            >
                                Get a Free Quote
                            </Link>
                        </div>
                    </nav>
                )}
            </Container>
        </header>
    );
}
