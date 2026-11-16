import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { GITHUB_USERNAME } from "../constants";
import { useLocale } from "../locale-context";

export default function GithubCommitCount() {
  const { t } = useLocale();
  const [result, setResult] = useState({ status: "loading", count: null });

  useEffect(() => {
    const controller = new AbortController();

    async function loadCommits() {
      try {
        const response = await fetch("/github-contributions.json", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Contribution data returned ${response.status}`);
        }

        const data = await response.json();
        if (!Number.isInteger(data.count) || data.count < 0) {
          throw new Error("Contribution data contains an invalid count");
        }

        setResult({ status: "success", count: data.count });
      } catch (error) {
        if (error.name !== "AbortError") {
          setResult({ status: "error", count: null });
        }
      }
    }

    loadCommits();
    return () => controller.abort();
  }, []);

  return (
    <div className="edu-card w-full p-5 text-left">
      <div>
        <p className="text-sm font-semibold text-neutral-900">{t.thisWeek}</p>
        <p className="mt-0.5 text-[10px] uppercase tracking-widest text-neutral-500 font-mono">
          {t.last7Days}
        </p>
      </div>
      <div className="mt-3 flex items-baseline gap-2" aria-live="polite">
        <span className="text-3xl font-bold font-display text-neutral-900 tracking-tight">
          {result.status === "success" ? result.count : result.status === "loading" ? "—" : "!"}
        </span>
        <span className="text-xs text-neutral-500 font-medium">
          {result.status === "error" ? t.loadError : t.commits}
        </span>
      </div>
      <a
        className="mt-3 inline-flex items-center gap-1 text-xs text-neutral-500 font-medium hover:text-neutral-900 transition-colors"
        href={`https://github.com/${GITHUB_USERNAME}`}
        target="_blank"
        rel="noreferrer"
      >
        <span>{t.githubProfile}</span>
        <ExternalLink size={12} />
      </a>
    </div>
  );
}
