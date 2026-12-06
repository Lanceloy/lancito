# Lancito One-Click Vendor Localization Script (Windows PowerShell)
# Run from the root of your local `lancito` repository:
#   powershell -ExecutionPolicy Bypass -File scripts/download-vendor.ps1

$ErrorActionPreference = "Stop"
$vendorDir = Join-Path (Get-Location) "vendor"
if (!(Test-Path $vendorDir)) {
  New-Item -ItemType Directory -Path $vendorDir | Out-Null
}

$files = @(
  @{ Name = "topojson-client.min.js"; Url = "https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js" },
  @{ Name = "globe.gl.min.js";        Url = "https://cdn.jsdelivr.net/npm/globe.gl@2.32.1/dist/globe.gl.min.js" },
  @{ Name = "marked.min.js";          Url = "https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js" },
  @{ Name = "exifr.lite.umd.js";      Url = "https://cdn.jsdelivr.net/npm/exifr@7.1.3/dist/lite.umd.js" },
  @{ Name = "countries-110m.json";    Url = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json" }
)

foreach ($f in $files) {
  $dest = Join-Path $vendorDir $f.Name
  Write-Host "Downloading $($f.Name) ..."
  Invoke-WebRequest -Uri $f.Url -OutFile $dest -UseBasicParsing
}

Write-Host ""
Write-Host "Done! All 5 vendor assets saved to ./vendor/." -ForegroundColor Green
Write-Host "You can now commit and push via GitHub Desktop for 100% static self-hosted assets."
