# Installation de l'application de bureau NRBCOR sous Windows 10/11.
#
#   irm https://nrbcor.swinux.ch/install.ps1 | iex
#
# Télécharge l'installeur de la dernière release GitHub et l'exécute en mode silencieux,
# pour l'utilisateur courant (aucun droit administrateur requis).
# Variable facultative : $env:NRBCOR_VERSION = '1.2.2' pour une version précise.
# Code source : https://github.com/nouhailler/NRBCOR

& {
  $ErrorActionPreference = 'Stop'
  $ProgressPreference = 'SilentlyContinue'   # accélère fortement Invoke-WebRequest sous PowerShell 5.1
  [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

  $repo = 'nouhailler/NRBCOR'

  if (-not [Environment]::Is64BitOperatingSystem) {
    throw 'NRBCOR pour Windows nécessite un système 64 bits. Utilisez la PWA : https://nrbcor.swinux.ch'
  }

  $version = $env:NRBCOR_VERSION
  if (-not $version) {
    $release = Invoke-RestMethod -UseBasicParsing -Uri "https://api.github.com/repos/$repo/releases/latest" -Headers @{ 'User-Agent' = 'nrbcor-install' }
    $version = $release.tag_name
  }
  $version = $version.TrimStart('v')

  $name = "NRBCOR-$version-windows-setup-x64.exe"
  $url = "https://github.com/$repo/releases/download/v$version/$name"
  $exe = Join-Path $env:TEMP $name

  Write-Host "==> NRBCOR - application de bureau, version $version" -ForegroundColor Green
  Write-Host "==> Téléchargement de $name..." -ForegroundColor Green
  Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile $exe

  Write-Host '==> Installation (utilisateur courant, sans droits administrateur)...' -ForegroundColor Green
  $proc = Start-Process -FilePath $exe -ArgumentList '/S' -Wait -PassThru
  Remove-Item $exe -ErrorAction SilentlyContinue
  if ($proc.ExitCode -ne 0) { throw "L'installeur a échoué (code $($proc.ExitCode))." }

  Write-Host "==> NRBCOR $version est installée : cherchez « NRBCOR » dans le menu Démarrer." -ForegroundColor Green
}
