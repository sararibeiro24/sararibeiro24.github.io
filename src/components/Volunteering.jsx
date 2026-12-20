import React from "react";
import Section from "./Section";
import { useLocale } from "../locale-context";

export default function Volunteering() {
  const { t, content } = useLocale();

  return (
    <Section id="volunteering" title={t.volunteeringTitle}>
      <div className="space-y-4">
        {content.volunteering.map((v) => (
          <div key={v.org} className="edu-card p-6">
            {v.when && (
              <p className="text-neutral-500 text-xs font-mono mb-1">{v.when}</p>
            )}
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-display font-semibold text-base text-neutral-900">
                {v.org}
              </span>
              <span className="text-neutral-500 text-xs font-mono">
                / {v.role}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
              {v.text}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
