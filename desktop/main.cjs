// NRBCOR Desktop — enveloppe Electron de la PWA (solution de secours hors-ligne).
//
// La PWA compilée (dist/) est embarquée dans l'application et servie par un schéma
// privilégié `app://nrbcor/`, qui se comporte comme une origine HTTPS : chemins absolus
// (/version.json, /sw.js…), Service Worker, IndexedDB et caméra fonctionnent comme dans
// le navigateur, sans réseau ni serveur local.
'use strict';

const { app, BrowserWindow, Menu, net, protocol, session, shell } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const SCHEME = 'app';
const HOST = 'nrbcor';
const ORIGIN = `${SCHEME}://${HOST}`;

// En production, dist/ est copié dans resources/web (extraResources) ; en dev, on lit ../dist.
const WEB_ROOT = app.isPackaged
  ? path.join(process.resourcesPath, 'web')
  : path.resolve(__dirname, '..', 'dist');

protocol.registerSchemesAsPrivileged([
  {
    scheme: SCHEME,
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      allowServiceWorkers: true,
      corsEnabled: true,
      stream: true,
    },
  },
]);

// Une seule instance : relancer l'app ramène la fenêtre existante au premier plan.
if (!app.requestSingleInstanceLock()) {
  app.exit(0);
}

/** Reprend la CSP de public/_headers (Cloudflare) pour garder la même politique. */
function readCsp() {
  try {
    const headers = fs.readFileSync(path.join(WEB_ROOT, '_headers'), 'utf8');
    const line = headers.split('\n').find((l) => l.trim().startsWith('Content-Security-Policy:'));
    return line ? line.split(':').slice(1).join(':').trim() : null;
  } catch {
    return null;
  }
}

/**
 * Après une mise à jour de l'application, vide le cache du Service Worker
 * (cache-first) pour ne pas servir l'ancien index.html avec des assets disparus.
 */
async function resetCachesOnUpgrade() {
  const marker = path.join(app.getPath('userData'), 'installed-version');
  let previous = null;
  try {
    previous = fs.readFileSync(marker, 'utf8').trim();
  } catch {
    /* premier lancement */
  }
  if (previous !== app.getVersion()) {
    await session.defaultSession.clearStorageData({
      origin: ORIGIN,
      storages: ['serviceworkers', 'cachestorage'],
    });
    fs.mkdirSync(path.dirname(marker), { recursive: true });
    fs.writeFileSync(marker, app.getVersion());
  }
}

function registerProtocol(csp) {
  protocol.handle(SCHEME, async (request) => {
    const url = new URL(request.url);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === '/' || pathname === '') pathname = '/index.html';

    const filePath = path.normalize(path.join(WEB_ROOT, pathname));
    if (!filePath.startsWith(WEB_ROOT + path.sep)) {
      return new Response('Interdit', { status: 403 });
    }
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      return new Response('Introuvable', { status: 404 });
    }

    const response = await net.fetch(pathToFileURL(filePath).toString());
    const headers = new Headers(response.headers);
    headers.set('X-Content-Type-Options', 'nosniff');
    if (pathname.endsWith('.webmanifest')) headers.set('Content-Type', 'application/manifest+json');
    if (csp && pathname.endsWith('.html')) headers.set('Content-Security-Policy', csp);
    return new Response(response.body, { status: response.status, headers });
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 380,
    minHeight: 600,
    backgroundColor: '#001126',
    title: 'NRBCOR',
    icon: path.join(__dirname, 'resources', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
    },
  });

  // Liens externes (sources officielles, cartes…) : navigateur du système.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith(ORIGIN)) return { action: 'allow' };
    if (/^(https?|mailto|tel):/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith(ORIGIN)) {
      event.preventDefault();
      if (/^(https?|mailto|tel):/.test(url)) shell.openExternal(url);
    }
  });

  win.loadURL(`${ORIGIN}/`);
  return win;
}

app.on('second-instance', () => {
  const [win] = BrowserWindow.getAllWindows();
  if (win) {
    if (win.isMinimized()) win.restore();
    win.focus();
  }
});

app.whenReady().then(async () => {
  if (process.platform !== 'darwin') Menu.setApplicationMenu(null);

  // Permissions alignées sur la Permissions-Policy du site : caméra (QR code du plan
  // familial), géolocalisation et notifications uniquement, pour l'app elle-même.
  const allowed = new Set(['media', 'geolocation', 'notifications', 'clipboard-sanitized-write', 'fullscreen']);
  session.defaultSession.setPermissionRequestHandler((wc, permission, callback, details) => {
    const fromApp = (details.requestingUrl || wc.getURL()).startsWith(ORIGIN);
    const audioOnly = permission === 'media' && details.mediaTypes && !details.mediaTypes.includes('video');
    callback(fromApp && allowed.has(permission) && !audioOnly);
  });

  await resetCachesOnUpgrade();
  registerProtocol(readCsp());
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
