import { Disclaimer } from "./disclaimer";
import { PrivacyNotice } from "./privacy-notice";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--surface)]">
      <Container size="xl" className="py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="text-sm font-semibold tracking-tight text-[var(--foreground)]">
              BridgeForm
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Premium government form preparation for immigration, tax, business,
              and benefits paperwork.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-soft)]">
              Product
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
              <li>
                <a href="/forms" className="transition-colors hover:text-[var(--foreground)]">
                  Browse forms
                </a>
              </li>
              <li>
                <a href="/forms/n400" className="transition-colors hover:text-[var(--foreground)]">
                  N-400 Application
                </a>
              </li>
              <li>
                <a href="/forms/ds82" className="transition-colors hover:text-[var(--foreground)]">
                  Passport Renewal (DS-82)
                </a>
              </li>
              <li>
                <a href="/forms/ds11" className="transition-colors hover:text-[var(--foreground)]">
                  Passport for Minors (DS-11)
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-soft)]">
              Pricing
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              $5 per completed form download. No subscriptions. No hidden fees.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-soft)]">
              Privacy
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              We keep none of your records. Your information is never stored on
              our servers.
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-4 border-t border-[var(--border-subtle)] pt-8">
          <PrivacyNotice compact />
          <Disclaimer compact />
          <p className="mt-6 text-center text-xs text-[var(--muted-soft)]">
            © {new Date().getFullYear()} BridgeForm. Administrative assistance only.
          </p>
        </div>
      </Container>
    </footer>
  );
}
