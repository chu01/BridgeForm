#!/usr/bin/env bash
# Download and prepare official government form PDFs for BridgeForm.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
FORMS="$ROOT/public/forms"

mkdir -p "$FORMS"

echo "→ N-400 (USCIS) — download & decrypt"
curl -fsSL "https://www.uscis.gov/sites/default/files/document/forms/n-400.pdf" \
  -o "$FORMS/n400-source.pdf"
if command -v qpdf >/dev/null 2>&1; then
  qpdf --password='' --decrypt "$FORMS/n400-source.pdf" "$FORMS/n400.pdf"
  echo "  ✓ n400.pdf (decrypted)"
else
  echo "  ⚠ qpdf not found — copy source as-is (may fail if encrypted)"
  cp "$FORMS/n400-source.pdf" "$FORMS/n400.pdf"
fi

echo "→ DS-82 (Passport renewal)"
curl -fsSL "https://eforms.state.gov/Forms/ds82_pdf.pdf" -o "$FORMS/ds82.pdf"
echo "  ✓ ds82.pdf"

echo "→ DS-11 (Passport new / minors)"
curl -fsSL "https://eforms.state.gov/Forms/ds11_pdf.pdf" -o "$FORMS/ds11.pdf"
echo "  ✓ ds11.pdf"

echo ""
echo "All forms ready in public/forms/"
