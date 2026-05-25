import type { FormEditionInfo } from "./editions";

export type FormCategoryId =
  | "immigration"
  | "passport"
  | "tax"
  | "business"
  | "benefits"
  | "local";

export type FormStatus = "available" | "coming_soon";

export interface FormCategory {
  id: FormCategoryId;
  label: string;
  description: string;
  agency: string;
}

export interface FormDefinition {
  id: string;
  code: string;
  title: string;
  description: string;
  category: FormCategoryId;
  agency: string;
  status: FormStatus;
  href?: string;
  /** Current accepted edition — required for forms with barcodes/edition dates */
  edition?: FormEditionInfo;
}

export const formCategories: FormCategory[] = [
  {
    id: "immigration",
    label: "Immigration",
    description: "USCIS applications, renewals, and notifications",
    agency: "USCIS",
  },
  {
    id: "passport",
    label: "Passport & Travel",
    description: "U.S. passport applications, renewals, and replacements",
    agency: "U.S. Dept. of State",
  },
  {
    id: "tax",
    label: "Tax & IRS",
    description: "Federal tax returns, withholding, and IRS notices",
    agency: "IRS",
  },
  {
    id: "business",
    label: "Business & Employer",
    description: "EIN applications, payroll, and vendor registration",
    agency: "IRS / SBA",
  },
  {
    id: "benefits",
    label: "Benefits & Social Security",
    description: "Social Security, Medicare, and federal benefits",
    agency: "SSA",
  },
  {
    id: "local",
    label: "State & Local",
    description: "Permits, licenses, and municipal paperwork",
    agency: "State & Local Gov",
  },
];

