import { cn } from "@/lib/cn";

type BadgeVariant = "default" | "accent" | "success" | "warning" | "muted";

const variants: Record<BadgeVariant, string> = {
  default: "bg-[var(--border-subtle)] text-[var(--foreground)]",
  accent: "bg-[var(--accent-soft)] text-[var(--accent)]",
  success: "bg-[var(--success-soft)] text-[var(--success)]",
  warning: "bg-[var(--warning-soft)] text-[var(--warning)]",
  muted: "bg-[var(--border-subtle)] text-[var(--muted)]",
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  mono?: boolean;
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  mono,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        mono && "font-mono tracking-tight",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
