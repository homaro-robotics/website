import { Check, Cross, Question } from "./icons";
import { Play } from "./play";

export type Result = "Pass" | "Fail" | "Can't tell";

// The nine steps of the run in the hero, before and after the fix.
export const runSteps: { name: string; before: Result; after: Result }[] = [
  { name: "Grind", before: "Pass", after: "Pass" },
  { name: "Brew", before: "Pass", after: "Pass" },
  { name: "Place tray", before: "Pass", after: "Pass" },
  { name: "Pick fresh cup", before: "Fail", after: "Pass" },
  { name: "Set cup down", before: "Pass", after: "Pass" },
  { name: "Pour", before: "Pass", after: "Pass" },
  { name: "Return pot", before: "Pass", after: "Pass" },
  { name: "Lift tray", before: "Pass", after: "Pass" },
  { name: "Serve", before: "Pass", after: "Can't tell" },
];

const nodes = {
  Pass: { Icon: Check, look: "border border-pass/50 bg-deep text-pass" },
  Fail: { Icon: Cross, look: "bg-coral text-navy" },
  "Can't tell": { Icon: Question, look: "border border-dashed border-paper bg-deep" },
};

// Timing: the old run plays, then the new one, then what changed.
const STEP = 140;
const NEW_AT = STEP * 9 + 400;
const DIFF_AT = NEW_AT + STEP * 9 + 200;
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

function Node({ result, at, last }: { result: Result; at: number; last: boolean }) {
  const { Icon, look } = nodes[result];
  return (
    <div className="relative flex h-8 items-center gap-2 short:h-7 lg:h-14">
      <span style={delay(at)} className={`play-in grid size-6 shrink-0 place-items-center rounded-full short:size-5 lg:size-9 ${look}`}>
        <Icon />
      </span>
      <span style={delay(at)} className="play-in text-sm whitespace-nowrap lg:sr-only">{result}</span>
      {/* Path to the next step: down on small screens, across on large ones */}
      {!last && (
        <span
          aria-hidden="true"
          style={delay(at + 60)}
          className="play-draw absolute top-7 left-3 h-2 w-px origin-top bg-muted/50 [--from:1_0] short:top-6 short:left-2.5 lg:top-1/2 lg:right-0 lg:left-9 lg:h-px lg:w-auto lg:origin-left lg:[--from:0_1]"
        />
      )}
    </div>
  );
}

const changes = [
  { Icon: Check, tone: "text-pass", title: "Step 4 is fixed", text: "Picking a fresh cup failed before and passes now." },
  { Icon: Question, tone: "", title: "Step 9 is unclear", text: "Serving passed before. The new run doesn't show enough to tell." },
];

export function VersionComparison() {
  return (
    <Play>
      <figure className="rounded-[16px] border border-muted/20 bg-raised p-4 short:p-3 sm:p-6">
        <figcaption className="flex items-baseline justify-between gap-4 text-sm">
          <span className="font-mono">make_coffee</span>
          <span className="text-muted">Example</span>
        </figcaption>

        <div aria-hidden="true" className="mt-3 grid grid-cols-[1fr_5rem_6.5rem] text-sm text-muted short:mt-1 lg:hidden">
          <span>Step</span><span>Old</span><span>New</span>
        </div>
        <div className="mt-1 lg:mt-6 lg:flex">
          <div aria-hidden="true" className="hidden w-16 shrink-0 pt-14 text-muted lg:block">
            <p className="flex h-14 items-center">Old</p>
            <p className="flex h-14 items-center">New</p>
          </div>
          <ol className="isolate lg:grid lg:flex-1 lg:grid-cols-9">
            {runSteps.map(({ name, before, after }, i) => (
              <li key={name} className="relative grid grid-cols-[1fr_5rem_6.5rem] items-center lg:block">
                {before !== after && (
                  <span aria-hidden="true" style={delay(DIFF_AT)} className="play-in absolute -inset-x-2 inset-y-0 -z-10 rounded-[8px] bg-deep lg:-inset-y-2 lg:-left-3 lg:right-2" />
                )}
                <p className="text-sm leading-tight lg:flex lg:h-14 lg:flex-col lg:justify-end lg:pr-3 lg:pb-1">
                  <span className="mr-2 font-mono text-muted tabular-nums lg:mb-1">{i + 1}</span>
                  {name}
                </p>
                <Node result={before} at={i * STEP} last={i === 8} />
                <Node result={after} at={NEW_AT + i * STEP} last={i === 8} />
              </li>
            ))}
          </ol>
        </div>

        <ul className="play-in mt-3 grid gap-2 border-t border-muted/20 pt-3 short:mt-1 short:pt-2 sm:grid-cols-2 sm:gap-8 lg:mt-8 lg:pt-6" style={delay(DIFF_AT)}>
          {changes.map(({ Icon, tone, title, text }) => (
            <li key={title} className="flex gap-3">
              <Icon className={`mt-1 shrink-0 short:mt-0.5 ${tone}`} />
              <div>
                <p className="font-semibold lg:text-lg">{title}</p>
                <p className="text-sm text-muted short:hidden sm:text-base">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </figure>
    </Play>
  );
}
