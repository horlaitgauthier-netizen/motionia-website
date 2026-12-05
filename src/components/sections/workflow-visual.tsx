import type { Dictionary } from '@/i18n/dictionaries/en';
import { iconAt, workflowIcons } from './icons';

/**
 * Hero visual: the MotionIA quality pipeline, from application analysis to continuous monitoring.
 * Pure CSS animation (a light pulse travelling down the pipeline), disabled with reduced motion.
 */
export function WorkflowVisual({ workflow }: { workflow: Dictionary['home']['workflow'] }) {
  return (
    <figure aria-label={workflow.label} className="relative">
      {/* Ambient glow behind the panel */}
      <div aria-hidden className="absolute -inset-10 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgba(50,168,255,0.22),transparent),radial-gradient(closest-side_at_80%_90%,rgba(108,99,255,0.25),transparent)] blur-2xl" />

      <div className="surface glow-border overflow-hidden rounded-3xl shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span aria-hidden className="flex gap-1.5">
              <i className="size-2.5 rounded-full bg-line" />
              <i className="size-2.5 rounded-full bg-line" />
              <i className="size-2.5 rounded-full bg-line" />
            </span>
            <span className="ml-2 font-mono text-xs text-subtle">{workflow.title}</span>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-2.5 py-1 font-mono text-[0.7rem] text-success">
            <span aria-hidden className="size-1.5 animate-pulse-soft rounded-full bg-success" />
            {workflow.status}
          </span>
        </div>

        <ol className="relative px-5 py-5">
          {/* Pipeline rail with a travelling light pulse */}
          <span aria-hidden className="absolute bottom-10 left-[2.6rem] top-10 w-px overflow-hidden bg-line">
            <span className="block h-1/4 w-px animate-flow bg-linear-to-b from-transparent via-sky to-transparent" />
          </span>

          {workflow.steps.map((step, i) => {
            const Icon = iconAt(workflowIcons, i);
            return (
              <li
                key={step.title}
                className="relative flex animate-fade-up items-center gap-4 rounded-2xl px-0 py-2.5"
                style={{ animationDelay: `${120 + i * 90}ms` }}
              >
                <span className="relative z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-line bg-ink-3 text-sky">
                  <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-fg">{step.title}</p>
                  <p className="truncate font-mono text-xs text-subtle">{step.detail}</p>
                </div>
                <span aria-hidden className="font-mono text-[0.7rem] text-subtle">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </figure>
  );
}
