import type { ReactNode } from "react";

type Side = { body: ReactNode; caption: string };

/**
 * The same prompt answered without and with a skill, side by side.
 * `command` is the slash command shown in the prompt line, `prompt` the rest of the question,
 * `attachment` an optional chip after it (e.g. the chart being reviewed).
 */
export function SkillComparison({
  command,
  prompt,
  attachment,
  before,
  after,
}: {
  command: string;
  prompt: string;
  attachment?: ReactNode;
  before: Side;
  after: Side;
}) {
  return (
    <figure className="mt-8 rounded-2xl border border-slate-200 bg-white p-2">
      <figcaption className="flex flex-wrap items-center gap-x-2 gap-y-2 px-4 py-3 font-mono text-[13px] text-slate-700">
        <span aria-hidden className="text-slate-400">
          &gt;
        </span>
        <span className="text-sky-600">{command}</span>
        <span>{prompt}</span>
        {attachment}
      </figcaption>
      <div className="grid overflow-hidden rounded-xl border border-slate-200 md:grid-cols-2">
        <Column label="Without the skill" tone="before" side={before} />
        <Column label={`With ${command}`} tone="after" side={after} />
      </div>
    </figure>
  );
}

function Column({ label, tone, side }: { label: string; tone: "before" | "after"; side: Side }) {
  const after = tone === "after";
  return (
    <div
      className={`flex flex-col border-slate-200 first:border-b md:first:border-r md:first:border-b-0 ${
        after ? "bg-emerald-50/40" : "bg-slate-50/60"
      }`}
    >
      <p
        className={`flex items-center gap-2 border-b px-4 py-2.5 text-sm font-semibold ${
          after ? "border-emerald-200 bg-emerald-100 text-emerald-800" : "border-rose-200 bg-rose-100 text-rose-800"
        }`}
      >
        <span aria-hidden>{after ? "✅" : "❌"}</span>
        {label}
      </p>
      <div className="flex-1 space-y-3 p-5 text-[15px] leading-relaxed text-slate-700">{side.body}</div>
      <p className="border-t border-dashed border-slate-200 px-5 py-3 font-mono text-xs text-slate-500">
        &rarr; {side.caption}
      </p>
    </div>
  );
}

/**
 * A titled box inside the "after" column, e.g. one flagged issue. `href` (labelled `linkLabel`) and
 * `readMore` are links shown under it, opened in a new tab.
 */
export function ComparisonItem({
  title,
  href,
  linkLabel = "Flashcard",
  readMore,
  children,
}: {
  title: ReactNode;
  href?: string;
  linkLabel?: string;
  readMore?: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-3">
      <p className="font-medium text-slate-900">{title}</p>
      <div className="mt-1 text-sm leading-relaxed text-slate-500">{children}</div>
      {(href || readMore) && (
        <p className="mt-1.5 text-sm text-slate-400">
          {href && (
            <a href={href} target="_blank" rel="noreferrer" className="link">
              {linkLabel}
            </a>
          )}
          {href && readMore && " · "}
          {readMore && (
            <a href={readMore} target="_blank" rel="noreferrer" className="link">
              Read more
            </a>
          )}
        </p>
      )}
    </div>
  );
}
