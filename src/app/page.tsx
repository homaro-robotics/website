import { ExampleRun } from "@/components/example-run";
import { EvidenceReport } from "@/components/evidence-report";
import { SignalTimeline } from "@/components/signal-timeline";
import { Play } from "@/components/play";
import { Waitlist } from "@/components/waitlist";
import { runSteps, VersionComparison } from "@/components/version-comparison";
import { Check, Cross } from "@/components/icons";
import { site } from "@/content/site";

// Illustrative failures a robot logs as SUCCESS.
const falseSuccesses = [
  { task: "Bin pick", happened: "Part slipped during the lift. The gripper closed on air.", result: "Part still in the bin" },
  { task: "Kitting", happened: "Picked SKU 4410-B instead of 4410-C. Same shape, different bore.", result: "Wrong part shipped in kit" },
  { task: "Connector insert", happened: "Connector pushed in, latch never engaged.", result: "Disconnects under vibration" },
  { task: "Screwdriving", happened: "Torque target reached on a cross-threaded screw.", result: "Stripped thread in housing" },
];

const steps = [
  { title: "Send your runs", text: "Video, robot data and what the task should do.", sample: <SentRun /> },
  { title: "Get step verdicts", text: "Each step is marked pass, fail or can't tell.", sample: <StepVerdicts /> },
  { title: "See the likely cause", text: "Each failure comes with a likely cause and a suggested next fix.", sample: <Facts rows={[["Likely cause", "Mislabeled demos"], ["Suggested fix", "Relabel 212 demos, retrain"]]} /> },
  { title: "It gets remembered", text: "The failure and the fix that worked are there next time.", sample: <Facts rows={[["Seen", "4 times, on 2 robots"], ["Fix that worked", "Relabel and retrain"]]} /> },
];

// Example history for the failure shown in the hero.
const history = [
  { when: "First seen", robot: "robot_01", what: "Picked a used cup, not a fresh one.", Icon: Cross, look: "bg-coral text-navy" },
  { when: "Fix tried", robot: "robot_01", what: "Moved the camera lower. Did not help, seen 2 more times.", Icon: Cross, look: "border border-muted/50 bg-raised text-muted" },
  { when: "Fix worked", robot: "robot_01", what: "Relabeled demos and retrained.", Icon: Check, look: "bg-pass text-navy" },
  { when: "Seen again", robot: "robot_03", what: "Still running a policy trained on the old labels.", Icon: Cross, look: "bg-coral text-navy" },
];

// Small product samples for the four steps.
function SentRun() {
  return (
    <ul className="space-y-2 font-mono text-sm">
      {["video", "joint states", "gripper", "task: make_coffee"].map((item) => <li key={item} className="rounded-[4px] bg-raised px-3 py-2">{item}</li>)}
    </ul>
  );
}

