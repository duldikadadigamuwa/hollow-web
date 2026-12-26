# Where to put your `.exe`

## Option 1: Direct in this repo (quickest, best for files under ~50 MB)
1. Copy your installer here as:
   `downloads/Hollow-Setup.exe`
2. Compute its SHA-256 hash in PowerShell:
   ```powershell
   Get-FileHash .\downloads\Hollow-Setup.exe -Algorithm SHA256
   ```
3. Paste that hash into `index.html` inside `<code id="checksum-value">...</code>`.
4. Deploy to Vercel (`npx vercel` or push to GitHub connected to Vercel).

## Option 2: GitHub Releases or Vercel Blob (best for larger `.exe` files)
Vercel static deployments have a total bundle size limit (100 MB on Hobby), and Git repos slow down with large binaries.
For larger `.exe` files:
1. Upload `Hollow-Setup.exe` to **GitHub Releases** (free, fast CDN, no repo bloat) or **Vercel Blob**.
2. Replace `href="/downloads/Hollow-Setup.exe"` in `index.html` with the direct download URL.
