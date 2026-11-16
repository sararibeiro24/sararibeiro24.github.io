import React from "react";
import { FileDown } from "lucide-react";
import TypingVideo from "./TypingVideo";
import GithubCommitCount from "./GithubCommitCount";
import { useLocale } from "../locale-context";

export default function Hero() {
  const { t } = useLocale();

  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-3 pb-14 sm:pt-4 sm:pb-20">
      {/* Center Stage: The video of Sara at the desk seamlessly blending into the white canvas */}
      <div className="flex flex-col items-center justify-center">
        <div className="w-full max-w-md sm:max-w-lg lg:max-w-xl">
          <TypingVideo />
        </div>
      </div>

      {/* Hero Headline & Identity */}
      <div className="mt-10 sm:mt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-neutral-200/60 pb-12">
        <div className="max-w-2xl text-left">
          <p className="text-neutral-500 font-mono text-xs uppercase tracking-widest mb-3">
            {t.heroLocation}
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight text-neutral-900 leading-[1.05]">
            Sara Ribeiro
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-neutral-600 max-w-xl">
            {t.heroIntro}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href="/CV-SaraRibeiro.pdf"
              download="CV-SaraRibeiro.pdf"
              className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-full bg-neutral-900 text-white hover:bg-neutral-800 transition-all shadow-xs"
            >
              <FileDown size={14} />
              <span>{t.downloadCV}</span>
            </a>
          </div>
        </div>

        <div className="w-full lg:w-80 shrink-0">
          <GithubCommitCount />
        </div>
      </div>
    </section>
  );
}
