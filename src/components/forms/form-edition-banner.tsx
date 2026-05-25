import type { FormEditionInfo } from "@/lib/forms/editions";
import {
  EDITION_VALIDATION_EXPLAINER,
  validateEdition,
} from "@/lib/forms/editions";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";

interface FormEditionInfoProps {
  formCode: string;
  agency: string;
  edition: FormEditionInfo;
}

const statusConfig = {
  current: {
    badge: "success" as const,
    label: "Current edition",
    card: "border-[var(--success)]/20 bg-[var(--success-soft)]",
  },
  expiring_soon: {
    badge: "warning" as const,
    label: "Check for updates",
    card: "border-[var(--warning)]/20 bg-[var(--warning-soft)]",
  },
  expired: {
    badge: "warning" as const,
    label: "Edition expired",
    card: "border-[var(--danger)]/20 bg-[var(--danger-soft)]",
  },
  unknown: {
    badge: "muted" as const,
    label: "Edition unknown",
    card: "border-[var(--border)] bg-[var(--border-subtle)]",
  },
};

export function FormEditionBanner({
  formCode,
  agency,
  edition,
}: FormEditionInfoProps) {
  const validation = validateEdition(edition);
  const config = statusConfig[validation.status];

  return (
    <section className="space-y-4">
      <div className={cn("rounded-[var(--radius-lg)] border p-5", config.card)}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={config.badge}>{config.label}</Badge>
          <Badge mono>Edition {edition.editionDate}</Badge>
          {edition.ombNumber && <Badge variant="muted">OMB {edition.ombNumber}</Badge>}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]/85">
          {validation.message}
        </p>
        <p className="mt-1.5 text-sm text-[var(--muted)]">{edition.expirationNote}</p>
      </div>

      {edition.hasBarcode && (
        <Card padding="md">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Barcode on this form
          </h3>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex gap-2">
              <dt className="font-medium text-[var(--muted)]">Type</dt>
              <dd className="text-[var(--foreground)]">{edition.barcodeType ?? "PDF417"}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-[var(--muted)]">Encodes</dt>
              <dd className="text-[var(--foreground)]">{edition.barcodeEncodes}</dd>
            </div>
          </dl>
          <p className="text-caption mt-3">
            {agency} scans this barcode at intake to verify the form number and edition date.
          </p>
        </Card>
      )}

      <details className="surface-card group overflow-hidden">
        <summary className="cursor-pointer px-5 py-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--border-subtle)]/50">
          How {agency} knows if your {formCode} is valid
        </summary>
        <div className="border-t border-[var(--border-subtle)] px-5 py-4">
          <ul className="space-y-2.5 text-sm text-[var(--muted)]">
            {EDITION_VALIDATION_EXPLAINER.points.map((point) => (
              <li key={point} className="flex gap-3 leading-relaxed">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          {edition.acceptedEditionsUrl && (
            <a
              href={edition.acceptedEditionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
            >
              View accepted editions on {agency} website →
            </a>
          )}
        </div>
      </details>

      <a
        href={edition.officialDownloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
      >
        Download official blank {formCode} →
      </a>
    </section>
  );
}
