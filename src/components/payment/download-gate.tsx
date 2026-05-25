"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/pricing";
import { isFormPaid } from "@/lib/payment/storage";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PrivacyNotice } from "@/components/layout/privacy-notice";
import { cn } from "@/lib/cn";

interface DownloadGateProps {
  formId: string;
  formCode: string;
  onDownload: () => void;
  downloading: boolean;
  downloadError: string | null;
}

export function DownloadGate({
  formId,
  formCode,
  onDownload,
  downloading,
  downloadError,
}: DownloadGateProps) {
  const [paid, setPaid] = useState(false);

  useEffect(() => {
    setPaid(isFormPaid(formId));
  }, [formId]);

  if (!paid) {
    return (
      <Card
        padding="md"
        className="border-[var(--accent)]/15 bg-[var(--accent-soft)]/40"
      >
        <h3 className="text-subheading text-[var(--foreground)]">
          Download your filled {formCode}
        </h3>
        <p className="text-caption mt-2 leading-relaxed">
          One-time fee of {formatPrice()} to generate and download your completed PDF
          with the current accepted edition and barcode.
        </p>
        <p className="mt-3 text-sm text-[var(--muted)]">
          Don&apos;t pay hundreds or thousands for basic form filling — BridgeForm
          handles the administrative work for {formatPrice()}.
        </p>
        <ButtonLink
          href={`/checkout?form=${formId}`}
          className="mt-6"
        >
          Pay {formatPrice()} & download
        </ButtonLink>
        <p className="text-caption mt-4">
          We keep none of your records. Your answers are never stored on our servers.
        </p>
      </Card>
    );
  }

  return (
    <div>
      <div className="rounded-[var(--radius-md)] border border-[var(--success)]/20 bg-[var(--success-soft)] px-4 py-3 text-sm text-[var(--success)]">
        Payment complete — you can download your filled form.
      </div>
      <Button onClick={onDownload} disabled={downloading} className="mt-4">
        {downloading ? "Generating PDF…" : `Download filled ${formCode} PDF`}
      </Button>
      {downloadError && (
        <p
          className={cn(
            "mt-4 rounded-[var(--radius-md)] border border-[var(--warning)]/20",
            "bg-[var(--warning-soft)] px-4 py-3 text-sm text-[var(--warning)]"
          )}
          role="alert"
        >
          {downloadError}
        </p>
      )}
    </div>
  );
}
