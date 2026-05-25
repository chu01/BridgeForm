import type { Question } from "@/lib/forms/types";
import { getVisibleQuestions as filterQuestions } from "@/lib/forms/types";
import { moralCharacterQuestions } from "@/lib/forms/n400/moral-character";
import type { N400Answers } from "@/lib/schemas/n400";

export type { QuestionType, QuestionOption } from "@/lib/forms/types";

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA",
  "HI","ID","IL","IN","IA","KS","KY","LA","ME","MD",
  "MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC",
  "SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC",
].map((s) => ({ value: s, label: s }));

const yesNoOptions = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

function priorAddressQuestions(n: 1 | 2 | 3): Question[] {
  const prefix = `priorAddress${n}` as const;
  const showIf: ((answers: Record<string, unknown>) => boolean) | undefined =
    n === 1
      ? undefined
      : n === 2
        ? (a) => Boolean((a as Partial<N400Answers>).priorAddress1Street)
        : (a) => Boolean((a as Partial<N400Answers>).priorAddress2Street);

  return [
    {
      id: `${prefix}Street`,
      section: "Address History (5 years)",
      label: `Prior address ${n} — street`,
      type: "text",
      showIf,
    },
    {
      id: `${prefix}City`,
      section: "Address History (5 years)",
      label: `Prior address ${n} — city`,
      type: "text",
      showIf: (a) =>
        Boolean((a as Partial<N400Answers>)[`${prefix}Street` as keyof N400Answers]),
    },
    {
      id: `${prefix}State`,
      section: "Address History (5 years)",
      label: `Prior address ${n} — state`,
      type: "select",
      options: US_STATES,
      showIf: (a) =>
        Boolean((a as Partial<N400Answers>)[`${prefix}Street` as keyof N400Answers]),
    },
    {
      id: `${prefix}Zip`,
      section: "Address History (5 years)",
      label: `Prior address ${n} — ZIP code`,
      type: "text",
      showIf: (a) =>
        Boolean((a as Partial<N400Answers>)[`${prefix}Street` as keyof N400Answers]),
    },
    {
      id: `${prefix}From`,
      section: "Address History (5 years)",
      label: `Prior address ${n} — from date`,
      type: "date",
      showIf: (a) =>
        Boolean((a as Partial<N400Answers>)[`${prefix}Street` as keyof N400Answers]),
    },
    {
      id: `${prefix}To`,
      section: "Address History (5 years)",
      label: `Prior address ${n} — to date`,
      type: "date",
      showIf: (a) =>
        Boolean((a as Partial<N400Answers>)[`${prefix}Street` as keyof N400Answers]),
    },
  ];
}

function tripQuestions(n: 1 | 2 | 3 | 4 | 5 | 6): Question[] {
  const prefix = `trip${n}` as const;
  const showIf = (a: Record<string, unknown>) => {
    const answers = a as Partial<N400Answers>;
    if (answers.traveledOutsideUS !== "yes") return false;
    if (n === 1) return true;
    return Boolean(
      answers[`trip${n - 1}Country` as keyof N400Answers]
    );
  };

  return [
    {
      id: `${prefix}Country`,
      section: "Travel History (5 years)",
      label: `Trip ${n} — country visited`,
      type: "text",
      showIf,
    },
    {
      id: `${prefix}DateLeft`,
      section: "Travel History (5 years)",
      label: `Trip ${n} — date you left the U.S.`,
      type: "date",
      showIf: (a) =>
        Boolean((a as Partial<N400Answers>)[`${prefix}Country` as keyof N400Answers]),
    },
    {
      id: `${prefix}DateReturned`,
      section: "Travel History (5 years)",
      label: `Trip ${n} — date you returned to the U.S.`,
      type: "date",
      showIf: (a) =>
        Boolean((a as Partial<N400Answers>)[`${prefix}Country` as keyof N400Answers]),
    },
  ];
}

const moralCharacterSteps: Question[] = moralCharacterQuestions.map((q) => ({
  id: q.id,
  section: "Moral Character (Part 12)",
  label: `Item ${q.item}. ${q.label}`,
  ...("helpText" in q && q.helpText ? { helpText: q.helpText } : {}),
  type: "radio" as const,
  options: yesNoOptions,
  required: true,
}));