function StepVerdicts() {
  return (
    <figure>
      <figcaption className="font-mono text-sm text-muted">make_coffee</figcaption>
      <ol className="mt-2">
        {runSteps.map(({ name, before }) => {
          const failed = before === "Fail";
          return (
            <li key={name} className={`flex items-center justify-between rounded-[4px] px-2 py-0.5 text-sm ${failed ? "bg-coral font-semibold text-navy" : ""}`}>
              {name}
              <span className={failed ? "" : "text-pass"}>{failed ? <Cross /> : <Check />}</span>
              <span className="sr-only">{before}</span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="space-y-4">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="text-sm text-muted">{k}</dt>
          <dd className="mt-1 text-lg">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Heading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-[1.625rem] short:text-2xl leading-[1.12] font-semibold tracking-[-0.02em] sm:text-4xl xl:text-5xl">{title}</h2>
      <p className="mt-2 max-w-xl text-muted sm:mt-4 sm:text-lg">{children}</p>
    </div>
  );
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

// The note shows on hover and keyboard focus. Touch screens get the same line in the last section.
function FailedRunLink() {
  return (
    <a href={site.failedRunUrl} className="group relative font-semibold underline underline-offset-4">
      Send us a failed run
      <span className="pointer-events-none absolute top-full left-0 mt-2 inline-block rounded-[6px] border border-muted/25 bg-raised px-3 py-1 text-sm font-normal whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
        We&apos;ll test it for free
      </span>
    </a>
  );
}

// One section per screen: scrolling always rests on one (globals.css). Blocks fit their content, centred.
// lvh, so a collapsing phone address bar never reveals the next section.
const screen = "mx-auto flex w-full max-w-7xl snap-start snap-always flex-col px-6 py-6 short:py-3 short:text-sm sm:py-10 low:py-5";
const section = `${screen} min-h-lvh`;
const split = "my-auto grid grid-cols-1 gap-6 short:gap-3 sm:gap-12 lg:grid-cols-12 lg:items-center";

export default function Home() {
  return (
    <>
      {/* svh minus the 4rem header: fully visible on load, with the address bar showing */}
      <section className={`${screen} min-h-[calc(100svh-4rem)] scroll-mt-16 sm:pt-6 low:pt-2`}>
        <div className={split}>
          <div className="lg:col-span-5">
            <h1 className="text-[2rem] leading-[1.06] short:text-[1.75rem] font-semibold tracking-[-0.03em] sm:text-[3.5rem] xl:text-[4rem] low:text-5xl">
              {["Find why your robot failed.", "Fix it.", "Don't hit it twice."].map((sentence, i) => (
                // Clipped so each sentence rises from behind its own baseline; padding spares descenders
                <span key={sentence} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                  <span className="line-up block animate-[line-up_800ms_cubic-bezier(0.22,1,0.36,1)_both]" style={{ animationDelay: `${i * 120}ms` }}>
                    {sentence}{" "}
                  </span>
                </span>
              ))}
            </h1>
            <p className="line-in mt-4 max-w-xl animate-[appear_600ms_500ms_both] text-muted short:mt-2 sm:mt-6 sm:text-lg">
              Homaro evaluates each step of a task as pass, fail or can&apos;t tell, gives the likely cause of a failure, suggests a fix and remembers what worked.
            </p>
            <div className="line-in mt-6 flex animate-[appear_600ms_700ms_both] flex-wrap items-center gap-x-6 gap-y-4 short:mt-3 sm:mt-8 sm:gap-x-8">
              <Waitlist />
              <FailedRunLink />
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <ExampleRun />
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={split}>
          <div className="lg:col-span-4">
            <Heading title="The robot logs SUCCESS and the job is still wrong.">
              Then someone spends hours going through runs, sometimes for a failure the team has seen before.
            </Heading>
          </div>
          <Play className="lg:col-span-8">
            <table className="w-full text-left text-sm sm:text-base">
              <thead className="text-sm text-muted">
                <tr>
                  <th className="pr-6 pb-3 font-normal">Task</th>
                  <th className="hidden pr-6 pb-3 font-normal sm:table-cell">Robot reported</th>
                  <th className="pb-3 font-normal">What actually happened</th>
                </tr>
              </thead>
              <tbody>
                {falseSuccesses.map((r, i) => (
                  <tr key={r.task} className="h-[16svh] border-t border-muted/20 sm:h-[15svh] lg:h-[15svh]">
                    <td className="py-2 pr-6 font-semibold xl:text-xl">{r.task}</td>
                    <td className="hidden py-2 pr-6 font-mono text-pass sm:table-cell">SUCCESS</td>
                    <td className="play-in py-2" style={delay(500 + i * 350)}>
                      <p className="font-semibold xl:text-xl">{r.result}</p>
                      <p className="mt-1 text-muted">{r.happened}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Play>
        </div>
      </section>

      <section id="how-it-works" className={section}>
        <div className="my-auto">
        <Heading title="From a failed run to a fix you keep">Four steps, starting from runs you already record.</Heading>
        <ol className="mt-6 grid border-t border-muted/20 short:mt-3 max-sm:divide-y max-sm:divide-muted/20 sm:mt-10 low:mt-5 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-muted/20">
          {steps.map(({ title, text, sample }, i) => (
            <li key={title} className="py-4 short:py-3 sm:row-span-2 sm:grid sm:grid-rows-subgrid sm:gap-6 sm:pt-6 sm:pb-0 sm:pr-6 lg:pl-6 lg:first:pl-0 lg:last:pr-0">
              <div>
                <p className="font-mono text-sm text-muted tabular-nums sm:text-2xl">{i + 1}</p>
                <h3 className="text-xl font-semibold short:text-base sm:mt-2 xl:text-2xl">{title}</h3>
                <p className="mt-1 text-muted short:mt-0 sm:mt-2">{text}</p>
              </div>
              <div className="max-sm:hidden">{sample}</div>
            </li>
          ))}
        </ol>
        </div>
      </section>

      <section className={section}>
        <div className={split}>
          <div className="lg:col-span-4">
            <Heading title="The video looked fine. The force data didn't.">
              Homaro lines up video, joints, gripper and force on one clock to find where a step went wrong.
            </Heading>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <SignalTimeline />
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={split}>
          <div className="lg:order-last lg:col-span-5">
            <Heading title="Every failure keeps its history">
              See when it first showed up, how often it came back, what was tried and what worked.
            </Heading>
          </div>
          <figure className="rounded-[16px] border border-muted/20 bg-raised p-4 sm:p-6 lg:col-span-7">
            <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="text-lg font-semibold sm:text-xl">Picked used cup</span>
              <span className="text-sm text-muted">Example</span>
              <span className="w-full text-memory tabular-nums">Seen 4 times. 2 fixes tried.</span>
            </figcaption>
            <ol className="mt-5 short:mt-3">
              {history.map(({ when, robot, what, Icon, look }) => (
                <li key={when} className="group relative flex gap-4 pb-6 last:pb-0 short:pb-4">
                  {/* Line down to the next event */}
                  <span aria-hidden="true" className="absolute top-8 bottom-0 left-4 w-px bg-muted/30 group-last:hidden" />
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full ${look}`}><Icon /></span>
                  <div className="pt-0.5">
                    <p className="font-semibold">{when} <span className="ml-2 font-mono text-sm font-normal text-muted">{robot}</span></p>
                    <p className="mt-1 text-muted short:mt-0">{what}</p>
                  </div>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </section>

      <section className={section}>
        <div className="my-auto">
          <Heading title="Did your change help?">
            Compare the old and new version step by step, including what got worse or became unclear.
          </Heading>
          <div className="mt-6 short:mt-3 sm:mt-10">
            <VersionComparison />
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={split}>
          <div className="lg:col-span-5">
            <Heading title="When the data isn't enough, Homaro says can't tell.">
              Every claim is marked as seen, inferred or suggested, so you know how much to trust it.
            </Heading>
          </div>
          <div className="lg:col-span-7">
            <EvidenceReport />
          </div>
        </div>
      </section>

      {/* Shares the last screen with the footer (7rem on phones, 5rem above) */}
      <section className={`${screen} min-h-[calc(100svh-7rem)] sm:min-h-[calc(100svh-5rem)]`}>
        <div className="my-auto grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2 className="text-[3.5rem] leading-none font-semibold tracking-[-0.04em] short:text-5xl sm:text-[5.5rem] lg:col-span-7 xl:text-[7rem]">
            Send us your failed runs
          </h2>
          <div className="lg:col-span-5 lg:pb-3">
            <p className="max-w-xl text-muted sm:text-lg">
              Homaro is for robotics engineers shipping and changing robot policies and programs. A run that went
              wrong and what should have happened is enough to start. We&apos;ll test it for free.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 short:mt-6 sm:gap-x-8">
              <Waitlist />
              <FailedRunLink />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
