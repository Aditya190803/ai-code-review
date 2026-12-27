"use client";

import { useState } from "react";
import { FINDINGS } from "../content";
import { Choice } from "./Choice";

const TABS = FINDINGS.map((f) => ({ id: f.category, label: f.tab }));

export function Findings() {
  const [tab, setTab] = useState(TABS[0].id);
  const finding = FINDINGS.find((f) => f.category === tab) ?? FINDINGS[0];

  let line = finding.line - finding.before.length;
  const rows = [
    ...finding.before.map((text) => ({ sign: " ", text, no: line++ })),
    ...finding.removed.map((text) => ({ sign: "-", text, no: line++ })),
    ...finding.added.map((text) => ({ sign: "+", text, no: null })),
    ...finding.after.map((text) => ({ sign: " ", text, no: line++ })),
  ];

  return (
    <div className="findings">
      <Choice name="finding" legend="Kind of finding" options={TABS} value={tab} onChange={setTab} />

      <div className="finding" aria-live="polite">
        <div className="finding-text">
          <p className={`level ${finding.severity}`}>{finding.severity === "critical" ? "Critical" : "Warning"}</p>
          <h3>{finding.title}</h3>
          <p>{finding.why}</p>
          <p>
            <strong>Fix:</strong> {finding.fix}
          </p>
        </div>

        <figure className="diff">
          <figcaption>
            {finding.file}:{finding.line}
          </figcaption>
          <div className="diff-lines" tabIndex={0} role="group" aria-label={`Suggested change in ${finding.file}`}>
            {rows.map((row, i) => (
              <div key={`${tab}-${i}`} className={row.sign === "-" ? "removed" : row.sign === "+" ? "added" : undefined}>
                <i aria-hidden="true">{row.no ?? ""}</i>
                <b>{row.sign}</b>
                <code>{row.text}</code>
              </div>
            ))}
          </div>
        </figure>
      </div>
    </div>
  );
}
