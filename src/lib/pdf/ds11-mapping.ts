import type { Ds11Answers } from "@/lib/schemas/ds11";

function splitDate(isoDate: string): { m: string; d: string; y: string } {
  if (!isoDate) return { m: "", d: "", y: "" };
  const [y, m, d] = isoDate.split("-");
  return { m: m ?? "", d: d ?? "", y: y ?? "" };
}

function splitSsn(ssn: string): { p1: string; p2: string; p3: string } {
  const digits = ssn.replace(/\D/g, "");
  return {
    p1: digits.slice(0, 3),
    p2: digits.slice(3, 5),
    p3: digits.slice(5, 9),
  };
}

export function answersToPdfFields(
  answers: Partial<Ds11Answers>
): Record<string, string> {
  const fields: Record<string, string> = {};
  const dob = splitDate(answers.dateOfBirth ?? "");
  const ssn = splitSsn(answers.ssn ?? "");

  const map: Record<string, string | undefined> = {
    "Applicant Last Name": answers.lastName,
    "Applicant First Name": answers.firstName,
    "Applicant Middle Name": answers.middleName,
    "Applicant Place of Birth": answers.placeOfBirth,
    "Applicant DOB M": dob.m,
    "Applicant DOB D": dob.d,
    "Applicant DOB Y": dob.y,
    "Applicant SSN 1": ssn.p1,
    "Applicant SSN 2": ssn.p2,
    "Applicant SSN 3": ssn.p3,
    "Applicant Email": answers.email,
    "Applicant Phone 1": answers.phone?.slice(0, 3),
    "Applicant Phone 2": answers.phone?.slice(3, 6),
    "Applicant Phone 3": answers.phone?.slice(6, 10),
    "Applicant Address Street": answers.streetAddress,
    "Applicant Address City": answers.city,
    "Applicant Address State": answers.state,
    "Applicant Address Zip Code": answers.zipCode,
    "Applicant Address Country": answers.country ?? "USA",
    "Permanent Address Street": answers.streetAddress,
    "Permanent Address City": answers.city,
    "Permanent Address State": answers.state,
    "Permanent Address Zip Code": answers.zipCode,
    "Permanent Address Apartment/Unit": answers.aptNumber,
    Height: answers.height,
    "Hair Color": answers.hairColor,
    "Eye Color": answers.eyeColor,
    "Parent 1 Last Name": answers.parent1LastName,
    "Parent 1 FM Name": answers.parent1FirstName,
    "Parent 1 DOB": answers.parent1DateOfBirth
      ? formatUsDate(answers.parent1DateOfBirth)
      : undefined,
    "Parent 1 Place of Birth": answers.parent1PlaceOfBirth,
    "Parent 2 Last Name": answers.parent2LastName,
    "Parent 2 FM Name": answers.parent2FirstName,
    "Parent 2 DOB": answers.parent2DateOfBirth
      ? formatUsDate(answers.parent2DateOfBirth)
      : undefined,
    "Parent 2 Place of Birth": answers.parent2PlaceOfBirth,
    "Emergency Contact Name": answers.emergencyName,
    "Emergency Contact Phone": answers.emergencyPhone,
    "Relationship to Applicant": answers.emergencyRelationship,
  };

  for (const [key, value] of Object.entries(map)) {
    if (value) fields[key] = value;
  }

  return fields;
}

function formatUsDate(isoDate: string): string {
  const { m, d, y } = splitDate(isoDate);
  if (!m || !d || !y) return "";
  return `${m}/${d}/${y}`;
}
