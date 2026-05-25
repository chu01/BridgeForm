"use client";

import type { Question } from "@/lib/forms/types";
import type { FieldErrors, UseFormRegister, FieldValues } from "react-hook-form";
import { cn } from "@/lib/cn";

interface QuestionStepProps {
  question: Question;
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
}

export function QuestionStep({ question, register, errors }: QuestionStepProps) {
  const error = errors[question.id];

  return (
    <div className="animate-fade-in">
      <label
        htmlFor={question.id}
        className="block text-subheading text-[var(--foreground)]"
      >
        {question.label}
        {question.required && (
          <span className="ml-1 text-[var(--accent)]" aria-label="required">
            *
          </span>
        )}
      </label>

      {question.helpText && (
        <p className="text-caption mt-2">{question.helpText}</p>
      )}

      {question.type === "radio" && question.options && (
        <div className="mt-5 space-y-2.5">
          {question.options.map((opt) => (
            <label
              key={opt.value}
              className={cn(
                "flex cursor-pointer items-center gap-3.5 rounded-[var(--radius-md)] border border-[var(--border)]",
                "bg-[var(--surface)] px-4 py-3.5 transition-all duration-[var(--transition)]",
                "hover:border-[var(--accent)]/30 hover:bg-[var(--accent-soft)]/50",
                "has-[:checked]:border-[var(--accent)] has-[:checked]:bg-[var(--accent-soft)] has-[:checked]:shadow-[var(--shadow-xs)]"
              )}
            >
              <input
                type="radio"
                value={opt.value}
                {...register(question.id, { required: question.required })}
                className="h-4 w-4 shrink-0 accent-[var(--accent)]"
              />
              <span className="text-[0.9375rem] text-[var(--foreground)]">{opt.label}</span>
            </label>
          ))}
        </div>
      )}

      {question.type === "select" && question.options && (
        <select
          id={question.id}
          {...register(question.id, { required: question.required })}
          className="input-base mt-4"
        >
          <option value="">Select an option…</option>
          {question.options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      )}

      {(question.type === "text" ||
        question.type === "email" ||
        question.type === "tel" ||
        question.type === "date") && (
        <input
          id={question.id}
          type={question.type}
          placeholder={question.placeholder}
          {...register(question.id, { required: question.required })}
          className="input-base mt-4"
        />
      )}

      {error && (
        <p className="mt-2.5 text-sm text-[var(--danger)]" role="alert">
          {error.message as string}
        </p>
      )}
    </div>
  );
}
