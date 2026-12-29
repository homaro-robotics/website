// Terminal-style example. Lines appear one by one (CSS only, off under reduced motion).
type Tone = "plain" | "muted" | "pass" | "fail" | "memory";

const tones: Record<Tone, string> = {
  plain: "",
  muted: "text-muted",
  pass: "text-pass",
  fail: "text-coral",
  memory: "text-memory",
};

const lines: [Tone, string][] = [
  ["plain", "$ robot_03 run make_coffee"],
  ["pass", "SUCCESS · 9 steps"],
  ["plain", "\u00a0"],
  ["plain", "$ homaro eval robot_03"],
  ["pass", "✓ steps 1-3  grind · brew · place tray"],
  ["fail", "✕ step 4     picked used cup, not fresh"],
  ["muted", "  likely cause: mislabeled demos"],
  ["memory", "  memory:       seen 3 times before, on robot_01"],
  ["memory", "  last fix:     relabel + retrain, worked on robot_01"],
  ["plain", "  recommend:    relabel 212 demos, retrain"],
];

export function ExampleRun() {
  return (
    <figure className="min-w-0 rounded-[16px] border border-muted/20 bg-deep">
      <figcaption className="border-b border-muted/15 px-4 py-2 text-sm short:py-1 text-muted sm:py-3 sm:px-6">Example run</figcaption>
      {/* Wraps instead of scrolling, with a hanging indent so wrapped lines stay readable */}
      <pre className="px-4 py-3 font-mono text-xs leading-[1.7] short:py-1.5 short:leading-[1.45] sm:py-5 sm:leading-[2] whitespace-pre-wrap tabular-nums sm:px-6 sm:text-sm xl:text-[1.0625rem] xl:leading-[2] low:text-sm low:leading-[1.9]">
        <code>
          {lines.map(([tone, text], i) => (
            <span
              key={i}
              className={`line-in block animate-[appear_200ms_both] pl-[2ch] -indent-[2ch] max-sm:whitespace-normal ${tones[tone]}`}
              style={{ animationDelay: `${900 + i * 250}ms` }}
            >
              {text}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
