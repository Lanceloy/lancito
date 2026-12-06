#!/usr/bin/env bash
# Lancito One-Click Vendor Localization Script (macOS / Linux)
# Run from the root of your local `lancito` repository:
#   bash scripts/download-vendor.sh

set -euo pipefail
mkdir -p vendor

curl -fsSL "https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js" -o "vendor/topojson-client.min.js"
curl -fsSL "https://cdn.jsdelivr.net/npm/globe.gl@2.32.1/dist/globe.gl.min.js" -o "vendor/globe.gl.min.js"
curl -fsSL "https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js" -o "vendor/marked.min.js"
curl -fsSL "https://cdn.jsdelivr.net/npm/exifr@7.1.3/dist/lite.umd.js" -o "vendor/exifr.lite.umd.js"
curl -fsSL "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json" -o "vendor/countries-110m.json"

echo "Done! All 5 vendor assets saved to ./vendor/."
