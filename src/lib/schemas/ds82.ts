import { z } from "zod";

export const ds82Schema = z.object({
  // Eligibility
  passportIssuedWithin15Years: z.enum(["yes", "no"]),
  wasAge16OrOlder: z.enum(["yes", "no"]),
  sameNameOnPassport: z.enum(["yes", "no"]),
  passportDamagedOrLost: z.enum(["yes", "no"]),

  // Document type
  applyingForBook: z.enum(["yes", "no"]),
  applyingForCard: z.enum(["yes", "no"]),
  bookSize: z.enum(["regular", "large"]).optional(),

  // Personal
  firstName: z.string().min(1, "Required"),
  middleName: z.string().optional(),
  lastName: z.string().min(1, "Required"),
  dateOfBirth: z.string().min(1, "Required"),
  placeOfBirth: z.string().min(1, "Required"),
  ssn: z.string().min(9, "Enter full SSN").max(11).optional().or(z.literal("")),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(10, "Enter a valid phone number"),

  // Previous passport
  nameOnPreviousPassport: z.string().optional(),
  previousBookNumber: z.string().optional(),
  previousCardNumber: z.string().optional(),
  bookIssueDate: z.string().optional(),

  // Address
  mailingStreet: z.string().min(1, "Required"),
  mailingApt: z.string().optional(),
  mailingCity: z.string().min(1, "Required"),
  mailingState: z.string().min(1, "Required"),
  mailingZip: z.string().min(5, "Required"),

  // Physical
  height: z.string().optional(),
  hairColor: z.string().optional(),
  eyeColor: z.string().optional(),

  // Emergency contact
  emergencyName: z.string().optional(),
  emergencyPhone: z.string().optional(),
  emergencyRelationship: z.string().optional(),
});

export type Ds82Answers = z.infer<typeof ds82Schema>;

export const ds82DefaultValues: Partial<Ds82Answers> = {
  passportIssuedWithin15Years: "yes",
  wasAge16OrOlder: "yes",
  sameNameOnPassport: "yes",
  passportDamagedOrLost: "no",
  applyingForBook: "yes",
  applyingForCard: "no",
  bookSize: "regular",
};
