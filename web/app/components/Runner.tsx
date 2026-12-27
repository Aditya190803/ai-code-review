"use client";

import { useState } from "react";
import { OUTPUTS, SCOPES, type OutputId, type ScopeId } from "../content";
import { sampleOutput } from "@/lib/sample-output";
import { Choice } from "./Choice";
import { CopyCommand } from "./CopyCommand";

export function Runner() {
  const [scope, setScope] = useState<ScopeId>("uncommitted");
  const [output, setOutput] = useState<OutputId>("plain");

  const scopeInfo = SCOPES.find((s) => s.id === scope)!;
  const outputInfo = OUTPUTS.find((o) => o.id === output)!;
  const interactive = output === "interactive";
  const command = ["ai-review review", interactive ? "" : scopeInfo.flag, outputInfo.flag].filter(Boolean).join(" ");

  return (
    <div className="runner">
      <div className="runner-choices">
        <Choice name="scope" legend="What to review" options={SCOPES} value={scope} onChange={setScope} />
        <Choice name="output" legend="How to show it" options={OUTPUTS} value={output} onChange={setOutput} />
        <p className="runner-note" aria-live="polite">
          {interactive ? "Interactive mode asks what to review from its own menu." : scopeInfo.note}
        </p>
      </div>

      <div className="runner-result">
        <CopyCommand command={command} />
        <div className="screen" tabIndex={0} role="group" aria-label={`Example output: ${outputInfo.label}`}>
          {sampleOutput(output, scope).map((line, i) => (
            <div key={`${output}-${i}`} className={line.tone}>
              {line.text || "\u00a0"}
            </div>
          ))}
        </div>
        <p className="small">Example output from a made-up project.</p>
      </div>
    </div>
  );
}
