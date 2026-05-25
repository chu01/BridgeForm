"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { Disclaimer } from "@/components/layout/disclaimer";
import { PrivacyNotice } from "@/components/layout/privacy-notice";
import { FormEditionBanner } from "@/components/forms/form-edition-banner";
import { DownloadGate } from "@/components/payment/download-gate";
import { Card } from "@/components/ui/card";
import type { ChecklistItem } from "@/lib/forms/registry";
import { getFormById } from "@/lib/forms/catalog";
import { getFormFlowConfig } from "@/lib/forms/registry";
import "@/lib/forms/init-registry";
import { loadAnswers } from "@/lib/storage/answers";
import { formatPrice } from "@/lib/pricing";

interface ReviewContentProps {
  formId: string;
}

function AnswerRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-[var(--border-subtle)] py-4 last:border-0 sm:flex-row sm:justify-between sm:gap-6">
      <dt className="text-sm text-[var(--muted)]">{label}</dt>
      <dd className="text-sm font-medium text-[var(--foreground)] sm:text-right">
        {value || "—"}
      </dd>
    </div>
  );
}

export default function FormReviewContent({ formId }: ReviewContentProps) {
  const form = getFormById(formId);
  const config = getFormFlowConfig(formId);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  useEffect(() => {
    if (!config) return;
    const saved = loadAnswers<Record<string, unknown>>(formId);
    if (saved) {
      setAnswers(saved);
      setChecklist(config.generateChecklist(saved));
    }
  }, [formId, config]);

  if (!form || !config) {
    notFound();
  }

  async function handleDownload() {
    if (!config) return;
    setDownloading(true);
    setDownloadError(null);
    try {
      const res = await fetch(`/api/forms/${formId}/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || data.error || "Download failed");
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = config.downloadFilename;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setDownloadError(err instanceof Error ? err.message : "Download failed");
    } finally {
      setDownloading(false);
    }
  }

  const answeredQuestions = config.questions.filter((q) => {
    const val = answers[q.id];
    return val !== undefined && val !== "";
  });

  const categories = [...new Set(checklist.map((i) => i.category))];

  return (
    <PageShell size="md">
      <div className="mb-10 animate-fade-in">
        <h1 className="text-heading text-[var(--foreground)]">Review your answers</h1>
        <p className="text-body mt-3 max-w-xl">
          Confirm everything looks correct, then pay {formatPrice()} to download
          your filled {form.code} with the current accepted edition.
        </p>
      </div>

      <Disclaimer />
      <div className="mt-4">
        <PrivacyNotice compact />
      </div>

      {form.edition && (
        <div className="mt-6">
          <FormEditionBanner
            formCode={form.code}
            agency={form.agency}
            edition={form.edition}
          />
        </div>
      )}

      <Card padding="md" className="mt-8">
        <h2 className="text-subheading text-[var(--foreground)]">Your responses</h2>
        <dl className="mt-2">
          {answeredQuestions.map((q) => (
            <AnswerRow key={q.id} label={q.label} value={String(answers[q.id] ?? "")} />
          ))}
        </dl>
        <Link
          href={`/forms/${formId}`}
          className="mt-4 inline-block text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
        >
          ← Edit answers
        </Link>
      </Card>

      {checklist.length > 0 && (
        <Card padding="md" className="mt-6">
          <h2 className="text-subheading text-[var(--foreground)]">Document checklist</h2>
          <p className="text-caption mt-1">
            Gather these documents before submitting your application.
          </p>
          <div className="mt-6 space-y-8">
            {categories.map((category) => (
              <div key={category}>
                <h3 className="text-overline capitalize">{category.replace("_", " ")}</h3>
                <ul className="mt-4 space-y-3">
                  {checklist
                    .filter((item) => item.category === category)
                    .map((item) => (
                      <li key={item.id} className="flex gap-3">
                        <input
                          type="checkbox"
                          className="mt-1 h-4 w-4 shrink-0 rounded border-[var(--border)] accent-[var(--accent)]"
                          id={item.id}
                        />
                        <label htmlFor={item.id} className="min-w-0 flex-1 cursor-pointer">
                          <span className="text-sm font-medium text-[var(--foreground)]">
                            {item.label}
                            {item.required && (
                              <span className="ml-1 text-[var(--accent)]">*</span>
                            )}
                          </span>
                          {item.description && (
                            <p className="text-caption mt-0.5">{item.description}</p>
                          )}
                        </label>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="mt-8">
        <DownloadGate
          formId={formId}
          formCode={form.code}
          onDownload={handleDownload}
          downloading={downloading}
          downloadError={downloadError}
        />
      </div>
    </PageShell>
  );
}
