import React from "react";

export default function Section({ id, title, children }) {
  return (
    <section id={id} className="max-w-3xl mx-auto px-6 py-14 sm:py-16 border-t border-neutral-200/80">
      <h2 className="text-xl sm:text-2xl font-display font-bold text-neutral-900 tracking-tight mb-6">
        {title}
      </h2>
      {children}
    </section>
  );
}
