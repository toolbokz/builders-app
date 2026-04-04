import type { Metadata } from "next";
import Image from "next/image";

import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import {
  IconHome,
  IconHammer,
  IconExpand,
  IconTools,
  IconKitchen,
  IconDeck,
  IconShield,
  IconClock,
  IconCheckCircle,
  IconUsers,
  IconPhone,
  IconMail,
  IconMapPin,
  IconChevronDown,
  IconStar,
} from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import { QuoteForm } from "@/components/QuoteForm";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";

import heroImage from "@/images/builder-1.jpg";
import projectImage1 from "@/images/builder-2.jpg";
import projectImage2 from "@/images/builder-3.jpg";

export const metadata: Metadata = {
  title: "ROC Build | Auckland Builders & Construction Company",
  description:
    "ROC Build are trusted Auckland builders specialising in residential builds, renovations, and general construction. Call 022 676 8816 for a free quote.",
};

const PHONE_DISPLAY = "022 676 8816";
const PHONE_TEL = "+64226768816";

const services = [
  {
    title: "New Builds",
    description:
      "Complete residential construction from foundations to handover. Built to code, on time, and finished to a premium standard.",
    icon: <IconHome className="h-5 w-5" />,
  },
  {
    title: "Renovations",
    description:
      "Transform existing spaces with structural upgrades, modern finishes, and careful attention to your home\u2019s character.",
    icon: <IconHammer className="h-5 w-5" />,
  },
  {
    title: "Extensions & Additions",
    description:
      "Add valuable living space that integrates seamlessly with your existing home \u2014 structurally sound and council-compliant.",
    icon: <IconExpand className="h-5 w-5" />,
  },
  {
    title: "Kitchens & Bathrooms",
    description:
      "Full kitchen and bathroom renovations with quality fixtures, clean tiling, and premium cabinetry installations.",
    icon: <IconKitchen className="h-5 w-5" />,
  },
  {
    title: "Decks & Outdoor Living",
    description:
      "Hardwood and composite decking, pergolas, and outdoor entertainment areas built for Auckland\u2019s climate.",
    icon: <IconDeck className="h-5 w-5" />,
  },
  {
    title: "General Building",
    description:
      "Repairs, maintenance, structural work, and improvements \u2014 handled properly from start to finish.",
    icon: <IconTools className="h-5 w-5" />,
  },
];

const projects = [
  {
    title: "Full Home Renovation",
    location: "Grey Lynn, Auckland",
    description:
      "Complete interior renovation including kitchen, bathroom, and open-plan living conversion.",
    image: heroImage,
    tag: "12 weeks \u00b7 Full renovation",
  },
  {
    title: "New Build Residence",
    location: "Mt Eden, Auckland",
    description:
      "Modern 4-bedroom family home built from the ground up with premium fixtures throughout.",
    image: projectImage1,
    tag: "24 weeks \u00b7 New build",
  },
  {
    title: "Deck & Extension",
    location: "Ponsonby, Auckland",
    description:
      "Rear extension with integrated outdoor living area, kwila deck, and landscaping.",
    image: projectImage2,
    tag: "8 weeks \u00b7 Extension",
  },
];

const testimonials = [
  {
    quote:
      "ROC Build renovated our entire kitchen and bathroom. The quality of workmanship was outstanding \u2014 everything was done right the first time. Communication was clear throughout and they finished ahead of schedule.",
    name: "Sarah & James M.",
    project: "Kitchen & Bathroom Renovation",
  },
  {
    quote:
      "Professional from start to finish. They handled our extension project with real care, kept the site tidy, and delivered exactly what was promised. We wouldn\u2019t hesitate to recommend them.",
    name: "David T.",
    project: "Home Extension, Mt Albert",
  },
  {
    quote:
      "What stood out was the clear communication and reliability. No surprises, no hidden costs, just quality building work delivered on time. Our new deck is exactly what we wanted.",
    name: "Michelle & Aaron K.",
    project: "Deck & Outdoor Living",
  },
];

