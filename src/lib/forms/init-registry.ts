import { registerFormConfig } from "./registry";
import type { Question } from "./types";
import { n400Schema, n400DefaultValues } from "@/lib/schemas/n400";
import { n400Questions, getVisibleQuestions as getVisibleN400 } from "@/lib/forms/n400/questions";
import { answersToPdfFields as n400ToPdf } from "@/lib/pdf/n400-mapping";
import { generateN400Checklist } from "@/lib/checklist/n400";
import { ds82Schema, ds82DefaultValues } from "@/lib/schemas/ds82";
import { ds82Questions, getVisibleDs82Questions } from "@/lib/forms/ds82/questions";
import { answersToPdfFields as ds82ToPdf } from "@/lib/pdf/ds82-mapping";
import { generateDs82Checklist } from "@/lib/checklist/ds82";
import { ds11Schema, ds11DefaultValues } from "@/lib/schemas/ds11";
import { ds11Questions, getVisibleDs11Questions } from "@/lib/forms/ds11/questions";
import { answersToPdfFields as ds11ToPdf } from "@/lib/pdf/ds11-mapping";
import { generateDs11Checklist } from "@/lib/checklist/ds11";

let initialized = false;

export function initFormRegistry(): void {
  if (initialized) return;
  initialized = true;

  registerFormConfig({
    formId: "n400",
    pdfFilename: "n400.pdf",
    downloadFilename: "N-400-filled.pdf",
    schema: n400Schema,
    defaultValues: n400DefaultValues,
    questions: n400Questions as Question[],
    getVisibleQuestions: (answers) =>
      getVisibleN400(answers as Parameters<typeof getVisibleN400>[0]),
    answersToPdfFields: (answers) =>
      n400ToPdf(answers as Parameters<typeof n400ToPdf>[0]),
    generateChecklist: (answers) =>
      generateN400Checklist(answers as Parameters<typeof generateN400Checklist>[0]),
  });

  registerFormConfig({
    formId: "ds82",
    pdfFilename: "ds82.pdf",
    downloadFilename: "DS-82-filled.pdf",
    schema: ds82Schema,
    defaultValues: ds82DefaultValues,
    questions: ds82Questions,
    getVisibleQuestions: (answers) =>
      getVisibleDs82Questions(answers as Parameters<typeof getVisibleDs82Questions>[0]),
    answersToPdfFields: (answers) =>
      ds82ToPdf(answers as Parameters<typeof ds82ToPdf>[0]),
    generateChecklist: (answers) =>
      generateDs82Checklist(answers as Parameters<typeof generateDs82Checklist>[0]),
  });

  registerFormConfig({
    formId: "ds11",
    pdfFilename: "ds11.pdf",
    downloadFilename: "DS-11-filled.pdf",
    schema: ds11Schema,
    defaultValues: ds11DefaultValues,
    questions: ds11Questions,
    getVisibleQuestions: (answers) =>
      getVisibleDs11Questions(answers as Parameters<typeof getVisibleDs11Questions>[0]),
    answersToPdfFields: (answers) =>
      ds11ToPdf(answers as Parameters<typeof ds11ToPdf>[0]),
    generateChecklist: (answers) =>
      generateDs11Checklist(answers as Parameters<typeof generateDs11Checklist>[0]),
  });
}

// Auto-init on import in server/client modules
initFormRegistry();
