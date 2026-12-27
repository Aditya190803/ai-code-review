"use client";

import { Fragment, useEffect, useRef, useState } from "react";

export function CopyCommand({ command, label = "Copy" }: { command: string; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    let next: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      next = "failed";
    }
    setState(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  };

  return (
    <div className="copy">
      <code>
        {command.split(" ").map((word, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            {/* Keep flags whole, let the long address wrap. */}
            {word.length > 24 ? word : <span>{word}</span>}
          </Fragment>
        ))}
      </code>
      <button type="button" onClick={copy} aria-label={`Copy command: ${command}`}>
        {state === "copied" ? "Copied" : state === "failed" ? "Select it" : label}
      </button>
      <span className="sr-only" role="status">
        {state === "copied"
          ? "Command copied"
          : state === "failed"
            ? "Your browser blocked copying. Select the command and copy it by hand."
            : ""}
      </span>
    </div>
  );
}
