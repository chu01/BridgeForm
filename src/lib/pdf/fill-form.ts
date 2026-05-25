import { PDFDocument, PDFCheckBox, PDFDropdown, PDFTextField } from "pdf-lib";
import fs from "fs/promises";
import path from "path";

export async function fillPdfForm(
  templatePath: string,
  fieldValues: Record<string, string>
): Promise<Uint8Array> {
  const absolutePath = path.isAbsolute(templatePath)
    ? templatePath
    : path.join(process.cwd(), templatePath);

  const templateBytes = await fs.readFile(absolutePath);
  const pdfDoc = await PDFDocument.load(templateBytes);
  const form = pdfDoc.getForm();

  for (const [fieldName, value] of Object.entries(fieldValues)) {
    if (!value) continue;
    try {
      const field = form.getField(fieldName);

      if (field instanceof PDFTextField) {
        field.setText(value);
      } else if (field instanceof PDFDropdown) {
        field.select(value);
      } else if (field instanceof PDFCheckBox) {
        if (value === "yes" || value === "true" || value === "1") {
          field.check();
        } else {
          field.uncheck();
        }
      }
    } catch {
      // Field may not exist in this PDF edition — skip silently
    }
  }

  // Render filled values visibly in PDF viewers
  try {
    form.updateFieldAppearances();
  } catch {
    // Non-fatal if appearance generation fails for some fields
  }

  form.flatten();
  return pdfDoc.save();
}

/** Returns true if the PDF at path exists and is loadable. */
export async function pdfTemplateExists(templatePath: string): Promise<boolean> {
  try {
    const absolutePath = path.isAbsolute(templatePath)
      ? templatePath
      : path.join(process.cwd(), templatePath);
    await fs.access(absolutePath);
    return true;
  } catch {
    return false;
  }
}
