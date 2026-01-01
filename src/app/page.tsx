import type { Metadata } from "next";
import Image from "next/image";

import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { IconExpand, IconHammer, IconHome, IconTools } from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import { QuoteForm } from "@/components/QuoteForm";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TrustBar } from "@/components/TrustBar";

import heroImage from "@/images/builder-1.jpg";
import aboutImage from "@/images/builder-2.jpg";
import ctaImage from "@/images/builder-3.jpg";

export const metadata: Metadata = {
  title: "ROC Build | Auckland Builders & Construction Company",
  description:
    "ROC Build are trusted Auckland builders specialising in residential builds, renovations, and general construction. Call 022 676 8816 for a free quote.",
};

const PHONE_DISPLAY = "022 676 8816";
const PHONE_TEL = "+64226768816";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-neutral-950">
      <Navbar />

      <main>
        {/* 1) HERO */}
        <section aria-label="Hero">
          <Container>
            <div className="py-14 sm:py-20">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/65">
                    Premium • Tough • Reliable
                  </p>
                  <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                    Trusted Auckland Builders for Quality Construction & Renovations
                  </h1>
                  <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-white/75">
                    Reliable local builders delivering high-quality workmanship.
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <ButtonLink href="#contact" variant="primary">
                      Get a Free Quote
                    </ButtonLink>
                    <ButtonLink href={`tel:${PHONE_TEL}`} variant="secondary">
                      Call {PHONE_DISPLAY}
                    </ButtonLink>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                    <div className="relative aspect-[4/5]">
                      <Image
                        src={heroImage}
                        alt="ROC Build builder on site in Auckland"
                        fill
                        priority
                        className="object-cover"
                        sizes="(min-width: 1024px) 420px, 100vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-neutral-950/10 to-transparent" />
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                        Auckland Builders
                      </p>
                      <p className="mt-1 text-sm font-semibold tracking-tight">
                        Quality work. Clear communication. Done properly.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 2) TRUST BAR */}
        <TrustBar />

        {/* 3) SERVICES */}
        <section id="services" aria-label="Services">
          <Container>
            <div className="py-14 sm:py-20">
              <SectionHeading
                eyebrow="Services"
                title="Construction services built to last"
              >
                From full residential builds to renovations, extensions, and general
                building work, ROC Build provides high-quality construction services
                across Auckland.
              </SectionHeading>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <ServiceCard
                  title="Residential Builds"
                  description="New builds delivered with tight coordination, clear timelines, and premium workmanship."
                  icon={<IconHome className="h-5 w-5" />}
                />
                <ServiceCard
                  title="Renovations"
                  description="Upgrade kitchens, bathrooms, and interiors with reliable trades and clean finishes."
                  icon={<IconHammer className="h-5 w-5" />}
                />
                <ServiceCard
                  title="Extensions"
                  description="Add space the right way—structurally sound, compliant, and seamless with your home."
                  icon={<IconExpand className="h-5 w-5" />}
                />
                <ServiceCard
                  title="General Building"
                  description="Repairs, improvements, and building work handled properly, start to finish."
                  icon={<IconTools className="h-5 w-5" />}
                />
              </div>
            </div>
          </Container>
        </section>

        {/* 4) ABOUT / VALUE */}
        <section id="about" aria-label="About">
          <Container>
            <div className="py-14 sm:py-20">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <SectionHeading
                    eyebrow="ROC Build"
                    title="Local Auckland builders focused on quality, reliability, and clear communication"
                  >
                    ROC Build is an Auckland-based construction company known for
                    quality workmanship, reliability, and clear communication. We
                    work closely with our clients to deliver strong, long-lasting
                    results that add real value to their homes.
                  </SectionHeading>

                  <p className="mt-6 text-sm leading-6 text-white/75">
                    Local Auckland builders focused on quality, clear communication,
                    and getting the job done right — on time and on budget.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5">
                    <div className="relative aspect-[16/11]">
                      <Image
                        src={aboutImage}
                        alt="Construction workmanship and tools"
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 420px, 100vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/55 to-transparent" />
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <h3 className="text-sm font-semibold tracking-tight">
                      What you can expect
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm leading-6 text-white/75">
                      <li>
                        <span className="font-semibold text-white">Quality</span>
                        <span className="text-white/60"> — premium finishes and solid structure.</span>
                      </li>
                      <li>
                        <span className="font-semibold text-white">Reliability</span>
                        <span className="text-white/60"> — show up, follow through, no excuses.</span>
                      </li>
                      <li>
                        <span className="font-semibold text-white">Communication</span>
                        <span className="text-white/60"> — clear updates so you’re never guessing.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 5) REVIEWS */}
        <section aria-label="Reviews">
          <Container>
            <div className="py-14 sm:py-20">
              <SectionHeading eyebrow="Reviews" title="5-star rated by Auckland clients">
                5.0 ⭐ rating (11 reviews). Quality work, tidy sites, and
                straightforward communication.
              </SectionHeading>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <TestimonialCard quote="Excellent workmanship and communication." />
                <TestimonialCard quote="Professional, reliable, and easy to deal with." />
                <TestimonialCard quote="Great finish, on time, and clear pricing from the start." />
              </div>
            </div>
          </Container>
        </section>

        {/* 6) CTA BLOCK */}
        <section id="contact" aria-label="Contact">
          <Container>
            <div className="py-14 sm:py-20">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
                <div className="pointer-events-none absolute inset-0">
                  <Image
                    src={ctaImage}
                    alt=""
                    fill
                    className="object-cover opacity-15"
                    sizes="100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/60 to-neutral-950/80" />
                </div>

                <div className="relative">
                  <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                    Ready to start your project?
                  </h2>
                  <p className="mt-3 text-pretty text-sm leading-6 text-white/75">
                    Call {PHONE_DISPLAY} or request a free quote today. Servicing
                    Auckland.
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <ButtonLink href={`tel:${PHONE_TEL}`} variant="primary">
                      Call {PHONE_DISPLAY}
                    </ButtonLink>
                    <ButtonLink href="#contact" variant="secondary">
                      Get a Free Quote
                    </ButtonLink>
                  </div>

                  <QuoteForm />
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      {/* 7) FOOTER */}
      <footer className="border-t border-white/10">
        <Container>
          <div className="py-10 text-sm text-white/75">
            <p className="text-base font-semibold tracking-tight text-white">
              ROC <span className="text-orange-400">Build</span>
            </p>
            <p className="mt-2">10 Waitati Place, New Windsor, Auckland</p>
            <p className="mt-2">
              <a
                className="font-semibold text-white hover:underline hover:underline-offset-4"
                href={`tel:${PHONE_TEL}`}
              >
                {PHONE_DISPLAY}
              </a>
            </p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