export const formCatalog: FormDefinition[] = [
  // Immigration — USCIS
  {
    id: "n400",
    code: "N-400",
    title: "Application for Naturalization",
    description: "Apply for U.S. citizenship through naturalization.",
    category: "immigration",
    agency: "USCIS",
    status: "available",
    href: "/forms/n400",
    edition: {
      editionDate: "01/20/25",
      ombNumber: "1615-0052",
      expirationNote:
        "USCIS only accepts the current edition. Older editions (e.g., 04/01/24) will be rejected. BridgeForm uses edition 01/20/25.",
      officialDownloadUrl: "https://www.uscis.gov/sites/default/files/document/forms/n-400.pdf",
      acceptedEditionsUrl:
        "https://www.uscis.gov/forms/all-forms/forms-by-alphabetical-order",
      hasBarcode: true,
      barcodeType: "PDF417",
      barcodeEncodes:
        "Form N-400, edition date (01/20/25), page number, and case metadata",
    },
  },
  {
    id: "i90",
    code: "I-90",
    title: "Green Card Replacement",
    description: "Replace or renew your Permanent Resident Card.",
    category: "immigration",
    agency: "USCIS",
    status: "coming_soon",
    edition: {
      editionDate: "02/04/25",
      ombNumber: "1615-0135",
      expirationNote: "USCIS rejects expired editions. Always use the current I-90 edition.",
      officialDownloadUrl: "https://www.uscis.gov/sites/default/files/document/forms/i-90.pdf",
      hasBarcode: true,
      barcodeType: "PDF417",
      barcodeEncodes: "Form I-90, edition date, and page number",
    },
  },
  {
    id: "ar11",
    code: "AR-11",
    title: "Change of Address",
    description: "Notify USCIS of a change of address within 10 days.",
    category: "immigration",
    agency: "USCIS",
    status: "coming_soon",
  },
  {
    id: "i765",
    code: "I-765",
    title: "Employment Authorization",
    description: "Request employment authorization document (EAD).",
    category: "immigration",
    agency: "USCIS",
    status: "coming_soon",
  },

  // Passport — U.S. Department of State
  {
    id: "ds82",
    code: "DS-82",
    title: "U.S. Passport Renewal",
    description:
      "Renew your passport by mail if you meet eligibility requirements (issued within 15 years, age 16+).",
    category: "passport",
    agency: "U.S. Dept. of State",
    status: "available",
    href: "/forms/ds82",
    edition: {
      editionDate: "02/2025",
      ombNumber: "1405-0020",
      expirationNote: "Use the current DS-82 edition from travel.state.gov.",
      officialDownloadUrl: "https://eforms.state.gov/Forms/ds82_pdf.pdf",
      acceptedEditionsUrl:
        "https://travel.state.gov/content/travel/en/passports/how-apply/forms.html",
      hasBarcode: false,
      barcodeType: "none",
    },
  },
  {
    id: "ds11",
    code: "DS-11",
    title: "U.S. Passport Application (New & Minors)",
    description:
      "Apply for a first-time passport or a passport for a child under age 16. Must apply in person.",
    category: "passport",
    agency: "U.S. Dept. of State",
    status: "available",
    href: "/forms/ds11",
    edition: {
      editionDate: "07/2022",
      ombNumber: "1405-0004",
      expirationNote: "Use the current DS-11 edition from travel.state.gov.",
      officialDownloadUrl: "https://eforms.state.gov/Forms/ds11_pdf.pdf",
      acceptedEditionsUrl:
        "https://travel.state.gov/content/travel/en/passports/how-apply/forms.html",
      hasBarcode: false,
      barcodeType: "none",
    },
  },
  {
    id: "ds64",
    code: "DS-64",
    title: "Lost or Stolen Passport Statement",
    description: "Report a lost, stolen, or missing U.S. passport.",
    category: "passport",
    agency: "U.S. Dept. of State",
    status: "coming_soon",
    edition: {
      editionDate: "06/2023",
      expirationNote: "Submit with Form DS-11 if replacing a lost or stolen passport.",
      officialDownloadUrl: "https://eforms.state.gov/Forms/ds64_pdf.pdf",
      hasBarcode: false,
      barcodeType: "none",
    },
  },

  // Tax — IRS
  {
    id: "w4",
    code: "W-4",
    title: "Employee's Withholding Certificate",
    description: "Tell your employer how much federal tax to withhold from pay.",
    category: "tax",
    agency: "IRS",
    status: "coming_soon",
    edition: {
      editionDate: "12/31/24",
      expirationNote: "IRS forms include a revision date. Employers may require the current W-4 edition.",
      officialDownloadUrl: "https://www.irs.gov/pub/irs-pdf/fw4.pdf",
      hasBarcode: false,
      barcodeType: "none",
    },
  },
  {
    id: "w9",
    code: "W-9",
    title: "Request for Taxpayer Identification Number",
    description: "Provide your TIN to a person who must file an information return.",
    category: "tax",
    agency: "IRS",
    status: "coming_soon",
  },
  {
    id: "1040",
    code: "1040",
    title: "U.S. Individual Income Tax Return",
    description: "File your annual federal income tax return.",
    category: "tax",
    agency: "IRS",
    status: "coming_soon",
  },
  {
    id: "4868",
    code: "4868",
    title: "Application for Automatic Extension",
    description: "Request an automatic 6-month extension to file your tax return.",
    category: "tax",
    agency: "IRS",
    status: "coming_soon",
  },
  {
    id: "8822",
    code: "8822",
    title: "Change of Address",
    description: "Notify the IRS of a change in mailing address.",
    category: "tax",
    agency: "IRS",
    status: "coming_soon",
  },

  // Business
  {
    id: "ss4",
    code: "SS-4",
    title: "Application for Employer Identification Number",
    description: "Apply for an EIN for your business or organization.",
    category: "business",
    agency: "IRS",
    status: "coming_soon",
  },
  {
    id: "941",
    code: "941",
    title: "Employer's Quarterly Federal Tax Return",
    description: "Report income, Social Security, and Medicare taxes withheld.",
    category: "business",
    agency: "IRS",
    status: "coming_soon",
  },

  // Benefits — SSA
  {
    id: "ss5",
    code: "SS-5",
    title: "Application for a Social Security Card",
    description: "Apply for an original, replacement, or corrected Social Security card.",
    category: "benefits",
    agency: "SSA",
    status: "coming_soon",
  },

  // Local
  {
    id: "itin",
    code: "W-7",
    title: "Application for IRS Individual Taxpayer Identification Number",
    description: "Apply for an ITIN if you are not eligible for an SSN.",
    category: "local",
    agency: "IRS",
    status: "coming_soon",
  },
];

export function getCategory(id: FormCategoryId): FormCategory | undefined {
  return formCategories.find((c) => c.id === id);
}

export function getFormsByCategory(categoryId: FormCategoryId): FormDefinition[] {
  return formCatalog.filter((f) => f.category === categoryId);
}

export function getAvailableForms(): FormDefinition[] {
  return formCatalog.filter((f) => f.status === "available");
}

export function getFormById(id: string): FormDefinition | undefined {
  return formCatalog.find((f) => f.id === id);
}
