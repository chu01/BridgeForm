import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { PrivacyNotice } from "@/components/layout/privacy-notice";
import { SectionHeader } from "@/components/ui/card";
import { FormCard } from "@/components/forms/form-card";
import {
  formCatalog,
  formCategories,
  getFormsByCategory,
} from "@/lib/forms/catalog";
import { cn } from "@/lib/cn";

export const metadata = {
  title: "Browse Forms | BridgeForm",
  description:
    "Browse government forms by category — immigration, tax, business, benefits, and more.",
};

interface FormsPageProps {
  searchParams: Promise<{ category?: string }>;
}

function FilterPill({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium transition-all duration-[var(--transition)]",
        active
          ? "bg-[var(--foreground)] text-white shadow-sm"
          : "bg-[var(--surface)] text-[var(--muted)] ring-1 ring-[var(--border)] hover:text-[var(--foreground)] hover:ring-[var(--foreground)]/10"
      )}
    >
      {children}
    </Link>
  );
}

export default async function FormsPage({ searchParams }: FormsPageProps) {
  const { category: categoryParam } = await searchParams;
  const activeCategory = formCategories.find((c) => c.id === categoryParam);
  const forms = activeCategory
    ? getFormsByCategory(activeCategory.id)
    : formCatalog;

  return (
    <PageShell size="xl">
      <SectionHeader
        overline="Form library"
        title="Browse forms"
        description="Immigration, tax, business, benefits, and local government forms — all in one place."
        className="mb-6"
      />

      <PrivacyNotice compact />

      <div className="mb-10 mt-6 flex flex-wrap gap-2">
        <FilterPill href="/forms" active={!activeCategory}>
          All
        </FilterPill>
        {formCategories.map((cat) => (
          <FilterPill
            key={cat.id}
            href={`/forms?category=${cat.id}`}
            active={activeCategory?.id === cat.id}
          >
            {cat.label}
          </FilterPill>
        ))}
      </div>

      {activeCategory && (
        <div className="mb-8 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface)] px-5 py-4">
          <h2 className="text-subheading text-[var(--foreground)]">
            {activeCategory.label}
          </h2>
          <p className="text-caption mt-1">
            {activeCategory.description} · {activeCategory.agency}
          </p>
        </div>
      )}

      <div className="space-y-4">
        {forms.length > 0 ? (
          forms.map((form) => <FormCard key={form.id} form={form} />)
        ) : (
          <p className="text-caption py-12 text-center">No forms in this category yet.</p>
        )}
      </div>
    </PageShell>
  );
}
