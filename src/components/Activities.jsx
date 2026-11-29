import React from "react";
import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import { useLocale } from "../locale-context";

export default function Activities({ onSelect }) {
  const { t, content } = useLocale();

  return (
    <Section id="activities" title={t.activitiesTitle}>
      <p className="font-mono text-xs text-neutral-400 -mt-2 mb-6">
        {t.activitiesHint}
      </p>

      <div className="space-y-4">
        {content.activities.map((activity) => (
          <div
            key={activity.role}
            onClick={() => onSelect(activity)}
            className="edu-card p-6 cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                {activity.when && (
                  <p className="text-neutral-500 text-xs font-mono mb-1">{activity.when}</p>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display font-semibold text-base sm:text-lg text-neutral-900 group-hover:text-black transition-colors">
                    {activity.role}
                  </span>
                  <span className="px-2 py-0.5 text-[11px] font-mono font-medium text-neutral-600 bg-neutral-100 rounded border border-neutral-200/80">
                    {activity.org}
                  </span>
                </div>
                {activity.description && (
                  <p className="text-xs sm:text-sm text-neutral-600 mt-2.5 leading-relaxed">
                    {activity.description}
                  </p>
                )}
              </div>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-400 group-hover:text-neutral-900 group-hover:bg-neutral-100 transition-all shrink-0 mt-0.5">
                <ArrowUpRight size={16} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
