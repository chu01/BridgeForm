import type { N400Answers } from "@/lib/schemas/n400";

export interface ChecklistItem {
  id: string;
  label: string;
  description?: string;
  required: boolean;
  category: "identity" | "immigration" | "supporting" | "fees";
}

export function generateN400Checklist(answers: Partial<N400Answers>): ChecklistItem[] {
  const items: ChecklistItem[] = [
    {
      id: "photo",
      label: "Two passport-style photos (2\" × 2\")",
      description: "Taken within the last 30 days, white background",
      required: true,
      category: "identity",
    },
    {
      id: "green-card",
      label: "Copy of your Permanent Resident Card (front and back)",
      required: true,
      category: "immigration",
    },
    {
      id: "gov-id",
      label: "Government-issued photo ID",
      description: "Driver's license, state ID, or passport",
      required: true,
      category: "identity",
    },
    {
      id: "filing-fee",
      label: "Filing fee payment",
      description: "Check current fee at uscis.gov/i-90 (N-400 fee page)",
      required: true,
      category: "fees",
    },
  ];

  if (answers.maritalStatus === "married") {
    items.push({
      id: "marriage-cert",
      label: "Marriage certificate",
      required: true,
      category: "supporting",
    });

    if (answers.spouseIsUSCitizen === "yes") {
      items.push({
        id: "spouse-citizenship",
        label: "Proof of spouse's U.S. citizenship",
        description: "Birth certificate, passport, or Certificate of Naturalization",
        required: true,
        category: "supporting",
      });
    }
  }

  if (answers.hasChildren === "yes") {
    items.push({
      id: "children-birth-certs",
      label: "Birth certificates for all children",
      required: true,
      category: "supporting",
    });
  }

  if (answers.traveledOutsideUS === "yes") {
    items.push({
      id: "travel-records",
      label: "Records of trips outside the U.S.",
      description: "Passport stamps, I-94 records, or travel itinerary",
      required: true,
      category: "immigration",
    });
  }

  if (answers.otherNamesUsed === "yes") {
    items.push({
      id: "name-change-docs",
      label: "Documents showing name changes",
      description: "Court orders, marriage certificates, or other legal name change records",
      required: true,
      category: "supporting",
    });
  }

  return items;
}

export const CHECKLIST_CATEGORIES: Record<ChecklistItem["category"], string> = {
  identity: "Identity Documents",
  immigration: "Immigration Records",
  supporting: "Supporting Documents",
  fees: "Fees & Payment",
};
