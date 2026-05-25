import type { ChecklistItem } from "@/lib/forms/registry";
import type { Ds82Answers } from "@/lib/schemas/ds82";

export const DS82_CHECKLIST_CATEGORIES: Record<ChecklistItem["category"], string> = {
  identity: "Identity",
  passport: "Previous Passport",
  supporting: "Supporting Documents",
  fees: "Fees & Payment",
  immigration: "Immigration",
};

export function generateDs82Checklist(
  answers: Partial<Ds82Answers>
): ChecklistItem[] {
  const items: ChecklistItem[] = [
    {
      id: "photo",
      label: "One 2×2 inch color passport photo (taken within last 6 months)",
      required: true,
      category: "identity",
    },
    {
      id: "previous-passport",
      label: "Your most recent U.S. passport book and/or card",
      description: "Must be submitted with your renewal application",
      required: true,
      category: "passport",
    },
    {
      id: "check-fee",
      label: "Check or money order for passport fee",
      description: "See current fees at travel.state.gov",
      required: true,
      category: "fees",
    },
    {
      id: "ds82-form",
      label: "Completed and signed Form DS-82",
      required: true,
      category: "supporting",
    },
  ];

  if (answers.sameNameOnPassport === "no") {
    items.push({
      id: "name-change",
      label: "Certified name change document",
      description: "Marriage certificate, divorce decree, or court order",
      required: true,
      category: "supporting",
    });
  }

  return items;
}
