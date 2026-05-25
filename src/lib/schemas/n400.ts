import { z } from "zod";
import {
  buildMoralCharacterSchema,
  moralCharacterDefaults,
  type MoralCharacterAnswers,
} from "@/lib/forms/n400/moral-character";

const optionalText = z.string().optional();

const baseN400Schema = z.object({
  // Part 1 — Eligibility
  applyingForCitizenship: z.enum(["yes", "no"]),
  currentImmigrationStatus: z.string().min(1, "Required"),
  greenCardDate: z.string().min(1, "Required"),

  // Part 2 — Personal Information
  legalFirstName: z.string().min(1, "Required"),
  legalMiddleName: optionalText,
  legalLastName: z.string().min(1, "Required"),
  otherNamesUsed: z.enum(["yes", "no"]),
  otherNames: optionalText,
  dateOfBirth: z.string().min(1, "Required"),
  countryOfBirth: z.string().min(1, "Required"),
  countryOfCitizenship: z.string().min(1, "Required"),

  // Part 2 — Biographic
  gender: z.enum(["male", "female"]),
  ssn: optionalText,
  heightFeet: z.string().min(1, "Required"),
  heightInches: z.string().min(1, "Required"),
  weight: z.string().min(1, "Required"),
  hairColor: z.enum([
    "bald",
    "black",
    "blond",
    "brown",
    "gray",
    "red",
    "sandy",
    "white",
    "other",
  ]),
  eyeColor: z.enum([
    "black",
    "blue",
    "brown",
    "gray",
    "green",
    "hazel",
    "maroon",
    "pink",
    "other",
  ]),
  ethnicity: z.enum(["hispanic", "not_hispanic"]),
  race: z.enum([
    "american_indian",
    "asian",
    "black",
    "pacific_islander",
    "white",
  ]),

  // Part 3 — Contact
  streetAddress: z.string().min(1, "Required"),
  aptNumber: optionalText,
  city: z.string().min(1, "Required"),
  state: z.string().min(1, "Required"),
  zipCode: z.string().min(5, "Enter a valid ZIP code"),
  phoneNumber: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),

  // Part 4 — Residence (5-year history)
  currentAddressSince: z.string().min(1, "Required"),
  priorAddress1Street: optionalText,
  priorAddress1City: optionalText,
  priorAddress1State: optionalText,
  priorAddress1Zip: optionalText,
  priorAddress1From: optionalText,
  priorAddress1To: optionalText,
  priorAddress2Street: optionalText,
  priorAddress2City: optionalText,
  priorAddress2State: optionalText,
  priorAddress2Zip: optionalText,
  priorAddress2From: optionalText,
  priorAddress2To: optionalText,
  priorAddress3Street: optionalText,
  priorAddress3City: optionalText,
  priorAddress3State: optionalText,
  priorAddress3Zip: optionalText,
  priorAddress3From: optionalText,
  priorAddress3To: optionalText,

  // Part 5 — Employment (5-year history)
  employerName: optionalText,
  occupation: optionalText,
  employer1From: optionalText,
  employer1To: optionalText,
  employer1City: optionalText,
  employer2Name: optionalText,
  employer2Occupation: optionalText,
  employer2From: optionalText,
  employer2To: optionalText,
  employer2City: optionalText,
  employer3Name: optionalText,
  employer3Occupation: optionalText,
  employer3From: optionalText,
  employer3To: optionalText,
  employer3City: optionalText,

  // Part 6 — Travel (last 5 years)
  traveledOutsideUS: z.enum(["yes", "no"]),
  trip1Country: optionalText,
  trip1DateLeft: optionalText,
  trip1DateReturned: optionalText,
  trip2Country: optionalText,
  trip2DateLeft: optionalText,
  trip2DateReturned: optionalText,
  trip3Country: optionalText,
  trip3DateLeft: optionalText,
  trip3DateReturned: optionalText,
  trip4Country: optionalText,
  trip4DateLeft: optionalText,
  trip4DateReturned: optionalText,
  trip5Country: optionalText,
  trip5DateLeft: optionalText,
  trip5DateReturned: optionalText,
  trip6Country: optionalText,
  trip6DateLeft: optionalText,
  trip6DateReturned: optionalText,

  // Part 7 — Marital Status
  maritalStatus: z.enum([
    "single",
    "married",
    "divorced",
    "widowed",
    "separated",
  ]),
  spouseIsUSCitizen: z.enum(["yes", "no"]).optional(),
  spouseFirstName: optionalText,
  spouseLastName: optionalText,
  spouseDateOfBirth: optionalText,
  spouseDateOfMarriage: optionalText,

  // Part 8 — Children
  hasChildren: z.enum(["yes", "no"]),
  numberOfChildren: optionalText,
  child1FirstName: optionalText,
  child1LastName: optionalText,
  child1DateOfBirth: optionalText,
  child2FirstName: optionalText,
  child2LastName: optionalText,
  child2DateOfBirth: optionalText,
  child3FirstName: optionalText,
  child3LastName: optionalText,
  child3DateOfBirth: optionalText,
});

const moralCharacterSchema = buildMoralCharacterSchema();

export const n400Schema = baseN400Schema.merge(moralCharacterSchema);

export type N400Answers = z.infer<typeof baseN400Schema> & MoralCharacterAnswers;

export const n400DefaultValues = {
  applyingForCitizenship: "yes",
  otherNamesUsed: "no",
  gender: "male",
  ethnicity: "not_hispanic",
  race: "white",
  hairColor: "brown",
  eyeColor: "brown",
  heightFeet: "5",
  heightInches: "0",
  traveledOutsideUS: "no",
  maritalStatus: "single",
  hasChildren: "no",
  ...moralCharacterDefaults(),
} as Partial<N400Answers>;
