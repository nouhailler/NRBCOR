// Empaquetage desktop de NRBCOR avec electron-builder.
// Prérequis : `npm run build` à la racine (dist/ à jour).
// Usage : node build.mjs            → cibles de la plateforme courante
// La version vient du package.json racine (source unique de vérité).
import { Arch, build, Platform } from 'electron-builder';
import { existsSync, readFileSync } from 'node:fs';

const root = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

if (!existsSync(new URL('../dist/index.html', import.meta.url))) {
  console.error('❌ dist/index.html absent : lancez `npm run build` à la racine du projet.');
  process.exit(1);
}

const targets = {
  linux: Platform.LINUX.createTarget(['deb', 'AppImage']),
  win32: Platform.WINDOWS.createTarget(['nsis']),
  // .dmg universel (Intel + Apple Silicon) : sans arch explicite, seule l'arch de l'hôte serait construite.
  darwin: Platform.MAC.createTarget(['dmg'], Arch.universal),
}[process.platform];

await build({
  targets,
  publish: 'never',
  config: {
    appId: 'fr.nrbcor.desktop',
    productName: 'NRBCOR',
    copyright: 'NRBCOR — Protection civile',
    extraMetadata: { version: root.version, desktopName: 'nrbcor.desktop' },
    artifactName: 'NRBCOR-${version}-${os}-${arch}.${ext}',
    directories: { output: 'release', buildResources: 'resources' },
    files: ['main.cjs', 'resources/icon.png', 'package.json'],
    extraResources: [
      // dist/ entier sauf les fichiers propres à Cloudflare Pages et les scripts d'installation
      { from: '../dist', to: 'web', filter: ['**/*', '!_redirects', '!404.html', '!install.sh', '!install.ps1'] },
    ],
    asar: true,
    linux: {
      category: 'Education',
      synopsis: 'Préparation citoyenne aux risques NRBC, 100 % hors-ligne',
      maintainer: 'nouhailler <nouhailler@users.noreply.github.com>',
      icon: 'resources/icon.png',
      syncDesktopName: true,
    },
    win: { icon: 'resources/icon.png' },
    nsis: { oneClick: false, perMachine: false, allowToChangeInstallationDirectory: true, artifactName: 'NRBCOR-${version}-windows-setup-${arch}.${ext}' },
    mac: {
      icon: 'resources/icon.png',
      category: 'public.app-category.education',
      // Pas de certificat Apple : signature ad hoc (indispensable sur Apple Silicon).
      identity: '-',
      hardenedRuntime: false,
      extendInfo: {
        NSCameraUsageDescription: 'La caméra sert à scanner le QR code du plan familial.',
        NSLocationWhenInUseUsageDescription: 'La position sert à identifier les risques de votre commune.',
      },
    },
    dmg: { artifactName: 'NRBCOR-${version}-macos-${arch}.${ext}' },
  },
});
