/**
 * Informations et métadonnées de version centralisées de l'application NRBCOR.
 * Récupère dynamiquement la version définie dans vite.config.ts / package.json.
 */

/** Numéro de version seul (ex. « 1.2.3 »), repli utilisé uniquement hors build Vite. */
export const APP_VERSION_NUMBER = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.2.3';
/** Version affichée (ex. « 1.2.3 PWA »). */
export const APP_VERSION = `${APP_VERSION_NUMBER} PWA`;
export const APP_BUILD_DATE = typeof __BUILD_DATE__ !== 'undefined' ? __BUILD_DATE__ : '19 Octobre 2026';
export const APP_NAME = 'NRBCOR Protection Civile';
