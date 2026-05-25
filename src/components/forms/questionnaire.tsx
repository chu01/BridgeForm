"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm, type FieldValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ProgressBar } from "./progress-bar";
import { QuestionStep } from "./question-step";
import { Button } from "@/components/ui/button";
import { getFormFlowConfig } from "@/lib/forms/registry";
import "@/lib/forms/init-registry";
import { loadAnswers, saveAnswers } from "@/lib/storage/answers";

interface QuestionnaireProps {
  formId: string;
  reviewPath: string;
}

export function Questionnaire({ formId, reviewPath }: QuestionnaireProps) {
  const config = getFormFlowConfig(formId);
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  const {
    register,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: config
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        zodResolver(config.schema as any)
      : undefined,
    defaultValues: config?.defaultValues ?? {},
    mode: "onChange",
  });

  const answers = watch();

  useEffect(() => {
    if (!config) return;
    const saved = loadAnswers<Record<string, unknown>>(formId);
    if (saved) {
      for (const [key, value] of Object.entries(saved)) {
        setValue(key, value);
      }
    }
    setHydrated(true);
  }, [formId, setValue, config]);

  useEffect(() => {
    if (!hydrated || !config) return;
    saveAnswers(formId, answers);
  }, [answers, formId, hydrated, config]);

  const visibleQuestions = useMemo(
    () => (config ? config.getVisibleQuestions(answers) : []),
    [config, answers]
  );

  const currentQuestion = visibleQuestions[stepIndex];

  const goNext = useCallback(async () => {
    if (!currentQuestion) return;
    const valid = await trigger(currentQuestion.id);
    if (!valid) return;

    if (stepIndex < visibleQuestions.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      router.push(reviewPath);
    }
  }, [currentQuestion, stepIndex, visibleQuestions.length, trigger, router, reviewPath]);

  const goBack = useCallback(() => {
    if (stepIndex > 0) setStepIndex((i) => i - 1);
  }, [stepIndex]);

  if (!config) {
    return <p className="text-[var(--muted)]">Form configuration not found.</p>;
  }

  if (!hydrated) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--accent)]" />
        <p className="text-caption mt-4">Loading your progress…</p>
      </div>
    );
  }

  if (!currentQuestion) return null;

  return (
    <div>
      <ProgressBar
        current={stepIndex + 1}
        total={visibleQuestions.length}
        section={currentQuestion.section}
      />

      <QuestionStep
        question={currentQuestion}
        register={register}
        errors={errors}
      />

      <div className="mt-12 flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8">
        <Button type="button" variant="ghost" onClick={goBack} disabled={stepIndex === 0}>
          ← Back
        </Button>
        <Button type="button" onClick={goNext}>
          {stepIndex < visibleQuestions.length - 1 ? "Continue" : "Review answers"}
        </Button>
      </div>
    </div>
  );
}
