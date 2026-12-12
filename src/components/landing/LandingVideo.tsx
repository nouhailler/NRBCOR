import React, { useState } from 'react';
import { LandingTranslations } from '../../i18n/landingTranslations';

interface LandingVideoProps {
  t: LandingTranslations;
}

/** Vidéo du tutoriel (YouTube). */
const VIDEO_ID = 'LzjtKd2SN24';
/** Domaine sans cookie de YouTube, seul domaine autorisé par frame-src (public/_headers). */
const EMBED_URL = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`;
const WATCH_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`;

/**
 * Section « Tutoriel » : la vidéo YouTube n'est chargée qu'au clic du visiteur,
 * pour qu'aucune requête vers Google ne parte à l'ouverture de la page.
 */
export const LandingVideo: React.FC<LandingVideoProps> = ({ t }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <section id="tutorial" className="py-20 lg:py-28 bg-white border-b border-[#e2e8f0]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs font-['Space_Grotesk'] font-bold tracking-wider text-[#3f9d73] uppercase mb-2 block">
            {t.video.kicker}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-['Space_Grotesk'] font-bold text-[#001126] tracking-tight mb-4 text-balance">
            {t.video.title}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">{t.video.intro}</p>
        </div>

        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl border border-[#1e3a5f] bg-[#001126]">
          {loaded ? (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={EMBED_URL}
              title={t.video.iframeTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setLoaded(true)}
              aria-label={t.video.play}
              className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-5 bg-gradient-to-br from-[#001126] via-[#0b2447] to-[#05172e] text-white cursor-pointer group"
            >
              <span className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#98f6c5] text-[#001126] flex items-center justify-center shadow-lg group-hover:scale-105 group-hover:bg-[#b2f8d4] transition-all">
                <span className="material-symbols-outlined" style={{ fontSize: '52px' }} aria-hidden="true">
                  play_arrow
                </span>
              </span>
              <span className="text-sm sm:text-base font-['Space_Grotesk'] font-bold tracking-wide">
                {t.video.play}
              </span>
              <span className="max-w-md px-6 text-xs text-[#94a3b8] leading-relaxed">{t.video.consent}</span>
            </button>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-[#64748b]">
          <a
            href={WATCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#001126] hover:underline underline-offset-4"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">open_in_new</span>
            {t.video.openOnYoutube}
          </a>
        </p>
      </div>
    </section>
  );
};
