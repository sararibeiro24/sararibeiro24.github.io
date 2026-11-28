import React from "react";
import Section from "./Section";
import { useLocale } from "../locale-context";

export default function Languages() {
  const { t, content } = useLocale();

  return (
    <Section id="languages" title={t.languagesTitle}>
      <div className="edu-card p-6 sm:p-8 max-w-xl space-y-6">
        {content.languages.map((l) => (
          <div key={l.name}>
            <div className="flex justify-between items-baseline mb-2 text-xs">
              <span className="font-display font-semibold text-neutral-900 text-sm">
                {l.name}
              </span>
              <span className="font-mono text-neutral-500 font-medium">
                {l.level}
              </span>
            </div>
            <div className="h-2 rounded-full bg-neutral-100 border border-neutral-200/80 overflow-hidden">
              <div
                className="h-full rounded-full bg-neutral-900 transition-all duration-500"
                style={{ width: `${l.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