const faqs = [
  {
    question: "How do I get a quote for my building project?",
    answer:
      "Contact us by phone or through our online form with a brief description of your project. We\u2019ll arrange a free on-site consultation to discuss your requirements, take measurements, and provide a detailed written quote \u2014 typically within 5 business days.",
  },
  {
    question: "What areas of Auckland do you service?",
    answer:
      "We service all of Auckland including Central Auckland, West Auckland, North Shore, South Auckland, and East Auckland. From Orewa to Papakura, we\u2019re happy to discuss your project regardless of location.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Yes. ROC Build is a Licensed Building Practitioner (LBP) registered with the New Zealand government. We carry full public liability insurance and site-specific insurance for every project.",
  },
  {
    question: "How long will my project take?",
    answer:
      "Timelines depend on the scope of work. A bathroom renovation might take 3\u20134 weeks, while a full home build could take 20\u201330 weeks. We provide clear timelines in our quote and keep you updated throughout the process.",
  },
  {
    question: "Do you handle council consents and permits?",
    answer:
      "Yes. We manage the entire consent process on your behalf, including preparing documentation, submitting applications, and coordinating inspections. You won\u2019t need to navigate council requirements on your own.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Consultation",
    description:
      "We visit your site, discuss your vision, and assess the scope of work. No obligations, no pressure.",
  },
  {
    step: "02",
    title: "Detailed Quote",
    description:
      "You receive a clear, itemised quote with transparent pricing. No hidden costs or surprises down the track.",
  },
  {
    step: "03",
    title: "Construction",
    description:
      "Our experienced team delivers your project with quality workmanship, tidy sites, and regular progress updates.",
  },
  {
    step: "04",
    title: "Handover",
    description:
      "We walk through the completed work together, address any details, and ensure you\u2019re completely satisfied.",
  },
];

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-neutral-950">
      <Navbar />

      <main>
        {/* ═══════ HERO ═══════ */}
        <section aria-label="Hero" className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={heroImage}
              alt=""
              fill
              priority
              className="object-cover opacity-20"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/40 via-neutral-950/80 to-neutral-950" />
          </div>

          <Container>
            <div className="relative py-24 sm:py-32 lg:py-40">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
                  Auckland&apos;s Trusted Building Company
                </p>
                <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  We Build Homes That{" "}
                  <span className="text-orange-400">
                    Stand the Test of Time
                  </span>
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
                  From renovations to new builds, ROC Build delivers premium
                  construction with clear communication, reliable timelines, and
                  workmanship you can trust.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <ButtonLink
                    href="#contact"
                    variant="primary"
                    className="px-8 py-4 text-base"
                  >
                    Get a Free Quote
                  </ButtonLink>
                  <ButtonLink
                    href={`tel:${PHONE_TEL}`}
                    variant="secondary"
                    className="px-8 py-4 text-base"
                  >
                    Call {PHONE_DISPLAY}
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* ═══════ STATS BAR ═══════ */}
        <section
          aria-label="Key facts"
          className="border-y border-white/10 bg-neutral-900/50"
        >
          <Container>
            <div className="grid grid-cols-2 gap-6 py-10 sm:py-12 lg:grid-cols-4 lg:gap-8">
              {[
                { value: "15+", label: "Years Experience" },
                { value: "200+", label: "Projects Completed" },
                { value: "5.0\u2605", label: "Google Rating" },
                { value: "LBP", label: "Licensed Builder" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-bold tracking-tight text-orange-400 sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-white/60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* ═══════ SERVICES ═══════ */}
        <section id="services" aria-label="Services">
          <Container>
            <div className="py-20 sm:py-28">
              <div className="text-center">
                <SectionHeading
                  eyebrow="What We Do"
                  title="Construction services built around quality and reliability"
                  centered
                >
                  From full residential builds to specialist renovations, we
                  deliver high-quality construction services across Auckland
                  &mdash; on time, on budget, and built to last.
                </SectionHeading>
              </div>

              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <ServiceCard
                    key={service.title}
                    title={service.title}
                    description={service.description}
                    icon={service.icon}
                  />
                ))}
              </div>

              <div className="mt-12 text-center">
                <ButtonLink href="#contact" variant="secondary">
                  Discuss Your Project
                </ButtonLink>
              </div>
            </div>
          </Container>
        </section>

        {/* ═══════ WHY CHOOSE US ═══════ */}
        <section
          id="about"
          aria-label="Why choose ROC Build"
          className="bg-neutral-900/40"
        >
          <Container>
            <div className="py-20 sm:py-28">
              <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
                <div>
                  <SectionHeading
                    eyebrow="Why ROC Build"
                    title="Auckland builders who do things properly"
                  >
                    We&apos;re not the biggest building company in Auckland
                    &mdash; and that&apos;s by design. We focus on quality over
                    volume, taking on projects we can deliver to the highest
                    standard, with the personal service and direct communication
                    that larger firms can&apos;t match.
                  </SectionHeading>

                  <div className="mt-8 space-y-6">
                    {[
                      {
                        icon: <IconShield className="h-5 w-5" />,
                        title: "Licensed & Insured",
                        desc: "Registered Licensed Building Practitioner with full public liability and project insurance.",
                      },
                      {
                        icon: <IconCheckCircle className="h-5 w-5" />,
                        title: "Quality Workmanship",
                        desc: "Premium materials, clean finishes, and attention to detail on every project we take on.",
                      },
                      {
                        icon: <IconClock className="h-5 w-5" />,
                        title: "Reliable Timelines",
                        desc: "We show up, we follow through, and we keep you informed at every stage of the build.",
                      },
                      {
                        icon: <IconUsers className="h-5 w-5" />,
                        title: "Direct Communication",
                        desc: "You deal directly with the people building your home. No call centres, no middlemen.",
                      },
                    ].map((item) => (
                      <div key={item.title} className="flex gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400 ring-1 ring-orange-500/20">
                          {item.icon}
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-white/60">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="overflow-hidden rounded-2xl border border-white/10">
                    <div className="relative aspect-[4/5]">
                      <Image
                        src={heroImage}
                        alt="ROC Build construction workmanship"
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 50vw, 100vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent" />
                    </div>
                  </div>
                  <div className="absolute -bottom-6 left-4 rounded-xl border border-white/10 bg-neutral-900 p-4 shadow-2xl sm:left-auto sm:-right-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
                        <IconStar className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">5.0 Star Rating</p>
                        <p className="text-xs text-white/60">
                          11 Google Reviews
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* ═══════ FEATURED PROJECTS ═══════ */}
        <section id="projects" aria-label="Featured projects">
          <Container>
            <div className="py-20 sm:py-28">
              <div className="text-center">
                <SectionHeading
                  eyebrow="Our Work"
                  title="Recent projects across Auckland"
                  centered
                >
                  Every project is different, but our commitment to quality and
                  communication stays the same. Here&apos;s a look at some
                  recent work.
                </SectionHeading>
              </div>

              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <div
                    key={project.title}
                    className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-white/20"
                  >
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <span className="inline-block rounded-full bg-neutral-950/60 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-sm">
                          {project.tag}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-semibold tracking-tight">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-orange-400">
                        {project.location}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-white/60">
                        {project.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* ═══════ PROCESS ═══════ */}
        <section aria-label="Our process" className="bg-neutral-900/40">
          <Container>
            <div className="py-20 sm:py-28">
              <div className="text-center">
                <SectionHeading
                  eyebrow="How It Works"
                  title="A straightforward process from start to finish"
                  centered
                >
                  No guesswork, no surprises. We keep things simple and
                  transparent so you always know what&apos;s happening with your
                  project.
                </SectionHeading>
              </div>

              <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {processSteps.map((step, i) => (
                  <div key={step.step} className="relative text-center">
                    {i < processSteps.length - 1 && (
                      <div className="absolute left-1/2 top-8 hidden h-px w-full bg-gradient-to-r from-orange-500/30 to-transparent lg:block" />
                    )}
                    <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10 text-2xl font-bold text-orange-400 ring-1 ring-orange-500/20">
                      {step.step}
                    </div>
                    <h3 className="mt-4 text-base font-semibold">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/60">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* ═══════ TESTIMONIALS ═══════ */}
        <section id="reviews" aria-label="Client reviews">
          <Container>
            <div className="py-20 sm:py-28">
              <div className="text-center">
                <SectionHeading
                  eyebrow="Client Reviews"
                  title="Trusted by Auckland homeowners"
                  centered
                >
                  Don&apos;t take our word for it. Here&apos;s what our clients
                  have to say about working with ROC Build.
                </SectionHeading>
              </div>

              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((t) => (
                  <TestimonialCard
                    key={t.name}
                    quote={t.quote}
                    name={t.name}
                    project={t.project}
                  />
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* ═══════ FAQ ═══════ */}
        <section
          aria-label="Frequently asked questions"
          className="bg-neutral-900/40"
        >
          <Container>
            <div className="py-20 sm:py-28">
              <div className="mx-auto max-w-3xl">
                <div className="text-center">
                  <SectionHeading
                    eyebrow="FAQ"
                    title="Common questions about working with us"
                    centered
                  />
                </div>

                <div className="mt-12 divide-y divide-white/10">
                  {faqs.map((faq) => (
                    <details key={faq.question} className="group">
                      <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left text-sm font-semibold transition-colors hover:text-orange-400">
                        {faq.question}
                        <IconChevronDown className="faq-chevron h-4 w-4 shrink-0 text-white/40 transition-transform duration-200" />
                      </summary>
                      <p className="pb-5 text-sm leading-7 text-white/60">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* ═══════ CONTACT / CTA ═══════ */}
        <section id="contact" aria-label="Get a quote">
          <Container>
            <div className="py-20 sm:py-28">
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                <div>
                  <SectionHeading
                    eyebrow="Get Started"
                    title="Ready to discuss your building project?"
                  >
                    Whether you&apos;re planning a renovation, extension, or new
                    build, we&apos;d love to hear about your project. Get in
                    touch for a free, no-obligation consultation and quote.
                  </SectionHeading>

                  <div className="mt-8 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400">
                        <IconPhone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-white/50">
                          Call us
                        </p>
                        <a
                          href={`tel:${PHONE_TEL}`}
                          className="text-sm font-semibold transition-colors hover:text-orange-400"
                        >
                          {PHONE_DISPLAY}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400">
                        <IconMail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-white/50">
                          Email
                        </p>
                        <a
                          href="mailto:info@rocbuild.co.nz"
                          className="text-sm font-semibold transition-colors hover:text-orange-400"
                        >
                          info@rocbuild.co.nz
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400">
                        <IconMapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-white/50">
                          Based in
                        </p>
                        <p className="text-sm font-semibold">
                          Auckland, New Zealand
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                    <h3 className="text-sm font-semibold">
                      What happens next?
                    </h3>
                    <ol className="mt-3 space-y-2 text-sm text-white/60">
                      <li className="flex gap-3">
                        <span className="font-semibold text-orange-400">
                          1.
                        </span>
                        We&apos;ll review your enquiry and call you within 24
                        hours
                      </li>
                      <li className="flex gap-3">
                        <span className="font-semibold text-orange-400">
                          2.
                        </span>
                        We arrange a free on-site consultation at your
                        convenience
                      </li>
                      <li className="flex gap-3">
                        <span className="font-semibold text-orange-400">
                          3.
                        </span>
                        You receive a detailed, transparent quote within 5
                        business days
                      </li>
                    </ol>
                  </div>
                </div>

                <div>
                  <QuoteForm />
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="border-t border-white/10 bg-neutral-950">
        <Container>
          <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
            <div className="sm:col-span-2 lg:col-span-1">
              <p className="text-lg font-bold tracking-tight">
                ROC <span className="text-orange-400">Build</span>
              </p>
              <p className="mt-3 text-sm leading-6 text-white/60">
                Premium residential construction, renovations, and building
                services across Auckland.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/40">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/60">
                {[
                  "New Builds",
                  "Renovations",
                  "Extensions",
                  "Kitchens & Bathrooms",
                  "Decks & Outdoor",
                  "General Building",
                ].map((s) => (
                  <li key={s}>
                    <a
                      href="#services"
                      className="transition-colors hover:text-white"
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/40">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/60">
                <li>
                  <a
                    href="#about"
                    className="transition-colors hover:text-white"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    className="transition-colors hover:text-white"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#reviews"
                    className="transition-colors hover:text-white"
                  >
                    Reviews
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="transition-colors hover:text-white"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/40">
                Contact
              </h3>
              <div className="mt-4 space-y-2.5 text-sm text-white/60">
                <p>
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="font-semibold text-white transition-colors hover:text-orange-400"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:info@rocbuild.co.nz"
                    className="transition-colors hover:text-white"
                  >
                    info@rocbuild.co.nz
                  </a>
                </p>
                <p>Auckland, New Zealand</p>
                <p className="pt-2 text-xs text-white/40">
                  Mon&ndash;Fri: 7 am&ndash;5 pm
                  <br />
                  Sat: By appointment
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
            <p>
              &copy; {new Date().getFullYear()} ROC Build. All rights reserved.
            </p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
