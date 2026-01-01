import { Container } from "@/components/Container";

export function TrustBar() {
    return (
        <section aria-label="Trust" className="border-y border-white/10 bg-neutral-950">
            <Container>
                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 py-4 text-center text-sm">
                    <div className="flex items-center gap-2">
                        <span className="text-orange-400" aria-hidden>
                            ★★★★★
                        </span>
                        <span className="font-semibold">5.0</span>
                        <span className="text-white/70">Google Rating</span>
                    </div>
                    <span className="text-white/25" aria-hidden>
                        |
                    </span>
                    <p className="text-white/80">
                        <span className="font-semibold">11</span> Google Reviews
                    </p>
                    <span className="text-white/25" aria-hidden>
                        |
                    </span>
                    <p className="text-white/80">Auckland Builders</p>
                </div>
            </Container>
        </section>
    );
}
