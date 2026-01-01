import Link from "next/link";

import { Container } from "@/components/Container";

const navItems: Array<{ href: string; label: string }> = [
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
];

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur">
            <Container>
                <div className="flex h-16 items-center justify-between gap-4">
                    <Link
                        href="#top"
                        className="text-base font-semibold tracking-tight"
                        aria-label="ROC Build"
                    >
                        ROC <span className="text-orange-400">Build</span>
                    </Link>

                    <nav aria-label="Primary" className="flex items-center gap-6">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm font-medium text-white/80 hover:text-white"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </Container>
        </header>
    );
}
