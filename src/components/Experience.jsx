import React from "react";
import Section from "./Section";
import { useLocale } from "../locale-context";

export default function Experience() {
  const { t, content } = useLocale();

  return (
    <Section id="experience" title={t.experienceTitle}>
      <div className="space-y-4">
        {content.experience.map((job) => (
          <div key={job.role} className="edu-card p-6">
            <p className="text-neutral-500 text-xs font-mono">{job.when}</p>
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <span className="font-display font-semibold text-base sm:text-lg text-neutral-900">
                {job.role}
              </span>
              <span className="px-2 py-0.5 text-[11px] font-mono font-medium text-neutral-600 bg-neutral-100 rounded border border-neutral-200/80">
                {job.org}
              </span>
            </div>
            <ul className="mt-3 text-xs sm:text-sm text-neutral-600 space-y-2">
              {job.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-700 mt-2 shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
