import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-xl backdrop-saturate-150">
      <Container size="xl">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-2.5 transition-opacity hover:opacity-80"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-md)] bg-[var(--foreground)] text-sm font-semibold text-white transition-transform group-hover:scale-105">
              B
            </span>
            <span className="text-[0.9375rem] font-semibold tracking-tight text-[var(--foreground)]">
              BridgeForm
            </span>
          </Link>

          <nav className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/forms"
              className={cn(
                "rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium text-[var(--muted)]",
                "transition-colors hover:bg-[var(--border-subtle)] hover:text-[var(--foreground)]"
              )}
            >
              Forms
            </Link>
            <ButtonLink href="/forms/n400" variant="primary" size="sm" className="hidden sm:inline-flex">
              Get started
            </ButtonLink>
          </nav>
        </div>
      </Container>
    </header>
  );
}
