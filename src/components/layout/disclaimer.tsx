import { cn } from "@/lib/cn";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      className={cn(
        "rounded-[var(--radius-lg)] border border-[var(--warning)]/20 bg-[var(--warning-soft)]",
        compact ? "p-4" : "p-5"
      )}
      role="note"
    >
      <p className={cn("font-medium text-[var(--warning)]", compact ? "text-xs" : "text-sm")}>
        Important notice
      </p>
      <p
        className={cn(
          "mt-1.5 leading-relaxed text-[var(--foreground)]/80",
          compact ? "text-xs" : "text-sm"
        )}
      >
        BridgeForm provides document preparation and administrative assistance
        only. This is not legal, tax, or financial advice, and does not
        guarantee any outcome with any government agency. Consult a qualified
        professional for guidance specific to your situation.
      </p>
    </aside>
  );
}
