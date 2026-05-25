export function PrintedFormTip() {
  return (
    <aside
      className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-xs)]"
      role="note"
    >
      <div className="flex gap-3">
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--border-subtle)] text-[var(--muted)]"
          aria-hidden="true"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 2h7l3 3v9a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.25" />
            <path d="M10 2v3h3M5 8h6M5 11h4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
          </svg>
        </span>
        <div>
          <p className="text-sm font-medium text-[var(--foreground)]">
            Keep a printed copy handy
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
            While filling out your form online, keep a printed version of the official
            blank form nearby to cross-reference section numbers, instructions, and
            field labels.
          </p>
        </div>
      </div>
    </aside>
  );
}
