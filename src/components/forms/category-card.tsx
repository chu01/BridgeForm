import Link from "next/link";
import type { FormCategory } from "@/lib/forms/catalog";
import { getFormsByCategory } from "@/lib/forms/catalog";
import { Badge } from "@/components/ui/badge";

interface CategoryCardProps {
  category: FormCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const forms = getFormsByCategory(category.id);
  const availableCount = forms.filter((f) => f.status === "available").length;

  return (
    <Link
      href={`/forms?category=${category.id}`}
      className="surface-card-interactive group block p-6 sm:p-7"
    >
      <Badge variant="muted" className="mb-4">
        {category.agency}
      </Badge>
      <h3 className="text-subheading text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]">
        {category.label}
      </h3>
      <p className="text-caption mt-2 leading-relaxed">{category.description}</p>
      <p className="mt-5 text-sm text-[var(--muted-soft)]">
        {forms.length} form{forms.length !== 1 ? "s" : ""}
        {availableCount > 0 && (
          <span className="font-medium text-[var(--accent)]">
            {" "}· {availableCount} available
          </span>
        )}
      </p>
    </Link>
  );
}
