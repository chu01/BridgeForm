import { PRIVACY_MESSAGE } from "@/lib/privacy";
import { cn } from "@/lib/cn";

export function PrivacyNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      className={cn(
        "rounded-[var(--radius-lg)] border border-[var(--foreground)]/10 bg-[var(--surface)]",
        compact ? "p-4" : "p-5"
      )}
      role="note"
    >
      <div className="flex gap-3">
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--foreground)] text-white"
          aria-hidden="true"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 1.5L2.5 4v4c0 3.5 2.4 6.1 5.5 7 3.1-.9 5.5-3.5 5.5-7V4L8 1.5z"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <path
              d="M6 8l1.5 1.5L10.5 6.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div>
          <p
            className={cn(
              "font-semibold tracking-tight text-[var(--foreground)]",
              compact ? "text-sm" : "text-[0.9375rem]"
            )}
          >
            {PRIVACY_MESSAGE.headline}
          </p>
          <p
            className={cn(
              "mt-1.5 leading-relaxed text-[var(--muted)]",
              compact ? "text-xs" : "text-sm"
            )}
          >
            {PRIVACY_MESSAGE.body}
          </p>
          {!compact && (
            <>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-soft)]">
                {PRIVACY_MESSAGE.detail}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted-soft)]">
                {PRIVACY_MESSAGE.localStorageNote}
              </p>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
