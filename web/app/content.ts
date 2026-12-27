export const REPO_URL = "https://github.com/Aditya190803/ai-code-review";
export const INSTALL_COMMAND =
  "curl -sS https://ai-review.adityamer.dev/install.sh | bash";

/* Example findings. The shape mirrors ScanIssue in ../src/types.ts. */
export interface Finding {
  tab: string;
  category: string;
  severity: "critical" | "warning";
  title: string;
  why: string;
  fix: string;
  file: string;
  line: number;
  before: string[];
  removed: string[];
  added: string[];
  after: string[];
}

export const FINDINGS: Finding[] = [
  {
    tab: "Security",
    category: "security",
    severity: "critical",
    title: "Token check leaks timing",
    why: "=== stops at the first character that differs, so response times reveal how much of a guess was right.",
    fix: "Compare them in constant time, with a helper around crypto.timingSafeEqual().",
    file: "src/api/auth.ts",
    line: 42,
    before: ["const given = readToken(req);", "const stored = await tokens.current();"],
    removed: ["if (given === stored) {"],
    added: ["if (safeEqual(given, stored)) {"],
    after: ["  return session(req);", "}"],
  },
  {
    tab: "Bug",
    category: "bug",
    severity: "critical",
    title: "Loop reads one item past the end",
    why: "The last pass reads items[items.length], which is undefined, so .name throws.",
    fix: "Stop the loop before items.length.",
    file: "src/export/rows.ts",
    line: 18,
    before: ["const rows = [];"],
    removed: ["for (let i = 0; i <= items.length; i++) {"],
    added: ["for (let i = 0; i < items.length; i++) {"],
    after: ["  rows.push(items[i].name);", "}"],
  },
  {
    tab: "Performance",
    category: "performance",
    severity: "warning",
    title: "Await inside loop (sequential execution)",
    why: "Each request waits for the one before it, although none of them depend on each other.",
    fix: "Collect the promises and await them together with Promise.all().",
    file: "src/jobs/sync.ts",
    line: 27,
    before: ["const accounts = await listAccounts();"],
    removed: ["for (const account of accounts) {", "  await refresh(account);", "}"],
    added: ["await Promise.all(accounts.map((a) => refresh(a)));"],
    after: ['log.info("accounts refreshed");'],
  },
];

export const SCOPES = [
  { id: "uncommitted", label: "Uncommitted", flag: "", note: "Staged and unstaged changes. This is the default." },
  { id: "staged", label: "Staged", flag: "--type staged", note: "Only what the next commit will contain." },
  { id: "unstaged", label: "Unstaged", flag: "--type unstaged", note: "Only what you have not staged yet." },
  { id: "committed", label: "Committed", flag: "--type committed", note: "Changes you have already committed." },
  { id: "base", label: "Against a branch", flag: "--base main", note: "Everything this branch changes compared with main." },
  { id: "base-commit", label: "Since a commit", flag: "--base-commit <sha>", note: "Everything changed since the commit you name." },
  { id: "all", label: "Whole repository", flag: "--type all", note: "Every source file, changed or not." },
] as const;

export const OUTPUTS = [
  { id: "plain", label: "Terminal", flag: "" },
  { id: "interactive", label: "Interactive", flag: "--interactive" },
  { id: "github", label: "PR comment", flag: "--output github" },
  { id: "agent", label: "Agent events", flag: "--agent" },
  { id: "json", label: "JSON", flag: "--output json" },
  { id: "sarif", label: "SARIF", flag: "--output sarif" },
] as const;

export type ScopeId = (typeof SCOPES)[number]["id"];
export type OutputId = (typeof OUTPUTS)[number]["id"];

/* What `ai-review init` writes, trimmed, with a note for each group. */
export const CONFIG: { lines: string[]; title: string; note: string }[] = [
  {
    lines: ["guidelineFiles:", "  - AGENTS.md", "  - CLAUDE.md"],
    title: "It reads your team's rules",
    note: "Reviews follow the guideline files you already keep, plus custom rules and instructions for single folders.",
  },
  {
    lines: ["ignoredPaths:", "  - dist/**", "  - node_modules/**"],
    title: "It skips what you did not write",
    note: "Folders listed here are never reviewed. Files that have not changed come from a cache, so repeat scans are quicker.",
  },
  {
    lines: ["failOn: critical", "severityThreshold: info"],
    title: "It can stop a build",
    note: "A finding at the failOn level or above makes the command exit with 1, which fails the check in CI.",
  },
  {
    lines: ["reviewMemory: true"],
    title: "It stops repeating itself",
    note: "Vote a finding down once and it stays hidden the next time.",
  },
];

export const ACCOUNT_PROVIDERS = [
  { name: "OpenCode", note: "The default, with big-pickle" },
  { name: "OpenAI Codex", note: "Your ChatGPT plan, through the Codex CLI" },
  { name: "Claude Code", note: "Your Claude account, through the Agent SDK" },
];

export const KEY_PROVIDERS = ["OpenAI", "Anthropic", "Google Gemini", "OpenRouter", "Cerebras"];

export const LANGUAGES = [
  { code: "en", name: "English", text: "This loop reads one item past the end." },
  { code: "hi", name: "Hindi", text: "यह लूप सूची के अंत से एक आइटम आगे पढ़ता है।" },
  { code: "es", name: "Spanish", text: "Este bucle lee un elemento más allá del final." },
  { code: "fr", name: "French", text: "Cette boucle lit un élément après la fin." },
  { code: "de", name: "German", text: "Diese Schleife liest ein Element über das Ende hinaus." },
  { code: "ja", name: "Japanese", text: "このループは末尾の1つ先の要素まで読み取ります。" },
  { code: "zh-CN", name: "Chinese", text: "这个循环会越界多读一个元素。" },
  { code: "pt-BR", name: "Portuguese", text: "Este laço lê um item além do fim." },
  { code: "ko", name: "Korean", text: "이 반복문은 끝을 지나 항목을 하나 더 읽습니다." },
  { code: "ru", name: "Russian", text: "Этот цикл читает на один элемент дальше конца." },
];

export const COMMANDS = [
  { cmd: "ai-review doctor", note: "Checks your provider, key, Git repository and local tools" },
  { cmd: "ai-review init", note: "Writes a .ai-review.yaml for the repository" },
  { cmd: "ai-review auth status", note: "Shows which provider and model you are using" },
  { cmd: 'ai-review feedback --down --file <path> --title "<finding>"', note: "Hides a finding you disagree with" },
  { cmd: "ai-review mcp", note: "Lets a coding agent read the findings from your last review" },
];
