import { z } from "zod";

export const ds11Schema = z.object({
  // Applicant type
  applyingForMinor: z.enum(["yes", "no"]),
  minorUnder16: z.enum(["yes", "no"]).optional(),

  // Personal — applicant (child or adult)
  firstName: z.string().min(1, "Required"),
  middleName: z.string().optional(),
  lastName: z.string().min(1, "Required"),
  dateOfBirth: z.string().min(1, "Required"),
  placeOfBirth: z.string().min(1, "Required"),
  gender: z.enum(["male", "female"]),
  ssn: z.string().optional().or(z.literal("")),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().min(10, "Required"),

  // Document type
  applyingForBook: z.enum(["yes", "no"]),
  applyingForCard: z.enum(["yes", "no"]),
  bookSize: z.enum(["regular", "large"]).optional(),

  // Address
  streetAddress: z.string().min(1, "Required"),
  aptNumber: z.string().optional(),
  city: z.string().min(1, "Required"),
  state: z.string().min(1, "Required"),
  zipCode: z.string().min(5, "Required"),
  country: z.string().optional(),

  // Physical
  height: z.string().optional(),
  hairColor: z.string().optional(),
  eyeColor: z.string().optional(),

  // Parent / guardian (required for minors)
  parent1FirstName: z.string().optional(),
  parent1LastName: z.string().optional(),
  parent1DateOfBirth: z.string().optional(),
  parent1PlaceOfBirth: z.string().optional(),
  parent1IsUsCitizen: z.enum(["yes", "no"]).optional(),

  parent2FirstName: z.string().optional(),
  parent2LastName: z.string().optional(),
  parent2DateOfBirth: z.string().optional(),
  parent2PlaceOfBirth: z.string().optional(),
  parent2IsUsCitizen: z.enum(["yes", "no"]).optional(),

  // Emergency contact
  emergencyName: z.string().optional(),
  emergencyPhone: z.string().optional(),
  emergencyRelationship: z.string().optional(),
});

export type Ds11Answers = z.infer<typeof ds11Schema>;

export const ds11DefaultValues: Partial<Ds11Answers> = {
  applyingForMinor: "yes",
  minorUnder16: "yes",
  applyingForBook: "yes",
  applyingForCard: "no",
  bookSize: "regular",
};
