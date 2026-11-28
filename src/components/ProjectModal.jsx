import React from "react";
import { X, ExternalLink, ArrowUpRight } from "lucide-react";
import { GithubFilledIcon } from "./Icons";
import { useLocale } from "../locale-context";

export default function ProjectModal({ project, onClose }) {
  const { t } = useLocale();
  if (!project) return null;

  const isGithub = project.info?.includes("github.com");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/40 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="max-w-xl w-full p-6 sm:p-8 relative bg-white border border-neutral-200 shadow-2xl rounded-2xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-neutral-100 pb-4">
          <div>
            <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest font-semibold">
              {project.org}
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-neutral-900 mt-1">
              {project.role}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors flex items-center gap-1.5"
            aria-label={t.close}
          >
            <span className="hidden sm:inline text-[10px] uppercase font-mono text-neutral-400">ESC</span>
            <X size={18} />
          </button>
        </div>

        <div className="mt-5">
          {project.description && (
            <p className="text-xs sm:text-sm text-neutral-700 mb-5 leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-200/60 font-normal">
              {project.description}
            </p>
          )}
          <ul className="space-y-3 text-xs sm:text-sm text-neutral-600">
            {project.points?.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-800 mt-2 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-end">
            {project.info && (
              <a
                href={project.info}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full bg-neutral-900 text-white hover:bg-neutral-800 transition-all shadow-xs"
              >
                {isGithub ? (
                  <>
                    <GithubFilledIcon className="w-4 h-4 shrink-0" />
                    <span>{project.linkLabel || t.source}</span>
                    <ArrowUpRight size={14} className="shrink-0" />
                  </>
                ) : (
                  <>
                    <span>{project.linkLabel || t.viewProject}</span>
                    <ExternalLink size={13} className="shrink-0" />
                  </>
                )}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
