interface FormCompletenessNoticeProps {
  formCode: string;
  webQuestionCount: number;
  pdfFieldCount: number;
  compact?: boolean;
}

export function FormCompletenessNotice({
  formCode,
  webQuestionCount,
  pdfFieldCount,
  compact = false,
}: FormCompletenessNoticeProps) {
  if (compact) {
    return (
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--muted)]">
        <strong className="text-[var(--foreground)]">Partial coverage.</strong>{" "}
        BridgeForm guides you through {webQuestionCount} key questions for Form{" "}
        {formCode}. The official PDF has ~{pdfFieldCount} fields — review your
        downloaded PDF and complete any remaining sections by hand before filing.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 px-5 py-4">
      <h3 className="text-sm font-medium text-[var(--foreground)]">
        Form {formCode} completeness
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
        This questionnaire covers the most common sections ({webQuestionCount}{" "}
        guided steps), but the official USCIS PDF contains approximately{" "}
        {pdfFieldCount} fillable fields. Some attachment pages, signature blocks,
        and edge-case sections may still need to be completed manually on the
        printed form.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
        Keep a blank official copy nearby while you work, and carefully review
        every page of your downloaded PDF before submitting.
      </p>
    </div>
  );
}
