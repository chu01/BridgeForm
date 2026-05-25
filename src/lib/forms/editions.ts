/**
 * Edition metadata for official government forms.
 *
 * USCIS and other agencies embed edition dates and barcodes on each form.
 * Agencies reject submissions that use expired editions — the barcode and
 * footer date must match a currently accepted version.
 */

export type BarcodeType = "PDF417" | "QR" | "Code128" | "none";

export interface FormEditionInfo {
  /** Edition date as printed on the form (MM/DD/YY) */
  editionDate: string;
  /** OMB control number, if applicable */
  ombNumber?: string;
  /** Human-readable note about when this edition expires or is superseded */
  expirationNote: string;
  /** URL to download the official blank form */
  officialDownloadUrl: string;
  /** URL to the agency's list of accepted editions */
  acceptedEditionsUrl?: string;
  /** Whether the form includes a machine-readable barcode */
  hasBarcode: boolean;
  barcodeType?: BarcodeType;
  /** What data the barcode encodes */
  barcodeEncodes?: string;
}

export interface EditionValidationResult {
  status: "current" | "expiring_soon" | "expired" | "unknown";
  message: string;
}

/** How agencies typically validate submitted forms */
export const EDITION_VALIDATION_EXPLAINER = {
  title: "How agencies verify your form is valid",
  points: [
    "Every official form prints an edition date (e.g., 01/20/25) in the footer of each page.",
    "Immigration forms include a 2D barcode (PDF417) on each page that encodes the form number, edition date, and page number.",
    "When your packet is received, agency staff scan the barcode or check the edition date against their list of currently accepted versions.",
    "If the edition is expired or outdated, the agency may reject or return your entire application — you would need to refill and resubmit on the current edition.",
    "BridgeForm always autofills using the current accepted edition so your barcode and edition date match what the agency expects.",
  ],
};

export function validateEdition(edition: FormEditionInfo): EditionValidationResult {
  // Edition expiration is managed operationally — agencies publish accepted editions
  // on their websites. We mark status based on metadata; ops team updates catalog.
  if (edition.expirationNote.toLowerCase().includes("expired")) {
    return {
      status: "expired",
      message: "This edition is no longer accepted. Download the latest version before submitting.",
    };
  }
  if (edition.expirationNote.toLowerCase().includes("superseded")) {
    return {
      status: "expiring_soon",
      message: "A newer edition may be available. Verify on the agency website before submitting.",
    };
  }
  return {
    status: "current",
    message: "This is the current accepted edition used by BridgeForm for PDF generation.",
  };
}
