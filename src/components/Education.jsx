import React from "react";
import { GraduationCap, MapPin } from "lucide-react";
import Section from "./Section";
import { useLocale } from "../locale-context";

export default function Education() {
  const { t, content } = useLocale();

  return (
    <Section id="education" title={t.educationTitle}>
      <div className="space-y-4">
        {content.education.map((edu) => (
          <div key={edu.name} className="edu-card p-6 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-neutral-100 border border-neutral-200/80 text-neutral-800 flex items-center justify-center shrink-0">
              <GraduationCap size={20} />
            </div>
            <div>
              <p className="font-mono text-xs text-neutral-500">{edu.when}</p>
              <p className="font-display font-semibold text-base sm:text-lg text-neutral-900 mt-1">{edu.name}</p>
              <p className="text-xs mt-2 flex items-center gap-1.5 text-neutral-500 font-mono uppercase tracking-wider">
                <MapPin size={13} className="text-neutral-400" /> {edu.where}
              </p>
              <p className="text-xs sm:text-sm mt-3 max-w-xl leading-relaxed text-neutral-600">{edu.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
