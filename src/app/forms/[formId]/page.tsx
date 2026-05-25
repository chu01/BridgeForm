import { notFound } from "next/navigation";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Disclaimer } from "@/components/layout/disclaimer";
import { PrivacyNotice } from "@/components/layout/privacy-notice";
import { FormEditionBanner } from "@/components/forms/form-edition-banner";
import { PrintedFormTip } from "@/components/forms/printed-form-tip";
import { FormCompletenessNotice } from "@/components/forms/form-completeness-notice";
import { n400QuestionCount } from "@/lib/forms/n400/questions";
import { PricingAnnouncement } from "@/components/marketing/pricing-announcement";
import { Questionnaire } from "@/components/forms/questionnaire";
import { getFormById } from "@/lib/forms/catalog";
import { getFormFlowConfig } from "@/lib/forms/registry";
import "@/lib/forms/init-registry";
import { formatPrice } from "@/lib/pricing";

interface FormPageProps {
  params: Promise<{ formId: string }>;
}

export async function generateMetadata({ params }: FormPageProps) {
  const { formId } = await params;
  const form = getFormById(formId);
  if (!form) return { title: "Form not found" };
  return {
    title: `${form.code} — ${form.title} | BridgeForm`,
    description: form.description,
  };
}

export default async function DynamicFormPage({ params }: FormPageProps) {
  const { formId } = await params;
  const form = getFormById(formId);
  const config = getFormFlowConfig(formId);

  if (!form || !config || form.status !== "available") {
    notFound();
  }

  const categoryHref = `/forms?category=${form.category}`;

  return (
    <PageShell size="md">
      <div className="mb-10 animate-fade-in">
        <Link
          href={categoryHref}
          className="inline-flex items-center gap-1 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
        >
          ← {form.category === "passport" ? "Passport forms" : "Browse forms"}
        </Link>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Badge variant="accent">{form.agency}</Badge>
          <Badge mono>Form {form.code}</Badge>
        </div>
        <h1 className="text-heading mt-4 text-[var(--foreground)]">{form.title}</h1>
        <p className="text-body mt-3 max-w-xl">
          {form.description} Progress is saved on your device only — we keep none
          of your records. Download your completed PDF for {formatPrice()}.
        </p>
      </div>

      <div className="space-y-5">
        <PricingAnnouncement compact />
        {form.edition && (
          <FormEditionBanner
            formCode={form.code}
            agency={form.agency}
            edition={form.edition}
          />
        )}
        <PrintedFormTip />
        {formId === "n400" && (
          <FormCompletenessNotice
            formCode={form.code}
            webQuestionCount={n400QuestionCount}
            pdfFieldCount={440}
          />
        )}
        <PrivacyNotice compact />
        <Disclaimer />
      </div>

      <Card padding="lg" className="mt-10">
        <Questionnaire formId={formId} reviewPath={`/forms/${formId}/review`} />
      </Card>
    </PageShell>
  );
}
