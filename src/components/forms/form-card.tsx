import Link from "next/link";
import type { FormDefinition } from "@/lib/forms/catalog";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";

interface FormCardProps {
  form: FormDefinition;
}

export function FormCard({ form }: FormCardProps) {
  return (
    <div
      className={cn(
        "surface-card flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between",
        "transition-all duration-[var(--transition)] hover:shadow-[var(--shadow-md)]"
      )}
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Badge mono variant="default">
            {form.code}
          </Badge>
          <Badge variant="muted">{form.agency}</Badge>
          {form.status === "coming_soon" && (
            <Badge variant="warning">Coming soon</Badge>
          )}
        </div>
        <h3 className="mt-3 text-subheading text-[var(--foreground)]">
          {form.title}
        </h3>
        <p className="text-caption mt-1.5 leading-relaxed">{form.description}</p>
        {form.edition && (
          <p className="mt-3 text-xs text-[var(--muted-soft)]">
            Edition {form.edition.editionDate}
            {form.edition.hasBarcode && " · Barcoded"}
          </p>
        )}
      </div>
      {form.status === "available" && form.href ? (
        <ButtonLink href={form.href} variant="outline" size="sm" className="shrink-0">
          Start
        </ButtonLink>
      ) : (
        <span className="shrink-0 text-sm text-[var(--muted-soft)]">Coming soon</span>
      )}
    </div>
  );
}
