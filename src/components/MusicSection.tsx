import { siteConfig } from "@/constants/siteConfig";
import { FaExternalLinkAlt } from "react-icons/fa";

export const MusicSection = () => {
  const label = siteConfig.seaAudioWorks;

  return (
    <section
      id="music"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#0a1f3c] via-[#0d2b52] to-[#123a6b] px-6 py-16 text-white md:px-12 lg:px-20"
    >
      <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-sky-400/20 opacity-60 mix-blend-screen blur-3xl" />
      <div className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-amber-300/10 opacity-60 mix-blend-screen blur-3xl" />

      <div className="container relative mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-2 md:mb-12">
          <span className="text-xs font-bold tracking-widest text-amber-300">MUSIC</span>
          <h2
            className="text-2xl font-bold md:text-3xl"
            style={{ fontFamily: "var(--font-zen-maru-gothic)" }}
          >
            音楽レーベル
          </h2>
        </div>

        <div className="max-w-3xl space-y-6">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-amber-200">
              {label.category}
            </span>
          </div>

          <h3
            className="text-3xl font-bold leading-tight md:text-4xl"
            style={{ fontFamily: "var(--font-zen-maru-gothic)" }}
          >
            {label.name}
          </h3>

          <p className="text-base font-medium text-amber-200 md:text-lg">{label.catchphrase}</p>

          <p className="text-sm leading-loose text-slate-200 md:text-base">{label.description}</p>

          <p className="text-sm font-bold text-amber-200 md:text-base">{label.notice}</p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={label.listenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-bold text-[#0a1f3c] shadow-lg transition-colors hover:bg-amber-300"
            >
              全9曲を試聴する <FaExternalLinkAlt className="text-xs" />
            </a>
            <a
              href={label.boothUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-bold text-white transition-colors hover:bg-white/10"
            >
              BOOTHショップ <FaExternalLinkAlt className="text-xs" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
