import { Question } from "./icons";

// Example report for a run where the data can't settle the outcome.
const claims: [string, string][] = [
  ["Seen", "A fixture clamp blocks the camera's view of the housing from 3.2 to 5.0 s. Cell 3 logs no force data."],
  ["Inferred", "Seating depth can't be established from what was recorded."],
  ["Suggested", "Log force/torque on cell 3, or add a second camera angle on the housing."],
];

export function EvidenceReport() {
  return (
    <article className="rounded-[16px] border border-muted/20 bg-raised p-4 sm:p-6">
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
        <span>
          <span className="mr-2 font-mono text-muted">Task 2215</span>Bearing insert, cell 3
        </span>
        <span className="text-muted">Example</span>
      </header>
      <p className="mt-4 sm:mt-6 flex items-center gap-2 text-2xl font-semibold sm:text-3xl">
        <Question className="size-6" /> Can&apos;t tell
      </p>
      <dl className="mt-4 sm:mt-6">
        {claims.map(([mark, text]) => (
          <div key={mark} className="grid gap-1 border-t border-muted/15 py-3 short:py-2 sm:py-5 sm:last:pb-0 sm:grid-cols-[6rem_1fr] sm:gap-4">
            <dt className="font-mono text-sm text-muted sm:pt-0.5">{mark}</dt>
            <dd className="tabular-nums xl:text-lg">{text}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
