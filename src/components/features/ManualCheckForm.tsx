"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { CheckResultSummary } from "@/components/features/CheckResultSummary";
import { postCheck } from "@/lib/api";
import type { CheckResult, DecodedAction } from "@/types";

const inputClass =
  "w-full rounded-lg border border-black/[.12] bg-transparent px-3 py-2 font-mono text-sm dark:border-white/[.2]";

/** Parses `key=value` lines into an args record, skipping blank lines. */
function parseArgs(text: string): Record<string, string> {
  const args: Record<string, string> = {};
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) {
      args[trimmed] = "";
    } else {
      args[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim();
    }
  }
  return args;
}

export function ManualCheckForm() {
  const [contract, setContract] = useState("");
  const [method, setMethod] = useState("");
  const [argsText, setArgsText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const action: DecodedAction = {
      contract: contract.trim(),
      method: method.trim(),
      args: parseArgs(argsText),
    };

    setSubmitting(true);
    setError(null);
    setResult(null);
    try {
      setResult(await postCheck(action));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Check failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex w-full flex-col gap-6 text-left">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm font-medium">
          Contract ID
          <input
            className={inputClass}
            value={contract}
            onChange={(e) => setContract(e.target.value)}
            placeholder="CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC"
            required
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Method
          <input
            className={inputClass}
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            placeholder="approve"
            required
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Args (one <code>key=value</code> per line)
          <textarea
            className={inputClass}
            rows={4}
            value={argsText}
            onChange={(e) => setArgsText(e.target.value)}
            placeholder={"spender=G...\namount=1000000"}
          />
        </label>
        <Button type="submit" disabled={submitting} className="self-start">
          {submitting ? "Checking…" : "Check transaction"}
        </Button>
      </form>

      {error && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
      {result && <CheckResultSummary result={result} />}
    </div>
  );
}
