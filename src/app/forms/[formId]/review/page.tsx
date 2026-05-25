import { Suspense } from "react";
import FormReviewContent from "./review-content";

interface ReviewPageProps {
  params: Promise<{ formId: string }>;
}

export default async function FormReviewPage({ params }: ReviewPageProps) {
  const { formId } = await params;

  return (
    <Suspense fallback={<p className="p-10 text-center text-zinc-500">Loading…</p>}>
      <FormReviewContent formId={formId} />
    </Suspense>
  );
}
