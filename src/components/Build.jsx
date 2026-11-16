import React from "react";
import Section from "./Section";
import { useLocale } from "../locale-context";

export default function Build() {
  const { t } = useLocale();

  return (
    <Section id="build" title={t.buildTitle}>
      <p className="text-neutral-600 leading-relaxed max-w-xl text-sm sm:text-base font-normal">
        {t.buildDescription}
      </p>
    </Section>
  );
}
