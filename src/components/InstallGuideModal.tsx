import React from 'react';
import { useTranslation } from '../i18n/I18nContext';

interface InstallGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNativeInstall?: () => void;
  canNativeInstall?: boolean;
}

export const InstallGuideModal: React.FC<InstallGuideModalProps> = ({
  isOpen,
  onClose,
  onNativeInstall,
  canNativeInstall = false,
}) => {
  const { t, language } = useTranslation();
  const isEn = language === 'en';

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/80 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="bg-card max-w-md w-full rounded-2xl shadow-2xl border border-line-strong flex flex-col overflow-hidden animate-in zoom-in-95 duration-150 text-ink">
        {/* En-tête modal */}
        <div className="bg-navy text-white p-5 flex items-center justify-between border-b border-ink">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-ok-soft flex items-center justify-center text-ok-ink">
              <span className="material-symbols-outlined text-[22px]">install_mobile</span>
            </div>
            <div className="flex flex-col">
              <h2 id="install-title" className="font-label text-[16px] font-bold tracking-tight">
                {isEn ? 'Install NRBCOR Application' : "Installer l'application NRBCOR"}
              </h2>
              <span className="text-[11px] text-ok-bright font-label uppercase font-semibold">
                {isEn ? 'Direct 100% Offline Access' : 'Accès direct 100% hors-ligne'}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label={t('common.close')}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Corps des instructions pas-à-pas pour utilisateurs novices */}
        <div className="p-5 flex flex-col gap-4 overflow-y-auto max-h-[70vh] text-[13px]">
          <p className="text-ink-muted leading-relaxed">
            {isEn
              ? 'Installing the application adds it to your home screen or desktop as a native app, always accessible even during full cellular network failures or power outages.'
              : "L'installation de l'application permet de l'ajouter sur votre écran d'accueil comme une application native, consultable même en cas de panne de réseau Internet ou de coupure électrique."}
          </p>

          {/* Si installation native en 1-clic possible */}
          {canNativeInstall && onNativeInstall && (
            <button
              onClick={() => {
                onNativeInstall();
                onClose();
              }}
              type="button"
              className="w-full min-h-[48px] bg-navy hover:bg-navy-2 text-white rounded-xl font-label text-[13px] uppercase font-bold tracking-wider flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">download</span>
              <span>{isEn ? 'Install directly in 1 click' : 'Installer directement en 1 clic'}</span>
            </button>
          )}

          {/* Guide spécifique iPhone / iPad (Safari) */}
          <div className="p-3.5 bg-canvas rounded-xl border border-line flex flex-col gap-2">
            <div className="flex items-center gap-2 text-ink font-bold">
              <span className="material-symbols-outlined text-brand-ink text-[20px]">phone_iphone</span>
              <span>{isEn ? 'On iPhone or iPad (Safari):' : 'Sur iPhone ou iPad (Safari) :'}</span>
            </div>
            <ol className="list-decimal list-inside space-y-1.5 text-[12px] text-ink-muted leading-snug pl-1">
              <li>
                {isEn ? (
                  <>Tap the <strong>Share</strong> button at the bottom of Safari (<span className="text-brand-ink font-bold">rectangle icon with upward arrow ⎋</span>).</>
                ) : (
                  <>Appuyez sur le bouton <strong>Partager</strong> en bas de Safari (<span className="text-brand-ink font-bold">icône rectangle avec flèche vers le haut ⎋</span>).</>
                )}
              </li>
              <li>
                {isEn ? (
                  <>Scroll down and tap <strong>"Add to Home Screen"</strong> (<span className="font-bold">⊕ icon</span>).</>
                ) : (
                  <>Faites défiler vers le bas et touchez <strong>« Sur l'écran d'accueil »</strong> (<span className="font-bold">icône ⊕</span>).</>
                )}
              </li>
              <li>
                {isEn ? (
                  <>Tap <strong>"Add"</strong> in the top right. The NRBCOR icon will appear on your device!</>
                ) : (
                  <>Touchez <strong>« Ajouter »</strong> en haut à droite. L'icône NRBCOR apparaît sur votre écran !</>
                )}
              </li>
            </ol>
          </div>

          {/* Guide spécifique Android (Chrome / Firefox / Samsung Internet) */}
          <div className="p-3.5 bg-canvas rounded-xl border border-line flex flex-col gap-2">
            <div className="flex items-center gap-2 text-ink font-bold">
              <span className="material-symbols-outlined text-ok-ink text-[20px]">phone_android</span>
              <span>{isEn ? 'On Android Mobile:' : 'Sur Mobile Android :'}</span>
            </div>
            <ol className="list-decimal list-inside space-y-1.5 text-[12px] text-ink-muted leading-snug pl-1">
              <li>
                {isEn ? (
                  <>Tap the browser menu (<strong className="font-bold">the 3 vertical dots ⋮</strong> in the top right corner).</>
                ) : (
                  <>Appuyez sur le menu du navigateur (<strong className="font-bold">les 3 petits points ⋮</strong> en haut à droite).</>
                )}
              </li>
              <li>
                {isEn ? (
                  <>Select <strong>"Install application"</strong> or <strong>"Add to Home screen"</strong>.</>
                ) : (
                  <>Sélectionnez <strong>« Installer l'application »</strong> ou <strong>« Ajouter à l'écran d'accueil »</strong>.</>
                )}
              </li>
              <li>
                {isEn ? (
                  <>Confirm installation. The app installs seamlessly as a native application.</>
                ) : (
                  <>Confirmez l'installation. L'application s'installe comme une appli native.</>
                )}
              </li>
            </ol>
          </div>

          {/* Guide Ordinateur Desktop (Chrome, Edge, Brave) */}
          <div className="p-3.5 bg-canvas rounded-xl border border-line flex flex-col gap-2">
            <div className="flex items-center gap-2 text-ink font-bold">
              <span className="material-symbols-outlined text-ink text-[20px]">laptop</span>
              <span>{isEn ? 'On Desktop Computer:' : 'Sur Ordinateur (Desktop) :'}</span>
            </div>
            <p className="text-[12px] text-ink-muted leading-snug">
              {isEn ? (
                <>Click the install icon on the far right of your browser's address bar (<span className="font-semibold">computer screen icon with down arrow ⭳ or Install button</span>).</>
              ) : (
                <>Cliquez sur l'icône d'installation située tout à droite dans la barre d'adresse de votre navigateur (<span className="font-semibold">icône écran avec flèche ⭳ ou bouton Installer</span>).</>
              )}
            </p>
          </div>

          {/* Application de bureau (Electron) : solution de secours sans navigateur ni téléphone */}
          <div className="p-3.5 bg-canvas rounded-xl border border-line flex flex-col gap-2">
            <div className="flex items-center gap-2 text-ink font-bold">
              <span className="material-symbols-outlined text-ink text-[20px]">terminal</span>
              <span>{isEn ? 'Desktop app (backup without a phone):' : 'Application de bureau (secours sans téléphone) :'}</span>
            </div>
            <p className="text-[12px] text-ink-muted leading-snug">
              {isEn
                ? 'Installs NRBCOR as a standalone program, 100% offline. Linux and macOS, in a terminal:'
                : 'Installe NRBCOR comme un logiciel à part entière, 100 % hors-ligne. Linux et macOS, dans un terminal :'}
            </p>
            <code className="block px-3 py-2 rounded-lg bg-navy text-ok-bright font-mono text-[11px] break-all select-all">
              curl -fsSL https://nrbcor.swinux.ch/install.sh | sh
            </code>
            <p className="text-[12px] text-ink-muted leading-snug">
              {isEn ? 'Windows 10/11, in PowerShell:' : 'Windows 10/11, dans PowerShell :'}
            </p>
            <code className="block px-3 py-2 rounded-lg bg-navy text-ok-bright font-mono text-[11px] break-all select-all">
              irm https://nrbcor.swinux.ch/install.ps1 | iex
            </code>
            <p className="text-[12px] text-ink-muted leading-snug">
              {isEn ? 'Or download the installer from ' : "Ou téléchargez l'installeur sur "}
              <a
                href="https://github.com/nouhailler/NRBCOR/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-ink font-semibold underline underline-offset-2"
              >
                {isEn ? 'the latest GitHub release' : 'la dernière release GitHub'}
              </a>
              {isEn
                ? '. Data is not synchronised with your phone: use the JSON export/import.'
                : ". Les données ne sont pas synchronisées avec le téléphone : utilisez l'export/import JSON."}
            </p>
          </div>
        </div>

        {/* Footer modal */}
        <div className="p-4 bg-canvas border-t border-line-strong flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-5 rounded-xl bg-navy hover:bg-navy-2 text-white font-label text-[12px] font-bold uppercase transition-colors cursor-pointer"
          >
            {isEn ? 'Close Guide' : 'Fermer le guide'}
          </button>
        </div>
      </div>
    </div>
  );
};
