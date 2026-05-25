/**
 * Utility script to extract AcroForm field names from a government PDF.
 *
 * Usage:
 *   npx tsx scripts/extract-pdf-fields.ts public/forms/n400.pdf
 */
import { PDFDocument } from "pdf-lib";
import fs from "fs/promises";

async function main() {
  const pdfPath = process.argv[2];
  if (!pdfPath) {
    console.error("Usage: npx tsx scripts/extract-pdf-fields.ts <path-to-pdf>");
    process.exit(1);
  }

  const bytes = await fs.readFile(pdfPath);
  let doc;
  try {
    doc = await PDFDocument.load(bytes);
  } catch {
    console.error(
      "Could not load PDF. If this is an encrypted USCIS form, run:\n  npm run prepare:n400"
    );
    process.exit(1);
  }

  const form = doc.getForm();
  const fields = form.getFields();

  console.log(`Found ${fields.length} fields:\n`);
  for (const field of fields) {
    console.log(`  ${field.getName()} (${field.constructor.name})`);
  }
}

main().catch(console.error);
