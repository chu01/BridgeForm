import type { ChecklistItem } from "@/lib/forms/registry";
import type { Ds11Answers } from "@/lib/schemas/ds11";

export const DS11_CHECKLIST_CATEGORIES: Record<ChecklistItem["category"], string> = {
  identity: "Identity",
  passport: "Passport Documents",
  supporting: "Supporting Documents",
  fees: "Fees & Payment",
  immigration: "Immigration",
};

export function generateDs11Checklist(
  answers: Partial<Ds11Answers>
): ChecklistItem[] {
  const isMinor = answers.applyingForMinor === "yes";

  const items: ChecklistItem[] = [
    {
      id: "photo",
      label: "One 2×2 inch color passport photo",
      description: "Taken within the last 6 months, white background",
      required: true,
      category: "identity",
    },
    {
      id: "citizenship-evidence",
      label: "Proof of U.S. citizenship",
      description: "Birth certificate, naturalization certificate, or previous passport",
      required: true,
      category: "passport",
    },
    {
      id: "photo-id",
      label: "Valid photo ID for parent/guardian and applicant (if applicable)",
      required: true,
      category: "identity",
    },
    {
      id: "fee",
      label: "Passport application fee",
      description: "See current fees at travel.state.gov",
      required: true,
      category: "fees",
    },
    {
      id: "ds11-form",
      label: "Completed Form DS-11 (do not sign until at acceptance facility)",
      required: true,
      category: "supporting",
    },
  ];

  if (isMinor) {
    items.push(
      {
        id: "both-parents",
        label: "Both parents/guardians must appear in person with the child",
        description: "Or submit Form DS-3053 notarized consent from absent parent",
        required: true,
        category: "supporting",
      },
      {
        id: "child-birth-cert",
        label: "Child's certified birth certificate",
        required: true,
        category: "supporting",
      },
      {
        id: "parent-ids",
        label: "Photo ID for both parents/guardians",
        required: true,
        category: "identity",
      }
    );
  }

  return items;
}
