import type { N400Answers } from "@/lib/schemas/n400";
import { moralCharacterQuestions } from "@/lib/forms/n400/moral-character";

/**
 * Maps questionnaire answer keys to USCIS N-400 PDF AcroForm field names.
 * Verified against official N-400 edition 01/20/25.
 */
export const n400FieldMapping: Partial<
  Record<keyof N400Answers, string | string[]>
> = {
  legalFirstName: "form1[0].#subform[0].P2_Line1_GivenName[0]",
  legalMiddleName: "form1[0].#subform[0].P2_Line1_MiddleName[0]",
  legalLastName: "form1[0].#subform[0].P2_Line1_FamilyName[0]",
  dateOfBirth: "form1[0].#subform[1].P2_Line8_DateOfBirth[0]",
  countryOfBirth: "form1[0].#subform[1].P2_Line10_CountryOfBirth[0]",
  countryOfCitizenship: "form1[0].#subform[1].P2_Line11_CountryOfNationality[0]",
  greenCardDate: "form1[0].#subform[1].P2_Line9_DateBecamePermanentResident[0]",
  ssn: "form1[0].#subform[1].Line12b_SSN[0]",
  streetAddress: "form1[0].#subform[2].P4_Line1_StreetName[0]",
  city: "form1[0].#subform[2].P4_Line1_City[0]",
  state: "form1[0].#subform[2].P4_Line1_State[0]",
  zipCode: "form1[0].#subform[2].P4_Line1_ZipCode[0]",
  phoneNumber: "form1[0].#subform[10].P12_Line3_Telephone[0]",
  email: "form1[0].#subform[10].P12_Line5_Email[0]",
  currentAddressSince: "form1[0].#subform[2].P4_Line1_DatesofResidence[0]",
  priorAddress1Street: "form1[0].#subform[2].P4_Line3_PhysicalAddress1[0]",
  priorAddress1City: "form1[0].#subform[2].P4_Line3_CityTown1[0]",
  priorAddress1State: "form1[0].#subform[2].P4_Line3_State1[0]",
  priorAddress1Zip: "form1[0].#subform[2].P4_Line3_ZipCode1[0]",
  priorAddress1From: "form1[0].#subform[2].P4_Line3_From1[0]",
  priorAddress1To: "form1[0].#subform[2].P4_Line3_From1[1]",
  priorAddress2Street: "form1[0].#subform[2].P4_Line3_PhysicalAddress2[0]",
  priorAddress2City: "form1[0].#subform[2].P4_Line3_CityTown2[0]",
  priorAddress2State: "form1[0].#subform[2].P4_Line3_State2[0]",
  priorAddress2Zip: "form1[0].#subform[2].P4_Line3_ZipCode2[0]",
  priorAddress2From: "form1[0].#subform[2].P4_Line3_From2[0]",
  priorAddress2To: "form1[0].#subform[2].P4_Line3_From2[1]",
  priorAddress3Street: "form1[0].#subform[2].P4_Line3_PhysicalAddress3[0]",
  priorAddress3City: "form1[0].#subform[2].P4_Line3_CityTown3[0]",
  priorAddress3State: "form1[0].#subform[2].P4_Line3_State3[0]",
  priorAddress3Zip: "form1[0].#subform[2].P4_Line3_ZipCode3[0]",
  priorAddress3From: "form1[0].#subform[2].P4_Line3_From3[0]",
  priorAddress3To: "form1[0].#subform[2].P4_Line3_From3[1]",
  employerName: "form1[0].#subform[4].P7_EmployerName1[0]",
  occupation: "form1[0].#subform[4].P7_OccupationFieldStudy1[0]",
  employer1From: "form1[0].#subform[4].P7_From1[0]",
  employer1To: "form1[0].#subform[4].P7_From1[1]",
  employer1City: "form1[0].#subform[4].P7_City1[0]",
  employer2Name: "form1[0].#subform[4].P7_EmployerName2[0]",
  employer2Occupation: "form1[0].#subform[4].P7_OccupationFieldStudy2[0]",
  employer2From: "form1[0].#subform[4].P7_From2[0]",
  employer2To: "form1[0].#subform[4].P7_From2[1]",
  employer2City: "form1[0].#subform[4].P7_City2[0]",
  employer3Name: "form1[0].#subform[4].P7_EmployerName3[0]",
  employer3Occupation: "form1[0].#subform[4].P7_OccupationFieldStudy3[0]",
  employer3From: "form1[0].#subform[4].P7_From3[0]",
  employer3To: "form1[0].#subform[4].P7_From3[1]",
  employer3City: "form1[0].#subform[4].P7_City3[0]",
  numberOfChildren: "form1[0].#subform[4].P11_Line1_TotalChildren[0]",
  trip1Country: "form1[0].#subform[5].P8_Line1_Countries2[0]",
  trip1DateLeft: "form1[0].#subform[5].P8_Line1_DateLeft1[0]",
  trip1DateReturned: "form1[0].#subform[5].P8_Line1_DateReturn1[0]",
  trip2Country: "form1[0].#subform[5].P8_Line1_Countries3[0]",
  trip2DateLeft: "form1[0].#subform[5].P8_Line1_DateLeft2[0]",
  trip2DateReturned: "form1[0].#subform[5].P8_Line1_DateReturn2[0]",
  trip3Country: "form1[0].#subform[5].P8_Line1_Countries4[0]",
  trip3DateLeft: "form1[0].#subform[5].P8_Line1_DateLeft3[0]",
  trip3DateReturned: "form1[0].#subform[5].P8_Line1_DateReturn3[0]",
  trip4Country: "form1[0].#subform[5].P8_Line1_Countries5[0]",
  trip4DateLeft: "form1[0].#subform[5].P8_Line1_DateLeft4[0]",
  trip4DateReturned: "form1[0].#subform[5].P8_Line1_DateReturn4[0]",
  trip5Country: "form1[0].#subform[5].P8_Line1_Countries6[0]",
  trip5DateLeft: "form1[0].#subform[5].P8_Line1_DateLeft5[0]",
  trip5DateReturned: "form1[0].#subform[5].P8_Line1_DateReturn5[0]",
  trip6Country: "form1[0].#subform[5].P8_Line1_Countries6[0]",
  trip6DateLeft: "form1[0].#subform[5].P8_Line1_DateLeft6[0]",
  trip6DateReturned: "form1[0].#subform[5].P8_Line1_DateReturn6[0]",
};

