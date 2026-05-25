/** Price in cents — $5.00 per completed form download */
export const FORM_FILL_PRICE_CENTS = 500;

export function formatPrice(cents: number = FORM_FILL_PRICE_CENTS): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export const PRICING_MESSAGE = {
  headline: "Just $5 per form — not hundreds",
  body: "Lawyers and form-filling services often charge $200–$2,000+ just to type your answers into a government PDF. BridgeForm does the same administrative work for $5 per form.",
  cta: "Pay only when you download your completed form.",
};
