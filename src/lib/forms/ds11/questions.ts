import type { Question } from "@/lib/forms/types";
import { getVisibleQuestions as filterQuestions } from "@/lib/forms/types";
import type { Ds11Answers } from "@/lib/schemas/ds11";

const isMinorFlow = (a: Partial<Ds11Answers>) =>
  a.applyingForMinor === "yes" || a.minorUnder16 === "yes";

export const ds11Questions: Question<keyof Ds11Answers>[] = [
  {
    id: "applyingForMinor",
    section: "Application type",
    label: "Are you applying for a passport for a child under age 16?",
    helpText: "Children under 16 must apply in person with both parents or guardians using Form DS-11.",
    type: "radio",
    options: [
      { value: "yes", label: "Yes — passport for a minor" },
      { value: "no", label: "No — adult first-time application" },
    ],
    required: true,
  },
  {
    id: "applyingForBook",
    section: "Passport type",
    label: "Apply for a U.S. Passport Book?",
    type: "radio",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ],
    required: true,
  },
  {
    id: "applyingForCard",
    section: "Passport type",
    label: "Apply for a U.S. Passport Card?",
    type: "radio",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ],
    required: true,
  },
  {
    id: "bookSize",
    section: "Passport type",
    label: "Book size",
    type: "select",
    options: [
      { value: "regular", label: "Regular book" },
      { value: "large", label: "Large book" },
    ],
    showIf: (a) => a.applyingForBook === "yes",
  },
  {
    id: "lastName",
    section: "Applicant information",
    label: "Applicant's last name",
    type: "text",
    required: true,
  },
  {
    id: "firstName",
    section: "Applicant information",
    label: "Applicant's first name",
    type: "text",
    required: true,
  },
  {
    id: "middleName",
    section: "Applicant information",
    label: "Applicant's middle name (if any)",
    type: "text",
  },
  {
    id: "dateOfBirth",
    section: "Applicant information",
    label: "Applicant's date of birth",
    type: "date",
    required: true,
  },
  {
    id: "placeOfBirth",
    section: "Applicant information",
    label: "Applicant's place of birth",
    type: "text",
    required: true,
  },
  {
    id: "gender",
    section: "Applicant information",
    label: "Sex",
    type: "radio",
    options: [
      { value: "male", label: "Male" },
      { value: "female", label: "Female" },
    ],
    required: true,
  },
  {
    id: "ssn",
    section: "Applicant information",
    label: "Social Security Number (if applicable)",
    type: "text",
    placeholder: "XXX-XX-XXXX",
  },
  {
    id: "phone",
    section: "Contact",
    label: "Primary phone number",
    type: "tel",
    required: true,
  },
  {
    id: "email",
    section: "Contact",
    label: "Email address (optional)",
    type: "email",
  },
  {
    id: "streetAddress",
    section: "Address",
    label: "Street address",
    type: "text",
    required: true,
  },
  {
    id: "aptNumber",
    section: "Address",
    label: "Apartment / unit (if any)",
    type: "text",
  },
  {
    id: "city",
    section: "Address",
    label: "City",
    type: "text",
    required: true,
  },
  {
    id: "state",
    section: "Address",
    label: "State",
    type: "select",
    options: [
      "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA",
      "HI","ID","IL","IN","IA","KS","KY","LA","ME","MD",
      "MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
      "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC",
      "SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC",
    ].map((s) => ({ value: s, label: s })),
    required: true,
  },
  {
    id: "zipCode",
    section: "Address",
    label: "ZIP code",
    type: "text",
    required: true,
  },
  {
    id: "height",
    section: "Physical description",
    label: "Height",
    type: "text",
  },
  {
    id: "hairColor",
    section: "Physical description",
    label: "Hair color",
    type: "text",
  },
  {
    id: "eyeColor",
    section: "Physical description",
    label: "Eye color",
    type: "text",
  },
  // Parent 1
  {
    id: "parent1LastName",
    section: "Parent / guardian 1",
    label: "Parent 1 — last name",
    type: "text",
    required: true,
    showIf: isMinorFlow,
  },
  {
    id: "parent1FirstName",
    section: "Parent / guardian 1",
    label: "Parent 1 — first & middle name",
    type: "text",
    required: true,
    showIf: isMinorFlow,
  },
  {
    id: "parent1DateOfBirth",
    section: "Parent / guardian 1",
    label: "Parent 1 — date of birth",
    type: "date",
    showIf: isMinorFlow,
  },
  {
    id: "parent1PlaceOfBirth",
    section: "Parent / guardian 1",
    label: "Parent 1 — place of birth",
    type: "text",
    showIf: isMinorFlow,
  },
  {
    id: "parent1IsUsCitizen",
    section: "Parent / guardian 1",
    label: "Is parent 1 a U.S. citizen?",
    type: "radio",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ],
    showIf: isMinorFlow,
  },
  // Parent 2
  {
    id: "parent2LastName",
    section: "Parent / guardian 2",
    label: "Parent 2 — last name",
    type: "text",
    showIf: isMinorFlow,
  },
  {
    id: "parent2FirstName",
    section: "Parent / guardian 2",
    label: "Parent 2 — first & middle name",
    type: "text",
    showIf: isMinorFlow,
  },
  {
    id: "parent2DateOfBirth",
    section: "Parent / guardian 2",
    label: "Parent 2 — date of birth",
    type: "date",
    showIf: isMinorFlow,
  },
  {
    id: "parent2PlaceOfBirth",
    section: "Parent / guardian 2",
    label: "Parent 2 — place of birth",
    type: "text",
    showIf: isMinorFlow,
  },
  {
    id: "parent2IsUsCitizen",
    section: "Parent / guardian 2",
    label: "Is parent 2 a U.S. citizen?",
    type: "radio",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ],
    showIf: isMinorFlow,
  },
  {
    id: "emergencyName",
    section: "Emergency contact",
    label: "Emergency contact name",
    type: "text",
  },
  {
    id: "emergencyPhone",
    section: "Emergency contact",
    label: "Emergency contact phone",
    type: "tel",
  },
  {
    id: "emergencyRelationship",
    section: "Emergency contact",
    label: "Relationship to applicant",
    type: "text",
  },
];

export function getVisibleDs11Questions(answers: Partial<Ds11Answers>) {
  return filterQuestions(ds11Questions, answers);
}
