import { Header } from "./header";
import { Footer } from "./footer";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

interface PageShellProps {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  mainClassName?: string;
}

export function PageShell({
  children,
  size = "lg",
  className,
  mainClassName,
}: PageShellProps) {
  return (
    <div className={cn("flex min-h-full flex-col bg-[var(--background)]", className)}>
      <Header />
      <main className={cn("flex-1 py-10 sm:py-14", mainClassName)}>
        <Container size={size}>{children}</Container>
      </main>
      <Footer />
    </div>
  );
}
