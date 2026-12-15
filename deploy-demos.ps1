# Deploy each demo folder as its own Vercel project (project name = folder name).
# demos/ is one git repo: link each folder by name, deploy from the CLI, then disconnect Git
# so a push to uzismas-demos never auto-deploys the repo root over a site.
param([string[]]$Sites = @('kbrow-demo','artehouse-clinic-demo','flex-your-abilities-demo','pk-dance-studio-demo','jact-institute-demo'))
foreach ($s in $Sites) {
  Write-Host "=== $s"
  Push-Location (Join-Path $PSScriptRoot $s)
  vercel link --yes --project $s
  vercel --prod --yes
  vercel git disconnect --confirm-name $s
  Pop-Location
}
Write-Host "=== ALL DONE"
