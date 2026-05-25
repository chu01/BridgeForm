const PAYMENT_PREFIX = "bridgeform_paid_";

export function markFormPaid(formId: string): void {
  if (typeof window === "undefined") return;
  const paid = getPaidForms();
  if (!paid.includes(formId)) {
    paid.push(formId);
    localStorage.setItem(PAYMENT_PREFIX + "forms", JSON.stringify(paid));
  }
  localStorage.setItem(
    `${PAYMENT_PREFIX}${formId}`,
    JSON.stringify({ paidAt: new Date().toISOString() })
  );
}

export function isFormPaid(formId: string): boolean {
  if (typeof window === "undefined") return false;
  return getPaidForms().includes(formId);
}

export function getPaidForms(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(PAYMENT_PREFIX + "forms") || "[]");
  } catch {
    return [];
  }
}

export function clearFormPayment(formId: string): void {
  if (typeof window === "undefined") return;
  const paid = getPaidForms().filter((id) => id !== formId);
  localStorage.setItem(PAYMENT_PREFIX + "forms", JSON.stringify(paid));
  localStorage.removeItem(`${PAYMENT_PREFIX}${formId}`);
}
