import type { z } from "zod";
import type { Question } from "./types";

export interface ChecklistItem {
  id: string;
  label: string;
  description?: string;
  required: boolean;
  category: "identity" | "passport" | "supporting" | "fees" | "immigration";
}

export interface FormFlowConfig {
  formId: string;
  pdfFilename: string;
  downloadFilename: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  schema: z.ZodType<any>;
  defaultValues: Record<string, unknown>;
  questions: Question[];
  getVisibleQuestions: (answers: Record<string, unknown>) => Question[];
  answersToPdfFields: (answers: Record<string, unknown>) => Record<string, string>;
  generateChecklist: (answers: Record<string, unknown>) => ChecklistItem[];
}

const configs = new Map<string, FormFlowConfig>();

export function registerFormConfig(config: FormFlowConfig): void {
  configs.set(config.formId, config);
}

export function getFormFlowConfig(formId: string): FormFlowConfig | undefined {
  return configs.get(formId);
}

export function getRegisteredFormIds(): string[] {
  return [...configs.keys()];
}
