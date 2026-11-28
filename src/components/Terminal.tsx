import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { usePrefersReducedMotion } from '../utils';

/**
 * Fictional terminal. Every response is prewritten.
 * Nothing here connects to a wallet, blockchain, or any external service.
 */

type Kind = 'cmd' | 'out' | 'ok' | 'warn' | 'err' | 'dim' | 'accent';
interface Line {
  id: number;
  kind: Kind;
  text: string;
  pause?: number;
}

let nextId = 0;
const L = (kind: Kind, text: string, pause?: number): Line => ({ id: nextId++, kind, text, pause });

const QUICK = ['help', 'deploy', 'status', 'fees', 'about'] as const;

const BOOT = (): Line[] => [
  L('dim', 'DEVFEE OS v1.0.0 :: fictional terminal'),
  L('dim', 'Establishing connection to nowhere...', 320),
  L('ok', 'Developer authenticated. Developer paid.'),
  L('out', "Type 'help' or tap a command below."),
];

const COMMANDS: Record<string, () => Line[]> = {
  help: () => [
    L('accent', 'Available commands:'),
    L('out', '  help      show this message'),
    L('out', '  deploy    ship to production (fee applies)'),
    L('out', '  status    system and developer status'),
    L('out', '  fees      itemized fee schedule'),
    L('out', '  about     what is DEVFEE'),
    L('out', '  clear     clear the screen'),
    L('dim', 'Undocumented commands exist. Documentation is billed separately.'),
  ],
  deploy: () => [
    L('out', 'Initializing deployment...', 380),
    L('out', 'Checking developer balance...', 420),
    L('out', 'Running tests... 0 tests found. 0 tests failed.', 300),
    L('warn', 'Developer fee detected.', 260),
    L('out', 'Collecting developer fee... done.', 300),
    L('ok', '✔ Deployment successful.'),
    L('dim', 'Profitability pending.'),
  ],
  status: () => [
    L('accent', 'SYSTEM STATUS'),
    L('out', '  uptime ................ yes'),
    L('out', '  bugs .................. 0 found (did not look)'),
    L('out', '  coffee ................ critically low'),
    L('out', '  developer ............. paid'),
    L('out', '  fees .................. collecting'),
    L('ok', 'All systems operational. Developer remains paid.'),
  ],
  fees: () => [
    L('accent', 'FEE SCHEDULE (fictional)'),
    L('out', '  deployment ............ yes'),
    L('out', '  hotfix ................ also yes'),
    L('out', '  "quick question" ...... non-negotiable'),
    L('out', '  meeting (could be email) double'),
    L('out', '  works on my machine ... included'),
    L('dim', 'Fees are fictional. The attitude is not.'),
  ],
  about: () => [
    L('accent', 'DEVFEE ($DEVFEE)'),
    L('out', 'A tech memecoin parody built on one universal truth:'),
    L('ok', 'THE DEVELOPER ALWAYS GETS PAID.'),
    L('out', 'Network: Solana · Launchpad: Pump.fun'),
    L('dim', 'Meme project. No promises. Just deployments.'),
  ],
  // ── undocumented ──
  whoami: () => [L('out', 'dev_unit_01 · role: developer · status: paid')],
  ls: () => [L('out', 'fees.txt  more_fees.txt  invoice_FINAL_v3.pdf  node_modules/ (412 GB)')],
  sudo: () => [L('err', 'Permission denied. Have you tried paying the developer?')],
  'git push': () => [
    L('warn', 'Pushing to main on a Friday... bold.', 400),
    L('ok', 'Push successful. Weekend surcharge applied.'),
  ],
  'rm -rf /': () => [L('err', 'Nice try. Fees are non-deletable.')],
  refund: () => [
    L('err', "error: 'refund' is not a recognized command."),
    L('dim', 'It never will be.'),
  ],
  exit: () => [L('out', 'There is no exit. There is only the next deployment.')],
  coffee: () => [
    L('out', 'Brewing...', 500),
    L('ok', 'Developer productivity +12%. Developer fee +12%.'),
  ],
  date: () => [L('out', `${new Date().toDateString()}. Another day. Another deployment.`)],
  hello: () => [L('out', 'Hello. This greeting has been invoiced.')],
};

function resolve(cmd: string): Line[] {
  if (COMMANDS[cmd]) return COMMANDS[cmd]();
  if (cmd.startsWith('sudo')) return COMMANDS.sudo();
  if (cmd.startsWith('rm ')) return COMMANDS['rm -rf /']();
  return [L('err', `command not found: ${cmd}`), L('dim', "Did you mean 'deploy'? Fee still applies.")];
}

