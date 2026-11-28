import React from "react";
import { useLocale } from "../locale-context";

export default function NavBar() {
  const { language, setLanguage, t } = useLocale();

  return (
    <header className="site-nav sticky top-3 z-30 mx-auto w-[calc(100%-2rem)] max-w-6xl rounded-2xl">
      <div className="flex min-h-14 items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="font-display font-bold text-neutral-900 text-sm sm:text-base tracking-tight">
            Sara Ribeiro
          </span>
        </a>

        <div className="flex items-center gap-3 sm:gap-5">
          <nav
            aria-label={t.navLabel}
            className="hidden items-center gap-4 text-xs font-medium text-neutral-600 md:flex"
          >
            <a href="#build" className="nav-link">{t.build}</a>
            <a href="#education" className="nav-link">{t.education}</a>
            <a href="#experience" className="nav-link">{t.experience}</a>
            <a href="#projects" className="nav-link">{t.projects}</a>
            <a href="#activities" className="nav-link">{t.activities}</a>
            <a href="#skills" className="nav-link">{t.skills}</a>
          </nav>

          <a href="#contact" className="nav-contact text-xs">
            {t.contact}
          </a>

          <div className="language-switch" role="group" aria-label={t.languageLabel}>
            {["en", "pt"].map((option) => (
              <button
                key={option}
                type="button"
                lang={option}
                aria-pressed={language === option}
                onClick={() => setLanguage(option)}
                className={`language-option ${language === option ? "is-active" : ""}`}
              >
                {option.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
