import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Card, SectionHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Disclaimer } from "@/components/layout/disclaimer";
import { PrivacyNotice } from "@/components/layout/privacy-notice";
import { PricingAnnouncement } from "@/components/marketing/pricing-announcement";
import { CategoryCard } from "@/components/forms/category-card";
import { FormCard } from "@/components/forms/form-card";
import { formCategories, getAvailableForms } from "@/lib/forms/catalog";
import { formatPrice } from "@/lib/pricing";

const features = [
  {
    title: "Guided questionnaire",
    description:
      "Plain-language questions with smart conditional logic — only see what's relevant to you.",
    icon: "01",
  },
  {
    title: "PDF autofill",
    description:
      "Answers map to official government form fields. Download a completed PDF ready for review.",
    icon: "02",
  },
  {
    title: "Document checklist",
    description:
      "Get a personalized list of supporting documents based on your specific answers.",
    icon: "03",
  },
  {
    title: "Save your progress",
    description:
      "Pick up where you left off. Answers stay on your device only — BridgeForm keeps none of your records.",
    icon: "04",
  },
];

const trustSignals = [
  "Current edition forms",
  "Valid barcodes",
  `${formatPrice()} per download`,
  "We keep no records",
];

export default function Home() {
  const availableForms = getAvailableForms();

  return (
    <div className="flex min-h-full flex-col bg-[var(--background)]">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="hero-gradient grid-pattern relative overflow-hidden border-b border-[var(--border)]">
          <Container size="xl" className="relative py-20 sm:py-28 lg:py-32">
            <div className="mx-auto max-w-3xl text-center animate-fade-in">
              <Badge variant="accent" className="mb-6">
                Government form preparation
              </Badge>
              <h1 className="text-display text-[var(--foreground)]">
                Any government form,{" "}
                <span className="text-[var(--accent)]">simplified</span>
              </h1>
              <p className="text-body mx-auto mt-6 max-w-xl text-lg leading-relaxed">
              Complete immigration, tax, passport, business, and benefits
              paperwork with plain-language guidance, autofilled PDFs, and
              personalized checklists.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink href="/forms" size="lg">
                  Browse all forms
                </ButtonLink>
                <ButtonLink href="/forms/n400" variant="secondary" size="lg">
                  Start N-400
                </ButtonLink>
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                {trustSignals.map((signal) => (
                  <span
                    key={signal}
                    className="flex items-center gap-2 text-sm text-[var(--muted)]"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--success-soft)] text-[var(--success)]">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M2 6l2.5 2.5L10 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {signal}
                  </span>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Pricing */}
        <Container size="md" className="space-y-4 py-12 sm:py-16">
          <PricingAnnouncement />
          <PrivacyNotice />
        </Container>

        {/* Categories */}
        <section className="border-t border-[var(--border-subtle)] bg-[var(--surface)] py-16 sm:py-20">
          <Container size="xl">
            <SectionHeader
              overline="Categories"
              title="Find the form you need"
              description="From USCIS to the IRS — browse by category and get started in minutes."
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {formCategories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </Container>
        </section>

        {/* How it works */}
        <section className="py-16 sm:py-20">
          <Container size="xl">
            <SectionHeader
              overline="How it works"
              title="Premium form completion, step by step"
              description="A calm, guided experience designed to reduce errors and save time."
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {features.map((feature) => (
                <Card key={feature.title} padding="md" className="group">
                  <span className="text-overline font-mono">{feature.icon}</span>
                  <h3 className="mt-3 text-subheading text-[var(--foreground)]">
                    {feature.title}
                  </h3>
                  <p className="text-caption mt-2 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        {/* Available forms */}
        {availableForms.length > 0 && (
          <section className="border-t border-[var(--border-subtle)] bg-[var(--surface)] py-16 sm:py-20">
            <Container size="xl">
              <SectionHeader
                overline="Available now"
                title="Ready to complete today"
                action={
                  <Link
                    href="/forms"
                    className="text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                  >
                    View all forms →
                  </Link>
                }
              />
              <div className="mt-10 space-y-4">
                {availableForms.map((form) => (
                  <FormCard key={form.id} form={form} />
                ))}
              </div>
            </Container>
          </section>
        )}

        {/* Disclaimer */}
        <Container size="md" className="pb-16 sm:pb-20">
          <Disclaimer />
        </Container>
      </main>

      <Footer />
    </div>
  );
}
