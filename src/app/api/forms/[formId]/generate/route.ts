import { NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
import { fillPdfForm } from "@/lib/pdf/fill-form";
import { getFormFlowConfig } from "@/lib/forms/registry";
import "@/lib/forms/init-registry";

interface RouteParams {
  params: Promise<{ formId: string }>;
}

export async function POST(request: Request, { params }: RouteParams) {
  const { formId } = await params;
  const config = getFormFlowConfig(formId);

  if (!config) {
    return NextResponse.json({ error: "Form not found" }, { status: 404 });
  }

  try {
    const answers = await request.json();
    const templatePath = path.join("public", "forms", config.pdfFilename);

    try {
      await fs.access(path.join(process.cwd(), templatePath));
    } catch {
      return NextResponse.json(
        {
          error: "PDF template not ready",
          message: `The official ${formId.toUpperCase()} PDF is not set up. Run: npm run prepare:forms`,
        },
        { status: 503 }
      );
    }

    const fieldValues = config.answersToPdfFields(answers);
    const pdfBytes = await fillPdfForm(templatePath, fieldValues);

    return new NextResponse(Buffer.from(pdfBytes), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${config.downloadFilename}"`,
      },
    });
  } catch (err) {
    console.error(`PDF generation failed (${formId}):`, err);
    const message =
      err instanceof Error && err.message.includes("encrypted")
        ? "The form PDF needs to be prepared. Run: npm run prepare:forms"
        : "Failed to generate PDF. Please try again.";
    return NextResponse.json({ error: "Failed to generate PDF", message }, { status: 500 });
  }
}