const GENDER_FIELDS = {
  male: "form1[0].#subform[1].P2_Line7_Gender[0]",
  female: "form1[0].#subform[1].P2_Line7_Gender[1]",
} as const;

const ETHNICITY_FIELDS = {
  hispanic: "form1[0].#subform[2].P7_Line1_Ethnicity[0]",
  not_hispanic: "form1[0].#subform[2].P7_Line1_Ethnicity[1]",
} as const;

const RACE_FIELDS = {
  american_indian: "form1[0].#subform[2].P7_Line2_Race[0]",
  asian: "form1[0].#subform[2].P7_Line2_Race[1]",
  black: "form1[0].#subform[2].P7_Line2_Race[2]",
  pacific_islander: "form1[0].#subform[2].P7_Line2_Race[3]",
  white: "form1[0].#subform[2].P7_Line2_Race[4]",
} as const;

const HAIR_FIELDS: Record<string, string> = {
  bald: "form1[0].#subform[2].P7_Line6_Hair[0]",
  black: "form1[0].#subform[2].P7_Line6_Hair[1]",
  blond: "form1[0].#subform[2].P7_Line6_Hair[2]",
  brown: "form1[0].#subform[2].P7_Line6_Hair[3]",
  gray: "form1[0].#subform[2].P7_Line6_Hair[4]",
  red: "form1[0].#subform[2].P7_Line6_Hair[5]",
  sandy: "form1[0].#subform[2].P7_Line6_Hair[6]",
  white: "form1[0].#subform[2].P7_Line6_Hair[7]",
  other: "form1[0].#subform[2].P7_Line6_Hair[8]",
};

const EYE_FIELDS: Record<string, string> = {
  black: "form1[0].#subform[2].P7_Line5_Eye[0]",
  blue: "form1[0].#subform[2].P7_Line5_Eye[1]",
  brown: "form1[0].#subform[2].P7_Line5_Eye[2]",
  gray: "form1[0].#subform[2].P7_Line5_Eye[3]",
  green: "form1[0].#subform[2].P7_Line5_Eye[4]",
  hazel: "form1[0].#subform[2].P7_Line5_Eye[5]",
  maroon: "form1[0].#subform[2].P7_Line5_Eye[6]",
  pink: "form1[0].#subform[2].P7_Line5_Eye[7]",
  other: "form1[0].#subform[2].P7_Line5_Eye[8]",
};

