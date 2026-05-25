import { z } from "zod";

/**
 * N-400 Part 12 — moral character & security questions.
 * Maps to official PDF yes/no checkbox pairs ([0] = Yes, [1] = No).
 */
export interface MoralCharacterQuestion {
  readonly id: string;
  readonly item: string;
  readonly label: string;
  readonly helpText?: string;
  readonly yesField: string;
  readonly noField: string;
}

export const moralCharacterQuestions = [
  {
    id: "mc01_claimedCitizen",
    item: "1",
    label: "Have you EVER claimed to be a U.S. citizen in any way?",
    yesField: "form1[0].#subform[5].P9_Line1[0]",
    noField: "form1[0].#subform[5].P9_Line1[1]",
  },
  {
    id: "mc02_registeredToVote",
    item: "2",
    label: "Have you EVER registered to vote in any election in the United States?",
    yesField: "form1[0].#subform[5].P9_Line2[0]",
    noField: "form1[0].#subform[5].P9_Line2[1]",
  },
  {
    id: "mc03_votedInElection",
    item: "3",
    label: "Have you EVER voted in any election in the United States?",
    yesField: "form1[0].#subform[5].P9_Line3[0]",
    noField: "form1[0].#subform[5].P9_Line3[1]",
  },
  {
    id: "mc04_hereditaryTitle",
    item: "4",
    label:
      "Do you now have, or did you EVER have, a hereditary title or an order of nobility in any foreign country?",
    yesField: "form1[0].#subform[5].P9_Line4[0]",
    noField: "form1[0].#subform[5].P9_Line4[1]",
  },
  {
    id: "mc05_overthrowGovernment",
    item: "5",
    label:
      "Have you EVER been a member of, or in any way associated with, an organization that advocated overthrow of any government by force or violence?",
    yesField: "form1[0].#subform[4].P9_Line5a[0]",
    noField: "form1[0].#subform[4].P9_Line5a[1]",
  },
  {
    id: "mc06a_workedInPrison",
    item: "6.a",
    label:
      "Have you EVER worked, volunteered, or otherwise served in a prison, jail, detention facility, or labor camp?",
    yesField: "form1[0].#subform[6].P9_Line7a[0]",
    noField: "form1[0].#subform[6].P9_Line7a[1]",
  },
  {
    id: "mc06b_beenMemberOfGroup",
    item: "6.b",
    label:
      "Have you EVER been a member of, or in any way associated with, a group that used a weapon with intent to harm?",
    yesField: "form1[0].#subform[6].P9_Line7.b.[0]",
    noField: "form1[0].#subform[6].P9_Line7.b.[1]",
  },
  {
    id: "mc06c_usedWeapon",
    item: "6.c",
    label:
      "Have you EVER used a weapon with intent to harm another person, or to cause damage to property?",
    yesField: "form1[0].#subform[6].P9_Line7.c[0]",
    noField: "form1[0].#subform[6].P9_Line7.c[1]",
  },
  {
    id: "mc06d_kidnapping",
    item: "6.d",
    label: "Have you EVER engaged in kidnapping, assassination, or hijacking?",
    yesField: "form1[0].#subform[6].P9_Line7.e[0]",
    noField: "form1[0].#subform[6].P9_Line7.e[1]",
  },
  {
    id: "mc06e_threatenedViolence",
    item: "6.e",
    label:
      "Have you EVER threatened to use a weapon or explosive with intent to harm or damage?",
    yesField: "form1[0].#subform[6].P9_Line7.f[0]",
    noField: "form1[0].#subform[6].P9_Line7.f[1]",
  },
  {
    id: "mc06f_torture",
    item: "6.f",
    label:
      "Have you EVER been involved in torture, genocide, or severe violations of religious freedom?",
    yesField: "form1[0].#subform[6].P9_Line7.g[0]",
    noField: "form1[0].#subform[6].P9_Line7.g[1]",
  },
  {
    id: "mc07_militaryService",
    item: "7",
    label:
      "Have you EVER served in, been a member of, or assisted any military or paramilitary unit?",
    yesField: "form1[0].#subform[6].P9_Line8a[0]",
    noField: "form1[0].#subform[6].P9_Line8a[1]",
  },
  {
    id: "mc08_armedGroup",
    item: "8",
    label:
      "Have you EVER served in, been a member of, or participated in any armed group?",
    yesField: "form1[0].#subform[6].P9_Line8b[0]",
    noField: "form1[0].#subform[6].P9_Line8b[1]",
  },
  {
    id: "mc09_communistParty",
    item: "9",
    label:
      "Are you now or have you EVER been a member of the Communist Party or any totalitarian party?",
    yesField: "form1[0].#subform[6].P9_Line9[0]",
    noField: "form1[0].#subform[6].P9_Line9[1]",
  },
  {
    id: "mc10a_naziGovernment",
    item: "10.a",
    label:
      "During World War II, did you EVER serve in, or work for, the Nazi government of Germany?",
    yesField: "form1[0].#subform[6].P9_Line10a[0]",
    noField: "form1[0].#subform[6].P9_Line10a[1]",
  },
  {
    id: "mc10b_genocide",
    item: "10.b",
    label: "Did you EVER participate in persecution because of race, religion, or national origin?",
    yesField: "form1[0].#subform[6].P9_Line10b[0]",
    noField: "form1[0].#subform[6].P9_Line10b[1]",
  },
  {
    id: "mc10c_tortureGenocide",
    item: "10.c",
    label: "Did you EVER participate in torture or genocide?",
    yesField: "form1[0].#subform[6].P9_Line10c[0]",
    noField: "form1[0].#subform[6].P9_Line10c[1]",
  },
  {
    id: "mc11_killedPerson",
    item: "11",
    label: "Have you EVER killed any person?",
    yesField: "form1[0].#subform[6].P9_Line11[0]",
    noField: "form1[0].#subform[6].P9_Line11[1]",
  },
  {
    id: "mc12_severelyInjured",
    item: "12",
    label: "Have you EVER severely injured any person?",
    yesField: "form1[0].#subform[6].P9_Line12[0]",
    noField: "form1[0].#subform[6].P9_Line12[1]",
  },
  {
    id: "mc13_sexualConduct",
    item: "13",
    label:
      "Have you EVER engaged in any sexual contact without that person's consent?",
    yesField: "form1[0].#subform[6].P9_Line13[0]",
    noField: "form1[0].#subform[6].P9_Line13[1]",
  },
  {
    id: "mc14_sabotage",
    item: "14",
    label:
      "Have you EVER been involved in sabotage, espionage, or tried to overthrow any government?",
    yesField: "form1[0].#subform[6].P9_Line14[0]",
    noField: "form1[0].#subform[6].P9_Line14[1]",
  },
  {
    id: "mc15a_failedToSupport",
    item: "15.a",
    label:
      "Have you EVER failed to support your dependents or pay court-ordered child support?",
    yesField: "form1[0].#subform[7].P9_Line15a[0]",
    noField: "form1[0].#subform[7].P9_Line15a[1]",
  },
  {
    id: "mc15b_misrepresentation",
    item: "15.b",
    label:
      "Have you EVER made any misrepresentation to obtain public benefits in the United States?",
    yesField: "form1[0].#subform[7].P9_Line15b[0]",
    noField: "form1[0].#subform[7].P9_Line15b[1]",
  },
  {
    id: "mc16_crimeNotArrested",
    item: "16",
    label:
      "Have you EVER committed a crime or offense for which you were NOT arrested?",
    yesField: "form1[0].#subform[7].P12_Line16[0]",
    noField: "form1[0].#subform[7].P12_Line16[1]",
  },
  {
    id: "mc17a_arrested",
    item: "17.a",
    label: "Have you EVER been arrested, cited, or detained by any law enforcement officer?",
    yesField: "form1[0].#subform[8].P11_Line17A[0]",
    noField: "form1[0].#subform[8].P11_Line17A[1]",
  },
  {
    id: "mc17b_charged",
    item: "17.b",
    label: "Have you EVER been charged with committing any crime or offense?",
    yesField: "form1[0].#subform[8].P11_Line17B[0]",
    noField: "form1[0].#subform[8].P11_Line17B[1]",
  },
  {
    id: "mc17c_convicted",
    item: "17.c",
    label: "Have you EVER been convicted of a crime or offense?",
    yesField: "form1[0].#subform[8].P11_Line17C[0]",
    noField: "form1[0].#subform[8].P11_Line17C[1]",
  },
  {
    id: "mc17d_jailed",
    item: "17.d",
    label: "Have you EVER been placed in an alternative sentencing program or rehabilitative program?",
    yesField: "form1[0].#subform[8].P12_Line17d[0]",
    noField: "form1[0].#subform[8].P12_Line17d[1]",
  },
  {
    id: "mc17e_residentialProgram",
    item: "17.e",
    label:
      "Have you EVER received a suspended sentence, been placed on probation, or been imprisoned?",
    yesField: "form1[0].#subform[8].P12_Line17e[0]",
    noField: "form1[0].#subform[8].P12_Line17e[1]",
  },
  {
    id: "mc17f_beenInJail",
    item: "17.f",
    label: "Have you EVER been in jail or prison?",
    yesField: "form1[0].#subform[8].P12_Line17f[0]",
    noField: "form1[0].#subform[8].P12_Line17f[1]",
  },
  {
    id: "mc17g_drivingUnderInfluence",
    item: "17.g",
    label: "Have you EVER been convicted of driving under the influence of alcohol or drugs?",
    yesField: "form1[0].#subform[8].P12_Line17g[0]",
    noField: "form1[0].#subform[8].P12_Line17g[1]",
  },
  {
    id: "mc17h_habitualDrunkard",
    item: "17.h",
    label: "Are you now or have you EVER been a habitual drunkard?",
    yesField: "form1[0].#subform[8].P12_Line17h[0]",
    noField: "form1[0].#subform[8].P12_Line17h[1]",
  },
  {
    id: "mc18_prostitution",
    item: "18",
    label:
      "Have you EVER engaged in prostitution, or procured anyone for prostitution?",
    yesField: "form1[0].#subform[8].P12_Line18[0]",
    noField: "form1[0].#subform[8].P12_Line18[1]",
  },
  {
    id: "mc19_illegalGambling",
    item: "19",
    label: "Have you EVER sold or smuggled controlled substances, or engaged in illegal gambling?",
    yesField: "form1[0].#subform[8].P12_Line19[0]",
    noField: "form1[0].#subform[8].P12_Line19[1]",
  },
  {
    id: "mc20_liedForImmigration",
    item: "20",
    label:
      "Have you EVER lied to any U.S. government official to gain immigration benefits or entry?",
    yesField: "form1[0].#subform[8].P12_Line20[0]",
    noField: "form1[0].#subform[8].P12_Line20[1]",
  },
  {
    id: "mc21_removedFromUS",
    item: "21",
    label: "Have you EVER been removed, excluded, or deported from the United States?",
    yesField: "form1[0].#subform[8].P12_Line21[0]",
    noField: "form1[0].#subform[8].P12_Line21[1]",
  },
  {
    id: "mc22a_selectiveService",
    item: "22.a",
    label: "Are you a male who lived in the U.S. at any time between ages 18 and 26?",
    yesField: "form1[0].#subform[8].P9_Line22a[0]",
    noField: "form1[0].#subform[8].P9_Line22a[1]",
  },
  {
    id: "mc22b_registeredSelectiveService",
    item: "22.b",
    label: "If yes, did you register for the Selective Service?",
    yesField: "form1[0].#subform[8].Pt9_Line22b[0]",
    noField: "form1[0].#subform[8].Pt9_Line22b[1]",
    helpText: "Only answer if you answered Yes to question 22.a",
  },
  {
    id: "mc23_leftToAvoidDraft",
    item: "23",
    label:
      "Have you EVER left the United States to avoid being drafted in the U.S. armed forces?",
    yesField: "form1[0].#subform[8].P12_Line23[0]",
    noField: "form1[0].#subform[8].P12_Line23[1]",
  },
  {
    id: "mc24_appliedForExemption",
    item: "24",
    label:
      "Have you EVER applied for any type of exemption from military service in the U.S. armed forces?",
    yesField: "form1[0].#subform[8].P12_Line24[0]",
    noField: "form1[0].#subform[8].P12_Line24[1]",
  },
  {
    id: "mc25_servedInArmedForces",
    item: "25",
    label: "Have you EVER served in the U.S. armed forces?",
    yesField: "form1[0].#subform[8].P12_Line25[0]",
    noField: "form1[0].#subform[8].P12_Line25[1]",
  },
  {
    id: "mc26a_currentlyInArmedForces",
    item: "26.a",
    label: "Are you currently a member of the U.S. armed forces?",
    yesField: "form1[0].#subform[9].P12_Line26a[0]",
    noField: "form1[0].#subform[9].P12_Line26a[1]",
  },
  {
    id: "mc26b_courtMartialed",
    item: "26.b",
    label:
      "Have you EVER been court-martialed or received a discharge characterized as other than honorable?",
    yesField: "form1[0].#subform[9].P12_Line26b[0]",
    noField: "form1[0].#subform[9].P12_Line26b[1]",
  },
  {
    id: "mc26c_deserted",
    item: "26.c",
    label: "Have you EVER deserted from the U.S. armed forces?",
    yesField: "form1[0].#subform[9].P12_Line26c[0]",
    noField: "form1[0].#subform[9].P12_Line26c[1]",
  },
  {
    id: "mc26d_hereditaryTitleRenounce",
    item: "26.d",
    label:
      "If you answered Yes to question 4, are you willing to give up any hereditary titles?",
    yesField: "form1[0].#subform[9].P11_Line26d[0]",
    noField: "form1[0].#subform[9].P11_Line26d[1]",
  },
  {
    id: "mc27_supportConstitution",
    item: "27",
    label:
      "Do you support the Constitution and form of government of the United States?",
    yesField: "form1[0].#subform[9].P12_Line27[0]",
    noField: "form1[0].#subform[9].P12_Line27[1]",
  },
  {
    id: "mc28_understandOath",
    item: "28",
    label:
      "Do you understand the full Oath of Allegiance to the United States?",
    yesField: "form1[0].#subform[9].P12_Line28[0]",
    noField: "form1[0].#subform[9].P12_Line28[1]",
  },
  {
    id: "mc29_willingToTakeOath",
    item: "29",
    label:
      "Are you willing to take the full Oath of Allegiance to the United States?",
    yesField: "form1[0].#subform[9].P9_Line29[0]",
    noField: "form1[0].#subform[9].P9_Line29[1]",
  },
  {
    id: "mc30a_bearArms",
    item: "30.a",
    label:
      "Are you willing to bear arms on behalf of the United States if required by law?",
    yesField: "form1[0].#subform[9].P12_Line30a[0]",
    noField: "form1[0].#subform[9].P12_Line30a[1]",
  },
  {
    id: "mc30b_noncombatant",
    item: "30.b",
    label:
      "Are you willing to perform noncombatant services if required by law?",
    yesField: "form1[0].#subform[9].P12_Line30b[0]",
    noField: "form1[0].#subform[9].P12_Line30b[1]",
  },
  {
    id: "mc31_nationalImportance",
    item: "31",
    label:
      "Are you willing to perform work of national importance under civilian direction if required?",
    yesField: "form1[0].#subform[9].P12_Line31[0]",
    noField: "form1[0].#subform[9].P12_Line31[1]",
  },
  {
    id: "mc32_oathOfAllegiance",
    item: "32",
    label: "If the law requires it, are you willing to bear arms for the United States?",
    yesField: "form1[0].#subform[9].P12_Line32[0]",
    noField: "form1[0].#subform[9].P12_Line32[1]",
  },
] as const satisfies readonly MoralCharacterQuestion[];

export type MoralCharacterAnswerId =
  (typeof moralCharacterQuestions)[number]["id"];

export type MoralCharacterAnswers = {
  [Q in (typeof moralCharacterQuestions)[number] as Q["id"]]: "yes" | "no";
};

export const yesNoEnum = z.enum(["yes", "no"]);

export function buildMoralCharacterSchema() {
  const shape: Record<string, typeof yesNoEnum> = {};
  for (const q of moralCharacterQuestions) {
    shape[q.id] = yesNoEnum;
  }
  return z.object(shape);
}

export function moralCharacterDefaults(): MoralCharacterAnswers {
  const defaults = {} as MoralCharacterAnswers;
  for (const q of moralCharacterQuestions) {
    defaults[q.id] = "no";
  }
  defaults.mc27_supportConstitution = "yes";
  defaults.mc28_understandOath = "yes";
  defaults.mc29_willingToTakeOath = "yes";
  defaults.mc30a_bearArms = "yes";
  defaults.mc30b_noncombatant = "yes";
  defaults.mc31_nationalImportance = "yes";
  defaults.mc32_oathOfAllegiance = "yes";
  return defaults;
}
