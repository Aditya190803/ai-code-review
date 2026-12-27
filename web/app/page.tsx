import { CopyCommand } from "./components/CopyCommand";
import { Findings } from "./components/Findings";
import { Runner } from "./components/Runner";
import {
  ACCOUNT_PROVIDERS,
  COMMANDS,
  CONFIG,
  INSTALL_COMMAND,
  KEY_PROVIDERS,
  LANGUAGES,
  REPO_URL,
} from "./content";

export default function Home() {
  return (
    <>
      <a className="skip" href="#features">
        Skip to content
      </a>

      <header className="top">
        <a className="name" href="#top">
          AI Code Review
        </a>
        <nav aria-label="Main">
          <a href="#features">Findings</a>
          <a href="#run">Try it</a>
          <a href="#commands">Commands</a>
          <a href={REPO_URL}>GitHub</a>
        </nav>
      </header>

      <main id="top">
        <h1 className="hero">
          <span className="hero-line hero-removed">
            <b aria-hidden="true">&minus;</b>
            <del>Find the bug in production.</del>
          </span>
          <span className="hero-line hero-added">
            <b aria-hidden="true">+</b>
            <ins>Find it before you commit.</ins>
          </span>
        </h1>
        <div className="hero-foot">
          <p>One command in your terminal reads your diff, names what is wrong and writes the replacement line.</p>
          <div>
            <CopyCommand command={INSTALL_COMMAND} />
            <p className="small">macOS, Linux and Windows through WSL. Needs Bun.</p>
          </div>
        </div>

        <section id="features">
          <h2>Every finding comes with the line to use instead</h2>
          <Findings />
        </section>

        <section id="run" className="dark">
          <h2>Point it at the change, choose the format</h2>
          <Runner />
        </section>

        <section id="rules">
          <h2>One file teaches it your repository</h2>
          <p className="lead">
            Run <code>ai-review init</code> and commit the result. On its first run it also indexes how your files depend
            on each other, so it can spot a change that breaks something elsewhere.
          </p>
          <div className="config" role="list" aria-label="Settings in .ai-review.yaml">
            {CONFIG.map((group) => (
              <div key={group.title} role="listitem">
                <pre>
                  {group.lines.map((line) => (
                    <span key={line}>
                      <b aria-hidden="true">+</b>
                      {line}
                    </span>
                  ))}
                </pre>
                <div>
                  <h3>{group.title}</h3>
                  <p>{group.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="models" className="pink">
          <h2>Bring the model you already use</h2>
          <div className="models">
            <div>
              <h3>Sign in with an account</h3>
              <ul>
                {ACCOUNT_PROVIDERS.map((p) => (
                  <li key={p.name}>
                    <strong>{p.name}</strong>
                    <span>{p.note}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Or paste an API key</h3>
              <ul>
                {KEY_PROVIDERS.map((name) => (
                  <li key={name}>
                    <strong>{name}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="languages">
          <h2>The same finding, in ten languages</h2>
          <ul className="languages">
            {LANGUAGES.map((l) => (
              <li key={l.code}>
                <span>{l.name}</span>
                <span lang={l.code}>{l.text}</span>
              </li>
            ))}
          </ul>
          <p className="lead">
            It reads JavaScript, TypeScript, Python, Go, Java, Rust, C, C++ and shell scripts, and you can ask for a
            balanced or a strict tone.
          </p>
        </section>

        <section id="commands">
          <h2>Five more commands</h2>
          <dl className="commands">
            {COMMANDS.map((c) => (
              <div key={c.cmd}>
                <dt>
                  <code>{c.cmd}</code>
                </dt>
                <dd>{c.note}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="how-it-works" className="green">
          <h2>
            <b aria-hidden="true">+</b>Add it to your terminal
          </h2>
          <ol className="steps">
            <li>
              <h3>Install it</h3>
              <CopyCommand command={INSTALL_COMMAND} />
            </li>
            <li>
              <h3>Pick a model</h3>
              <CopyCommand command="ai-review review --interactive" />
            </li>
            <li>
              <h3>Review what you staged</h3>
              <CopyCommand command="ai-review review --type staged" />
            </li>
          </ol>
          <footer>
            <span>AI Code Review</span>
            <a href={REPO_URL}>Read the source on GitHub</a>
            <a href="https://adityamer.dev">Made by Aditya Mer</a>
          </footer>
        </section>
      </main>
    </>
  );
}
