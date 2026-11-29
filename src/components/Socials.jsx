import React from "react";
import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons";
import Section from "./Section";
import { SOCIALS } from "../constants";
import { useLocale } from "../locale-context";

const ICON_MAP = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: MailIcon,
};

export default function Socials() {
  const { t } = useLocale();

  return (
    <Section id="contact" title={t.contactTitle} centered>
      <p className="mt-1 text-center text-sm text-neutral-500 font-normal">
        {t.tagline}
      </p>
      <div className="mt-8 flex items-center justify-center gap-4">
        {SOCIALS.map((s) => {
          const Icon = ICON_MAP[s.image] || MailIcon;
          return (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              title={s.name}
              aria-label={s.name}
              className="social-link w-12 h-12 flex items-center justify-center rounded-full text-neutral-800 hover:text-black shadow-xs"
            >
              <Icon className="w-5 h-5" />
            </a>
          );
        })}
      </div>
    </Section>
  );
}
