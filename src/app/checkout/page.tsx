"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { Disclaimer } from "@/components/layout/disclaimer";
import { PrivacyNotice } from "@/components/layout/privacy-notice";
import { PricingAnnouncement } from "@/components/marketing/pricing-announcement";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getFormById } from "@/lib/forms/catalog";
import { formatPrice } from "@/lib/pricing";
import { markFormPaid } from "@/lib/payment/storage";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const formId = searchParams.get("form") ?? "";
  const form = getFormById(formId);
  const [processing, setProcessing] = useState(false);

  if (!form) {
    return (
      <Card padding="lg" className="text-center">
        <p className="text-[var(--muted)]">Form not found.</p>
        <ButtonLink href="/forms" variant="outline" className="mt-4">
          Browse forms
        </ButtonLink>
      </Card>
    );
  }

  async function handlePayment() {
    if (!form?.href) return;
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 800));
    markFormPaid(formId);
    router.push(`${form.href}/review?paid=1`);
  }

  const benefits = [
    "Completed PDF with current accepted edition",
    "Valid barcode (where applicable)",
    "Personalized document checklist",
    "Unlimited re-downloads for this form",
  ];

  return (
    <div className="mx-auto max-w-md space-y-6 animate-fade-in">
      <PricingAnnouncement compact />

      <Card padding="lg">
        <p className="text-overline">Checkout</p>
        <h1 className="text-heading mt-2 text-[var(--foreground)]">Complete your order</h1>
        <p className="text-caption mt-2">
          One-time payment to download your completed form.
        </p>

        <dl className="mt-8 space-y-4 border-t border-[var(--border-subtle)] pt-6">
          <div className="flex justify-between gap-4 text-sm">
            <dt className="text-[var(--muted)]">Form</dt>
            <dd className="text-right font-medium text-[var(--foreground)]">
              {form.code} — {form.title}
            </dd>
          </div>
          {form.edition && (
            <div className="flex items-center justify-between text-sm">
              <dt className="text-[var(--muted)]">Edition</dt>
              <dd>
                <Badge mono>{form.edition.editionDate}</Badge>
              </dd>
            </div>
          )}
          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
            <dt className="font-medium text-[var(--foreground)]">Total</dt>
            <dd className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
              {formatPrice()}
            </dd>
          </div>
        </dl>

        <ul className="mt-8 space-y-3">
          {benefits.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-[var(--muted)]">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--success-soft)] text-[var(--success)]">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2 6l2.5 2.5L10 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {item}
            </li>
          ))}
        </ul>

        <Button onClick={handlePayment} disabled={processing} fullWidth className="mt-8">
          {processing ? "Processing…" : `Pay ${formatPrice()} securely`}
        </Button>

        <p className="text-caption mt-4 text-center">
          Secure payment via Stripe (coming soon). Currently in demo mode.
        </p>
      </Card>

      <Disclaimer />
      <PrivacyNotice compact />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <PageShell size="sm" mainClassName="py-10 sm:py-14">
      <Suspense
        fallback={
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--accent)]" />
          </div>
        }
      >
        <CheckoutContent />
      </Suspense>
    </PageShell>
  );
}