const MARITAL_STATUS_FIELDS: Record<string, string> = {
  single: "form1[0].#subform[3].P10_Line1_MaritalStatus[0]",
  married: "form1[0].#subform[3].P10_Line1_MaritalStatus[1]",
  divorced: "form1[0].#subform[3].P10_Line1_MaritalStatus[2]",
  widowed: "form1[0].#subform[3].P10_Line1_MaritalStatus[3]",
  separated: "form1[0].#subform[3].P10_Line1_MaritalStatus[4]",
};

export function formatDateForPdf(isoDate: string): string {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${month}/${day}/${year}`;
}

function setYesNoPair(
  fields: Record<string, string>,
  answer: "yes" | "no" | undefined,
  yesField: string,
  noField: string
): void {
  if (!answer) return;
  fields[yesField] = answer === "yes" ? "yes" : "no";
  fields[noField] = answer === "no" ? "yes" : "no";
}

function mapWeight(fields: Record<string, string>, weight: string): void {
  const digits = weight.replace(/\D/g, "").padStart(3, " ").slice(-3);
  const [d1, d2, d3] = digits.split("");
  if (d1?.trim()) fields["form1[0].#subform[2].P7_Line4_Pounds1[0]"] = d1.trim();
  if (d2?.trim()) fields["form1[0].#subform[2].P7_Line4_Pounds2[0]"] = d2.trim();
  if (d3?.trim()) fields["form1[0].#subform[2].P7_Line4_Pounds3[0]"] = d3.trim();
}

export function answersToPdfFields(
  answers: Partial<N400Answers>
): Record<string, string> {
  const fields: Record<string, string> = {};

  for (const [key, pdfField] of Object.entries(n400FieldMapping)) {
    const value = answers[key as keyof N400Answers];
    if (value == null) continue;
    const text = String(value);
    if (!text) continue;

    const fieldNames = (Array.isArray(pdfField) ? pdfField : [pdfField]).filter(
      (name): name is string => Boolean(name)
    );
    const formatted =
      key.includes("Date") || key.endsWith("Since") || key.endsWith("From") || key.endsWith("To")
        ? formatDateForPdf(text)
        : text;

    for (const name of fieldNames) {
      fields[name] = formatted;
    }
  }

  if (answers.gender) {
    fields[GENDER_FIELDS[answers.gender]] = "yes";
  }

  if (answers.ethnicity) {
    fields[ETHNICITY_FIELDS[answers.ethnicity]] = "yes";
  }

  if (answers.race) {
    const raceField = RACE_FIELDS[answers.race];
    if (raceField) fields[raceField] = "yes";
  }

  if (answers.hairColor && HAIR_FIELDS[answers.hairColor]) {
    fields[HAIR_FIELDS[answers.hairColor]] = "yes";
  }

  if (answers.eyeColor && EYE_FIELDS[answers.eyeColor]) {
    fields[EYE_FIELDS[answers.eyeColor]] = "yes";
  }

  if (answers.heightFeet) {
    fields["form1[0].#subform[2].P7_Line3_HeightFeet[0]"] = answers.heightFeet;
  }
  if (answers.heightInches) {
    fields["form1[0].#subform[2].P7_Line3_HeightInches[0]"] = answers.heightInches;
  }

  if (answers.weight) {
    mapWeight(fields, answers.weight);
  }

  if (answers.maritalStatus && MARITAL_STATUS_FIELDS[answers.maritalStatus]) {
    fields[MARITAL_STATUS_FIELDS[answers.maritalStatus]] = "yes";
  }

  if (answers.otherNamesUsed) {
    setYesNoPair(
      fields,
      answers.otherNamesUsed,
      "form1[0].#subform[1].P2_Line34_NameChange[0]",
      "form1[0].#subform[1].P2_Line34_NameChange[1]"
    );
  }

  for (const q of moralCharacterQuestions) {
    const answer = answers[q.id as keyof N400Answers] as "yes" | "no" | undefined;
    setYesNoPair(fields, answer, q.yesField, q.noField);
  }

  return fields;
}
