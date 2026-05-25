export type QuestionType =
  | "text"
  | "date"
  | "select"
  | "radio"
  | "email"
  | "tel";

export interface QuestionOption {
  value: string;
  label: string;
}

export interface Question<T extends string = string> {
  id: T;
  section: string;
  label: string;
  helpText?: string;
  type: QuestionType;
  options?: QuestionOption[];
  placeholder?: string;
  required?: boolean;
  showIf?: (answers: Record<string, unknown>) => boolean;
  pdfField?: string;
}

export function getVisibleQuestions<T extends string>(
  questions: Question<T>[],
  answers: Record<string, unknown>
): Question<T>[] {
  return questions.filter((q) => !q.showIf || q.showIf(answers));
}

export function getSections(questions: Question[]): string[] {
  return [...new Set(questions.map((q) => q.section))];
}