interface Typing {
  line: Line;
  shown: number;
}

const MAX_LINES = 200;

export default function Terminal() {
  const reduced = usePrefersReducedMotion();
  const [lines, setLines] = useState<Line[]>([]);
  const [queue, setQueue] = useState<Line[]>([]);
  const [typing, setTyping] = useState<Typing | null>(null);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);

  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const booted = useRef(false);

  // Boot when the terminal scrolls into view
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !booted.current) {
          booted.current = true;
          setQueue(BOOT());
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Typing engine: types one line at a time, character by character
  useEffect(() => {
    if (!typing) {
      if (queue.length) {
        const [first, ...rest] = queue;
        setQueue(rest);
        setTyping({ line: first, shown: reduced ? first.text.length : 0 });
      }
      return;
    }
    if (typing.shown < typing.line.text.length) {
      const t = window.setTimeout(
        () => setTyping((cur) => cur && { ...cur, shown: Math.min(cur.line.text.length, cur.shown + 2) }),
        12,
      );
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(
      () => {
        setLines((l) => [...l, typing.line].slice(-MAX_LINES));
        setTyping(null);
      },
      reduced ? 0 : (typing.line.pause ?? 70),
    );
    return () => window.clearTimeout(t);
  }, [typing, queue, reduced]);

  // Keep the newest output visible (scrolls the terminal only, not the page)
  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines, typing]);

  const run = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    const cmd = clean.toLowerCase().replace(/\s+/g, ' ');
    booted.current = true;
    setHistory((h) => [...h, clean].slice(-50));
    setHistIdx(-1);
    setInput('');

    if (cmd === 'clear' || cmd === 'cls') {
      setLines([]);
      setQueue([]);
      setTyping(null);
      return;
    }

    // Finish anything still typing instantly, then echo the new command
    setLines((prev) =>
      [...prev, ...(typing ? [typing.line] : []), ...queue, L('cmd', clean)].slice(-MAX_LINES),
    );
    setTyping(null);
    setQueue(resolve(cmd));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(input);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!history.length) return;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const idx = histIdx === -1 ? history.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(idx);
      setInput(history[idx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx === -1) return;
      const idx = histIdx + 1;
      if (idx >= history.length) {
        setHistIdx(-1);
        setInput('');
      } else {
        setHistIdx(idx);
        setInput(history[idx]);
      }
    }
  };

  const renderLine = (line: Line, text: string, key: string | number, active = false) => (
    <div key={key} className={`t-line t-${line.kind}`}>
      {line.kind === 'cmd' && <span className="t-prompt">dev@devfee:~$ </span>}
      {text}
      {active && <span className="caret" aria-hidden="true" />}
    </div>
  );

  const busy = typing !== null || queue.length > 0;

  return (
    <section id="terminal" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow mono">// terminal</span>
          <h2>Talk to the developer.</h2>
          <p className="lead">
            Tap a command or type your own. Responses are prewritten and entirely fictional. The
            developer is not actually listening. The developer is billing.
          </p>
        </div>

        <div className="term" ref={rootRef}>
          <div className="term-bar mono">
            <span className="dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="term-title">dev@devfee: ~/production</span>
            <span className={`term-state ${busy ? 'is-busy' : ''}`}>{busy ? '● RUNNING' : '● IDLE'}</span>
          </div>

          <div
            className="term-body mono"
            ref={bodyRef}
            onClick={() => {
              if (window.matchMedia('(pointer: fine)').matches) {
                document.getElementById('terminal-input')?.focus({ preventScroll: true });
              }
            }}
            role="log"
            aria-live="polite"
            aria-label="Terminal output"
          >
            {lines.map((l) => renderLine(l, l.text, l.id))}
            {typing && renderLine(typing.line, typing.line.text.slice(0, typing.shown), 'typing', true)}
          </div>

          <div className="term-chips">
            {QUICK.map((c) => (
              <button key={c} className="chip mono" onClick={() => run(c)}>
                <span className="neon">&gt;</span> {c}
              </button>
            ))}
            <button className="chip chip-muted mono" onClick={() => run('clear')}>
              clear
            </button>
          </div>

          <form className="term-input mono" onSubmit={onSubmit}>
            <label htmlFor="terminal-input" className="t-prompt">
              dev@devfee:~$
            </label>
            <input
              id="terminal-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="type a command…"
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              maxLength={60}
            />
            <button type="submit" className="run-btn" aria-label="Run command">
              RUN
            </button>
          </form>
        </div>

        <p className="fineprint mono">Fictional interface. Not connected to any wallet, blockchain, or service.</p>
      </div>
    </section>
  );
}
