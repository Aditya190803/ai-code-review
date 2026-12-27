import { FINDINGS, type OutputId, type ScopeId } from "../app/content";

export type Tone = "dim" | "critical" | "warning" | "added" | "key";
export interface Line {
  text: string;
  tone?: Tone;
}

const SAMPLE = [FINDINGS[0], FINDINGS[2]];
const FILES = 3;
const SECONDS = 14;

/* Example output in the formats written by ../src/reporters.ts, ../src/cli.ts and ../src/pr-summary.ts. */
export function sampleOutput(output: OutputId, scope: ScopeId): Line[] {
  switch (output) {
    case "interactive":
      return [
        { text: "Filter: Press / to filter files", tone: "dim" },
        { text: "Files / Issues 2 Potential Issues" },
        { text: "" },
        { text: "› ▼ src/api/auth.ts (1 Potential Issues)" },
        { text: "    [C] Token check leaks timing", tone: "critical" },
        { text: "  ▼ src/jobs/sync.ts (1 Potential Issues)" },
        { text: "    [W] Await inside loop (sequential execution)", tone: "warning" },
        { text: "" },
        { text: "[s] Sort: file  [t] Category: All  [o] Toggle all", tone: "key" },
        { text: "↑↓ or mouse wheel navigate  ·  Enter/Space select", tone: "dim" },
      ];

    case "github": {
      const against = scope === "base" ? "changes vs `main`" : "current review scope";
      return [
        { text: "## AI Code Review Summary", tone: "key" },
        { text: "" },
        { text: `Reviewed **${FILES}** file(s) for ${against}.` },
        { text: "" },
        { text: "### Findings", tone: "key" },
        { text: "- **Total:** 2" },
        { text: "- **critical:** 1", tone: "critical" },
        { text: "- **warning:** 1", tone: "warning" },
        { text: "" },
        { text: "### Highlights", tone: "key" },
        ...SAMPLE.map((f) => ({ text: `- **${f.severity}** \`${f.file}:${f.line}\` ${f.title}` })),
      ];
    }

    case "agent":
      return [
        { text: '{"type":"status","message":"validating_provider","provider":"opencode","model":"big-pickle"}', tone: "dim" },
        ...SAMPLE.map((f) => ({
          text: `{"type":"finding","finding":{"severity":"${f.severity}","file":"${f.file}","line":${f.line},"title":"${f.title}", …}}`,
          tone: f.severity,
        })),
        { text: `{"type":"complete","files":${FILES},"findings":2,"durationSecs":${SECONDS}}`, tone: "added" },
      ];

    case "json":
      return [
        { text: "{" },
        { text: '  "tool": "ai-review",' },
        { text: `  "durationSecs": ${SECONDS},` },
        { text: `  "filesReviewed": ${FILES},` },
        { text: '  "findings": 2,' },
        { text: '  "issues": [' },
        { text: "    {" },
        { text: '      "category": "security",' },
        { text: '      "severity": "critical",', tone: "critical" },
        { text: `      "title": "${SAMPLE[0].title}",` },
        { text: `      "file": "${SAMPLE[0].file}",` },
        { text: `      "line": ${SAMPLE[0].line}, …`, tone: "dim" },
      ];

    case "sarif":
      return [
        { text: "{" },
        { text: '  "version": "2.1.0",' },
        { text: '  "runs": [{' },
        { text: '    "tool": { "driver": { "name": "AI Code Review", … } },' },
        { text: '    "results": [{' },
        { text: '      "ruleId": "ai-review/security/critical",' },
        { text: '      "level": "error",', tone: "critical" },
        { text: '      "locations": [{ "physicalLocation": {' },
        { text: `        "artifactLocation": { "uri": "${SAMPLE[0].file}" },` },
        { text: `        "region": { "startLine": ${SAMPLE[0].line}, … }`, tone: "dim" },
      ];

    default:
      return [
        { text: "Using opencode/big-pickle", tone: "dim" },
        { text: `Reviewing ${FILES} file(s)...`, tone: "dim" },
        { text: `AI Code Review complete in ${SECONDS}s` },
        { text: "Severity: critical=1, warning=1" },
        { text: "" },
        ...SAMPLE.flatMap((f, i) => [
          { text: `${i + 1}. [${f.severity.toUpperCase()}] ${f.title}`, tone: f.severity },
          { text: `   ${f.file}:${f.line} · ${f.category}`, tone: "dim" as const },
          { text: `   Fix: ${f.fix}`, tone: "added" as const },
        ]),
      ];
  }
}
