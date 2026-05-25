import { PRICING_MESSAGE, formatPrice } from "@/lib/pricing";
import { cn } from "@/lib/cn";

export function PricingAnnouncement({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--accent)]/15 bg-[var(--accent-soft)]",
        compact ? "p-5 sm:p-6" : "p-7 sm:p-8"
      )}
      role="note"
    >
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[var(--accent)]/5 blur-2xl" aria-hidden="true" />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--accent)] text-sm font-semibold text-white shadow-sm"
          aria-hidden="true"
        >
          {formatPrice()}
        </div>
        <div>
          <p className={cn("font-semibold tracking-tight text-[var(--foreground)]", compact ? "text-base" : "text-lg")}>
            {PRICING_MESSAGE.headline}
          </p>
          <p className={cn("mt-2 leading-relaxed text-[var(--muted)]", compact ? "text-sm" : "text-[0.9375rem]")}>
            {PRICING_MESSAGE.body}
          </p>
          <p className={cn("mt-3 font-medium text-[var(--foreground)]", compact ? "text-sm" : "text-[0.9375rem]")}>
            {PRICING_MESSAGE.cta}
          </p>
          {!compact && (
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted-soft)]">
              You do not need to pay hundreds or thousands to a lawyer or form-filling
              service just to have someone type your information into a PDF.
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
