import { VerdictBadge } from "@/components/features/VerdictBadge";
import type { CheckResult } from "@/types";

/**
 * Minimal rendering of a check result: verdict, risk score, and reasons.
 * The full `CheckResultPanel` (Phase 4 in docs/PLAN-part-2.md) replaces this.
 */
export function CheckResultSummary({ result }: { result: CheckResult }) {
  return (
    <section className="flex flex-col gap-3 rounded-xl border border-black/[.08] p-4 dark:border-white/[.145]">
      <div className="flex items-center gap-3">
        <VerdictBadge verdict={result.verdict} />
        <span className="text-sm text-zinc-600 dark:text-zinc-400">
          Risk score {result.riskScore}/100
        </span>
      </div>
      <ul className="list-disc pl-5 text-sm">
        {result.reasons.map((reason) => (
          <li key={reason}>{reason}</li>
        ))}
      </ul>
    </section>
  );
}
