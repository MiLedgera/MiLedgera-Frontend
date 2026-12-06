"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

const inputClass =
  "w-full rounded-lg border border-black/[.12] bg-transparent px-3 py-2 font-mono text-sm dark:border-white/[.2]";

export function ManualCheckForm() {
  const [contract, setContract] = useState("");
  const [method, setMethod] = useState("");
  const [argsText, setArgsText] = useState("");

  return (
    <div className="flex w-full flex-col gap-6 text-left">
      <form className="flex flex-col gap-4">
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
        <Button type="submit" className="self-start">
          Check transaction
        </Button>
      </form>

    </div>
  );
}
