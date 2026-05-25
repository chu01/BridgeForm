#!/usr/bin/env bash
# Downloads the official USCIS N-400 PDF and decrypts it for pdf-lib.
# USCIS ships the form encrypted — pdf-lib cannot fill it until decrypted.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
FORMS_DIR="$ROOT/public/forms"
SOURCE="$FORMS_DIR/n400-source.pdf"
OUTPUT="$FORMS_DIR/n400.pdf"
URL="https://www.uscis.gov/sites/default/files/document/forms/n-400.pdf"

mkdir -p "$FORMS_DIR"

echo "→ Downloading official N-400 from USCIS…"
curl -fsSL "$URL" -o "$SOURCE"

if ! command -v qpdf >/dev/null 2>&1; then
  echo "✗ qpdf is required to decrypt the USCIS PDF."
  echo "  Install: brew install qpdf"
  exit 1
fi

echo "→ Decrypting (USCIS uses empty user password)…"
qpdf --password='' --decrypt "$SOURCE" "$OUTPUT"

echo "✓ Ready: $OUTPUT"
echo "  Run: npx tsx scripts/extract-pdf-fields.ts public/forms/n400.pdf"
