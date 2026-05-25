import { cn } from "@/lib/cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  interactive?: boolean;
}

const paddingMap = {
  none: "",
  sm: "p-5",
  md: "p-6 sm:p-7",
  lg: "p-8 sm:p-10",
};

export function Card({
  children,
  className,
  padding = "md",
  interactive,
}: CardProps) {
  return (
    <div
      className={cn(
        interactive ? "surface-card-interactive" : "surface-card",
        paddingMap[padding],
        className
      )}
    >
      {children}
    </div>
  );
}

interface SectionHeaderProps {
  overline?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  overline,
  title,
  description,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="max-w-2xl">
        {overline && <p className="text-overline mb-2">{overline}</p>}
        <h2 className="text-heading text-[var(--foreground)]">{title}</h2>
        {description && (
          <p className="text-body mt-3 max-w-xl">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