export const n400Questions: Question[] = [
  {
    id: "applyingForCitizenship",
    section: "Eligibility",
    label: "Are you applying for U.S. citizenship through naturalization?",
    type: "radio",
    options: yesNoOptions,
    required: true,
  },
  {
    id: "currentImmigrationStatus",
    section: "Eligibility",
    label: "What is your current immigration status?",
    helpText: "e.g., Lawful Permanent Resident (Green Card holder)",
    type: "select",
    options: [
      { value: "lpr", label: "Lawful Permanent Resident" },
      { value: "conditional_lpr", label: "Conditional Permanent Resident" },
      { value: "other", label: "Other" },
    ],
    required: true,
  },
  {
    id: "greenCardDate",
    section: "Eligibility",
    label: "When did you become a lawful permanent resident?",
    type: "date",
    required: true,
  },
  {
    id: "legalFirstName",
    section: "Personal Information",
    label: "Legal first name",
    type: "text",
    required: true,
  },
  {
    id: "legalMiddleName",
    section: "Personal Information",
    label: "Legal middle name (if any)",
    type: "text",
  },
  {
    id: "legalLastName",
    section: "Personal Information",
    label: "Legal last name (family name)",
    type: "text",
    required: true,
  },
  {
    id: "otherNamesUsed",
    section: "Personal Information",
    label: "Have you ever used any other names?",
    type: "radio",
    options: yesNoOptions,
    required: true,
  },
  {
    id: "otherNames",
    section: "Personal Information",
    label: "List all other names you have used",
    type: "text",
    placeholder: "Separate multiple names with commas",
    showIf: (a) => a.otherNamesUsed === "yes",
  },
  {
    id: "dateOfBirth",
    section: "Personal Information",
    label: "Date of birth",
    type: "date",
    required: true,
  },
  {
    id: "countryOfBirth",
    section: "Personal Information",
    label: "Country of birth",
    type: "text",
    required: true,
  },
  {
    id: "countryOfCitizenship",
    section: "Personal Information",
    label: "Country of citizenship or nationality",
    type: "text",
    required: true,
  },
  {
    id: "gender",
    section: "Biographic Information",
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
    section: "Biographic Information",
    label: "U.S. Social Security number (if any)",
    type: "text",
    placeholder: "XXX-XX-XXXX",
  },
  {
    id: "heightFeet",
    section: "Biographic Information",
    label: "Height — feet",
    type: "select",
    options: ["4", "5", "6", "7"].map((v) => ({ value: v, label: v })),
    required: true,
  },
  {
    id: "heightInches",
    section: "Biographic Information",
    label: "Height — inches",
    type: "select",
    options: Array.from({ length: 12 }, (_, i) => ({
      value: String(i),
      label: String(i),
    })),
    required: true,
  },
  {
    id: "weight",
    section: "Biographic Information",
    label: "Weight (in pounds)",
    type: "text",
    placeholder: "e.g., 165",
    required: true,
  },
  {
    id: "hairColor",
    section: "Biographic Information",
    label: "Hair color",
    type: "select",
    options: [
      { value: "bald", label: "Bald" },
      { value: "black", label: "Black" },
      { value: "blond", label: "Blond" },
      { value: "brown", label: "Brown" },
      { value: "gray", label: "Gray" },
      { value: "red", label: "Red" },
      { value: "sandy", label: "Sandy" },
      { value: "white", label: "White" },
      { value: "other", label: "Other" },
    ],
    required: true,
  },
  {
    id: "eyeColor",
    section: "Biographic Information",
    label: "Eye color",
    type: "select",
    options: [
      { value: "black", label: "Black" },
      { value: "blue", label: "Blue" },
      { value: "brown", label: "Brown" },
      { value: "gray", label: "Gray" },
      { value: "green", label: "Green" },
      { value: "hazel", label: "Hazel" },
      { value: "maroon", label: "Maroon" },
      { value: "pink", label: "Pink" },
      { value: "other", label: "Other" },
    ],
    required: true,
  },
  {
    id: "ethnicity",
    section: "Biographic Information",
    label: "Ethnicity",
    type: "radio",
    options: [
      { value: "hispanic", label: "Hispanic or Latino" },
      { value: "not_hispanic", label: "Not Hispanic or Latino" },
    ],
    required: true,
  },
  {
    id: "race",
    section: "Biographic Information",
    label: "Race (select one)",
    type: "select",
    options: [
      { value: "american_indian", label: "American Indian or Alaska Native" },
      { value: "asian", label: "Asian" },
      { value: "black", label: "Black or African American" },
      { value: "pacific_islander", label: "Native Hawaiian or Pacific Islander" },
      { value: "white", label: "White" },
    ],
    required: true,
  },
  {
    id: "streetAddress",
    section: "Contact Information",
    label: "Current street address",
    type: "text",
    required: true,
  },
  {
    id: "aptNumber",
    section: "Contact Information",
    label: "Apt / Ste / Flr (if any)",
    type: "text",
  },
  {
    id: "city",
    section: "Contact Information",
    label: "City",
    type: "text",
    required: true,
  },
  {
    id: "state",
    section: "Contact Information",
    label: "State",
    type: "select",
    options: US_STATES,
    required: true,
  },
  {
    id: "zipCode",
    section: "Contact Information",
    label: "ZIP code",
    type: "text",
    placeholder: "12345",
    required: true,
  },
  {
    id: "phoneNumber",
    section: "Contact Information",
    label: "Daytime phone number",
    type: "tel",
    required: true,
  },
  {
    id: "email",
    section: "Contact Information",
    label: "Email address (optional)",
    type: "email",
  },
  {
    id: "currentAddressSince",
    section: "Address History (5 years)",
    label: "Date you began living at your current address",
    type: "date",
    required: true,
  },
  ...priorAddressQuestions(1),
  ...priorAddressQuestions(2),
  ...priorAddressQuestions(3),
  {
    id: "employerName",
    section: "Employment History (5 years)",
    label: "Current employer or school name",
    type: "text",
  },
  {
    id: "occupation",
    section: "Employment History (5 years)",
    label: "Current occupation or field of study",
    type: "text",
  },
  {
    id: "employer1From",
    section: "Employment History (5 years)",
    label: "Current employment — start date",
    type: "date",
    showIf: (a) => Boolean(a.employerName),
  },
  {
    id: "employer1To",
    section: "Employment History (5 years)",
    label: "Current employment — end date (leave blank if current)",
    type: "date",
    showIf: (a) => Boolean(a.employerName),
  },
  {
    id: "employer1City",
    section: "Employment History (5 years)",
    label: "Current employment — city",
    type: "text",
    showIf: (a) => Boolean(a.employerName),
  },
  {
    id: "employer2Name",
    section: "Employment History (5 years)",
    label: "Prior employer or school #2 — name",
    type: "text",
  },
  {
    id: "employer2Occupation",
    section: "Employment History (5 years)",
    label: "Prior employer #2 — occupation",
    type: "text",
    showIf: (a) => Boolean(a.employer2Name),
  },
  {
    id: "employer2From",
    section: "Employment History (5 years)",
    label: "Prior employer #2 — start date",
    type: "date",
    showIf: (a) => Boolean(a.employer2Name),
  },
  {
    id: "employer2To",
    section: "Employment History (5 years)",
    label: "Prior employer #2 — end date",
    type: "date",
    showIf: (a) => Boolean(a.employer2Name),
  },
  {
    id: "employer2City",
    section: "Employment History (5 years)",
    label: "Prior employer #2 — city",
    type: "text",
    showIf: (a) => Boolean(a.employer2Name),
  },
  {
    id: "employer3Name",
    section: "Employment History (5 years)",
    label: "Prior employer or school #3 — name",
    type: "text",
  },
  {
    id: "employer3Occupation",
    section: "Employment History (5 years)",
    label: "Prior employer #3 — occupation",
    type: "text",
    showIf: (a) => Boolean(a.employer3Name),
  },
  {
    id: "employer3From",
    section: "Employment History (5 years)",
    label: "Prior employer #3 — start date",
    type: "date",
    showIf: (a) => Boolean(a.employer3Name),
  },
  {
    id: "employer3To",
    section: "Employment History (5 years)",
    label: "Prior employer #3 — end date",
    type: "date",
    showIf: (a) => Boolean(a.employer3Name),
  },
  {
    id: "employer3City",
    section: "Employment History (5 years)",
    label: "Prior employer #3 — city",
    type: "text",
    showIf: (a) => Boolean(a.employer3Name),
  },
  {
    id: "traveledOutsideUS",
    section: "Travel History (5 years)",
    label: "Have you taken any trips outside the United States in the last 5 years?",
    type: "radio",
    options: yesNoOptions,
    required: true,
  },
  ...tripQuestions(1),
  ...tripQuestions(2),
  ...tripQuestions(3),
  ...tripQuestions(4),
  ...tripQuestions(5),
  ...tripQuestions(6),
  {
    id: "maritalStatus",
    section: "Marital Status",
    label: "What is your current marital status?",
    type: "select",
    options: [
      { value: "single", label: "Single, never married" },
      { value: "married", label: "Married" },
      { value: "divorced", label: "Divorced" },
      { value: "widowed", label: "Widowed" },
      { value: "separated", label: "Separated" },
    ],
    required: true,
  },
  {
    id: "spouseIsUSCitizen",
    section: "Marital Status",
    label: "Is your spouse a U.S. citizen?",
    type: "radio",
    options: yesNoOptions,
    showIf: (a) => a.maritalStatus === "married",
  },
  {
    id: "spouseFirstName",
    section: "Marital Status",
    label: "Spouse's legal first name",
    type: "text",
    showIf: (a) => a.maritalStatus === "married",
  },
  {
    id: "spouseLastName",
    section: "Marital Status",
    label: "Spouse's legal last name",
    type: "text",
    showIf: (a) => a.maritalStatus === "married",
  },
  {
    id: "spouseDateOfBirth",
    section: "Marital Status",
    label: "Spouse's date of birth",
    type: "date",
    showIf: (a) => a.maritalStatus === "married",
  },
  {
    id: "spouseDateOfMarriage",
    section: "Marital Status",
    label: "Date of current marriage",
    type: "date",
    showIf: (a) => a.maritalStatus === "married",
  },
  {
    id: "hasChildren",
    section: "Children",
    label: "Do you have any children?",
    type: "radio",
    options: yesNoOptions,
    required: true,
  },
  {
    id: "numberOfChildren",
    section: "Children",
    label: "How many children do you have?",
    type: "text",
    placeholder: "e.g., 2",
    showIf: (a) => a.hasChildren === "yes",
  },
  {
    id: "child1FirstName",
    section: "Children",
    label: "Child 1 — first name",
    type: "text",
    showIf: (a) => a.hasChildren === "yes",
  },
  {
    id: "child1LastName",
    section: "Children",
    label: "Child 1 — last name",
    type: "text",
    showIf: (a) => Boolean(a.child1FirstName),
  },
  {
    id: "child1DateOfBirth",
    section: "Children",
    label: "Child 1 — date of birth",
    type: "date",
    showIf: (a) => Boolean(a.child1FirstName),
  },
  {
    id: "child2FirstName",
    section: "Children",
    label: "Child 2 — first name",
    type: "text",
    showIf: (a) => a.hasChildren === "yes" && Boolean(a.child1FirstName),
  },
  {
    id: "child2LastName",
    section: "Children",
    label: "Child 2 — last name",
    type: "text",
    showIf: (a) => Boolean(a.child2FirstName),
  },
  {
    id: "child2DateOfBirth",
    section: "Children",
    label: "Child 2 — date of birth",
    type: "date",
    showIf: (a) => Boolean(a.child2FirstName),
  },
  {
    id: "child3FirstName",
    section: "Children",
    label: "Child 3 — first name",
    type: "text",
    showIf: (a) => a.hasChildren === "yes" && Boolean(a.child2FirstName),
  },
  {
    id: "child3LastName",
    section: "Children",
    label: "Child 3 — last name",
    type: "text",
    showIf: (a) => Boolean(a.child3FirstName),
  },
  {
    id: "child3DateOfBirth",
    section: "Children",
    label: "Child 3 — date of birth",
    type: "date",
    showIf: (a) => Boolean(a.child3FirstName),
  },
  ...moralCharacterSteps,
];

export function getVisibleQuestions(
  answers: Partial<N400Answers>
): Question[] {
  return filterQuestions(n400Questions, answers);
}

export const n400QuestionCount = n400Questions.length;
