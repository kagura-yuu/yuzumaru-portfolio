import { siteConfig } from "@/constants/siteConfig";
import { FaExternalLinkAlt } from "react-icons/fa";

// パネルの中だけレーベルサイト（music.yuzumaru-works.com）の実色にする。
// 紺 #0a1128 → #0d1b3e、金 #c9a227 / #e9cf7a、罫 rgba(201,162,39,.35)、
// 文字 #eef1f8。節の背景と見出しは他節と同じで、季節の色に追随する。
const stars = [
  { left: "4%", top: "12%", size: 2, opacity: 0.7 },
  { left: "9%", top: "68%", size: 1.5, opacity: 0.45 },
  { left: "14%", top: "30%", size: 1.5, opacity: 0.5 },
  { left: "21%", top: "8%", size: 1.5, opacity: 0.4 },
  { left: "26%", top: "86%", size: 2, opacity: 0.55 },
  { left: "33%", top: "18%", size: 1.5, opacity: 0.35 },
  { left: "39%", top: "74%", size: 1.5, opacity: 0.4 },
  { left: "46%", top: "10%", size: 2, opacity: 0.6 },
  { left: "52%", top: "90%", size: 1.5, opacity: 0.45 },
  { left: "58%", top: "24%", size: 1.5, opacity: 0.35 },
  { left: "63%", top: "6%", size: 1.5, opacity: 0.5 },
  { left: "68%", top: "94%", size: 2, opacity: 0.5 },
  { left: "74%", top: "14%", size: 1.5, opacity: 0.4 },
  { left: "81%", top: "88%", size: 1.5, opacity: 0.4 },
  { left: "87%", top: "8%", size: 2, opacity: 0.65 },
  { left: "93%", top: "38%", size: 1.5, opacity: 0.45 },
  { left: "96%", top: "78%", size: 1.5, opacity: 0.5 },
  { left: "6%", top: "92%", size: 1.5, opacity: 0.4 },
];

export const MusicSection = () => {
  const label = siteConfig.seaAudioWorks;

  return (
    <section
      id="music"
      className="scroll-mt-24 bg-background px-6 py-16 md:px-12 lg:px-20"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-2 md:mb-12">
          <span className="text-xs font-bold tracking-widest text-orange-500">MUSIC</span>
          <h2
            className="text-2xl font-bold text-gray-800 md:text-3xl"
            style={{ fontFamily: "var(--font-zen-maru-gothic)" }}
          >
            音楽レーベル
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-[rgba(201,162,39,0.35)] bg-gradient-to-br from-[#0a1128] to-[#0d1b3e] px-6 py-10 text-[#eef1f8] shadow-xl md:px-10 md:py-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {stars.map((star) => (
              <span
                key={`${star.left}-${star.top}`}
                className="absolute rounded-full bg-[#e9cf7a]"
                style={{
                  left: star.left,
                  top: star.top,
                  width: star.size,
                  height: star.size,
                  opacity: star.opacity,
                }}
              />
            ))}
          </div>

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-10">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-[rgba(201,162,39,0.35)] bg-white/5 px-3 py-1 text-xs font-bold text-[#e9cf7a]">
                  {label.category}
                </span>
              </div>

              <h3
                className="text-3xl font-bold leading-tight md:text-4xl"
                style={{ fontFamily: "var(--font-zen-maru-gothic)" }}
              >
                {label.name}
              </h3>

              <p className="text-base font-medium text-[#e9cf7a] md:text-lg">
                {label.catchphrase}
              </p>

              <p className="text-sm leading-loose text-[#eef1f8]/85 md:text-base">
                {label.description}
              </p>

              <p className="text-sm font-bold text-[#e9cf7a] md:text-base">{label.notice}</p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={label.listenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c9a227] px-6 py-3 font-bold text-[#0a1128] shadow-lg transition-colors hover:bg-[#e9cf7a]"
                >
                  全9曲を試聴する <FaExternalLinkAlt className="text-xs" />
                </a>
                <a
                  href={label.boothUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(201,162,39,0.55)] px-6 py-3 font-bold text-[#e9cf7a] transition-colors hover:bg-white/5"
                >
                  BOOTHショップ <FaExternalLinkAlt className="text-xs" />
                </a>
              </div>
            </div>

            <div className="mx-auto grid w-full max-w-lg grid-cols-2 gap-4 md:gap-5 lg:max-w-none">
              {label.jackets.map((jacket) => (
                <figure key={jacket.title} className="min-w-0">
                  {/* レーベルサイト本番の実物を参照する外部画像のため、next/imageではなく素のimg */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={jacket.image}
                    alt={`${jacket.artist}『${jacket.title}』ジャケット`}
                    width={1000}
                    height={1000}
                    loading="lazy"
                    className="aspect-square w-full rounded-xl border border-[rgba(201,162,39,0.35)] object-cover shadow-2xl"
                  />
                  <figcaption className="mt-3 text-center">
                    <span className="block text-xs font-bold tracking-wide text-[#e9cf7a]">
                      {jacket.artist}
                    </span>
                    <span className="mt-1 block whitespace-nowrap text-[11px] font-bold leading-snug min-[400px]:text-xs md:text-sm lg:text-xs xl:text-sm text-[#eef1f8]">
                      『{jacket.title}』
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
