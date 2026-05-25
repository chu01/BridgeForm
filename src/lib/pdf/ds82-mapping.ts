import type { Ds82Answers } from "@/lib/schemas/ds82";

function splitDate(isoDate: string): { mm: string; dd: string; yyyy: string } {
  if (!isoDate) return { mm: "", dd: "", yyyy: "" };
  const [yyyy, mm, dd] = isoDate.split("-");
  return { mm: mm ?? "", dd: dd ?? "", yyyy: yyyy ?? "" };
}

function splitSsn(ssn: string): { p1: string; p2: string; p3: string } {
  const digits = ssn.replace(/\D/g, "");
  return {
    p1: digits.slice(0, 3),
    p2: digits.slice(3, 5),
    p3: digits.slice(5, 9),
  };
}

function formatDateMmDdYyyy(isoDate: string): string {
  const { mm, dd, yyyy } = splitDate(isoDate);
  if (!mm || !dd || !yyyy) return "";
  return `${mm}/${dd}/${yyyy}`;
}

export function answersToPdfFields(
  answers: Partial<Ds82Answers>
): Record<string, string> {
  const fields: Record<string, string> = {};
  const dob = splitDate(answers.dateOfBirth ?? "");
  const ssn = splitSsn(answers.ssn ?? "");

  const map: Record<string, string | undefined> = {
    "App Name Last": answers.lastName,
    "App First": answers.firstName,
    "App Middle": answers.middleName,
    "App Place of Birth": answers.placeOfBirth,
    "App DOB MM": dob.mm,
    "App DOB DD": dob.dd,
    "App DOB YYYY": dob.yyyy,
    "App SSN 1": ssn.p1,
    "App SSN 2": ssn.p2,
    "App SSN 3": ssn.p3,
    "App Email": answers.email,
    "App Phone 1": answers.phone?.slice(0, 3),
    "App Phone 2": answers.phone?.slice(3, 6),
    "App Phone 3": answers.phone?.slice(6, 10),
    "Your name as printed on your most recent U.S. passport book and/or passport card":
      answers.nameOnPreviousPassport,
    "Most recent U.S. passport book number": answers.previousBookNumber,
    "Most recent U.S. passport card number": answers.previousCardNumber,
    "Book Issue Date mm/dd/yyyy": formatDateMmDdYyyy(answers.bookIssueDate ?? ""),
    "App Mailing Address Line 1": answers.mailingStreet,
    "App Mailing Address Line 2": answers.mailingApt,
    "App Mailing Address City": answers.mailingCity,
    "Permanent Address State": answers.mailingState,
    "Permanent Address Zip Code": answers.mailingZip,
    "Permanent Address Street": answers.mailingStreet,
    "Permanent Address City": answers.mailingCity,
    Height: answers.height,
    "Hair Color": answers.hairColor,
    "Eye Color": answers.eyeColor,
    "Emergency Contact Name": answers.emergencyName,
    "Emergency Contact Phone": answers.emergencyPhone,
    "Relationship to Applicant": answers.emergencyRelationship,
  };

  for (const [key, value] of Object.entries(map)) {
    if (value) fields[key] = value;
  }

  return fields;
}
