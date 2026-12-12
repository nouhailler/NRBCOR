import React, { useState } from 'react';
import { LandingTranslations } from '../../i18n/landingTranslations';
import { LANDING_CONFIG } from '../../config/landingConfig';

interface LandingDesktopProps {
  t: LandingTranslations;
}

/** Commandes d'installation de l'application de bureau (scripts servis depuis public/). */
const UNIX_COMMAND = 'curl -fsSL https://nrbcor.swinux.ch/install.sh | sh';
const WINDOWS_COMMAND = 'irm https://nrbcor.swinux.ch/install.ps1 | iex';

const CommandBlock: React.FC<{
  label: string;
  hint: string;
  command: string;
  icon: string;
  t: LandingTranslations;
}> = ({ label, hint, command, icon, t }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Presse-papiers indisponible (contexte non sécurisé) : la commande reste sélectionnable.
    }
  };

  return (
    <div className="p-6 rounded-2xl bg-[#05172e] border border-[#1e3a5f] flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#3f9d73]/20 text-[#98f6c5] flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">{icon}</span>
        </div>
        <h3 className="text-base font-bold font-['Space_Grotesk'] text-white">{label}</h3>
      </div>

      <div className="flex items-stretch rounded-xl bg-[#000a17] border border-[#1e3a5f] overflow-hidden">
        <code className="flex-1 min-w-0 px-4 py-3 font-mono text-[13px] text-[#98f6c5] break-all select-all">
          {command}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`${t.desktop.copy} : ${command}`}
          className="px-4 shrink-0 border-l border-[#1e3a5f] text-[#c4c6ce] hover:text-white hover:bg-[#0b2447] transition-colors flex items-center gap-1.5 text-xs font-['Space_Grotesk'] font-semibold cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            {copied ? 'check' : 'content_copy'}
          </span>
          <span aria-live="polite">{copied ? t.desktop.copied : t.desktop.copy}</span>
        </button>
      </div>

      <p className="text-xs text-[#94a3b8] leading-relaxed">{hint}</p>
    </div>
  );
};

export const LandingDesktop: React.FC<LandingDesktopProps> = ({ t }) => {
  const latestReleaseUrl = `${LANDING_CONFIG.releasesUrl}/latest`;

  return (
    <section id="desktop" className="py-20 lg:py-28 bg-[#001126] text-white border-b border-[#12263f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-xs font-['Space_Grotesk'] font-bold tracking-wider text-[#98f6c5] uppercase mb-2 block">
            {t.desktop.kicker}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-['Space_Grotesk'] font-bold text-white tracking-tight mb-4 text-balance">
            {t.desktop.title}
          </h2>
          <p className="text-base text-[#c4c6ce] leading-relaxed">{t.desktop.intro}</p>
        </div>

        {/* Installation en une commande */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <CommandBlock
            t={t}
            icon="terminal"
            label={t.desktop.unixLabel}
            hint={t.desktop.unixHint}
            command={UNIX_COMMAND}
          />
          <CommandBlock
            t={t}
            icon="desktop_windows"
            label={t.desktop.windowsLabel}
            hint={t.desktop.windowsHint}
            command={WINDOWS_COMMAND}
          />
        </div>

        {/* Téléchargement manuel */}
        <h3 className="text-center text-sm font-['Space_Grotesk'] font-bold tracking-wider uppercase text-[#c4c6ce] mb-6">
          {t.desktop.manualTitle}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {t.desktop.downloads.map((item) => (
            <a
              key={item.os}
              href={latestReleaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[#05172e] border border-[#1e3a5f] hover:border-[#3f9d73] transition-all flex items-start gap-3 group"
            >
              <span className="material-symbols-outlined text-[24px] text-[#98f6c5] shrink-0" aria-hidden="true">
                {item.icon}
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-bold font-['Space_Grotesk'] text-white group-hover:underline underline-offset-4">
                  {item.os}
                </span>
                <span className="text-xs text-[#94a3b8] leading-relaxed mt-1">{item.file}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="flex justify-center mb-12">
          <a
            href={latestReleaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-[#98f6c5] hover:bg-[#b2f8d4] text-[#001126] font-['Space_Grotesk'] font-bold text-xs tracking-wider uppercase transition-all shadow-md flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">download</span>
            <span>{t.desktop.downloadBtn}</span>
          </a>
        </div>

        {/* Avertissements */}
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          <div className="p-6 rounded-2xl bg-[#0b2447]/60 border border-[#1e3a5f] flex items-start gap-4 text-xs text-[#c4c6ce] leading-relaxed">
            <span className="material-symbols-outlined text-[24px] text-[#3f9d73] shrink-0 mt-0.5" aria-hidden="true">
              verified_user
            </span>
            <p>{t.desktop.unsignedNote}</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#0b2447]/60 border border-[#1e3a5f] flex items-start gap-4 text-xs text-[#c4c6ce] leading-relaxed">
            <span className="material-symbols-outlined text-[24px] text-[#3f9d73] shrink-0 mt-0.5" aria-hidden="true">
              sync_disabled
            </span>
            <p>{t.desktop.dataNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
