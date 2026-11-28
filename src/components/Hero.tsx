import { Copy, Check, TerminalSquare } from 'lucide-react';
import { useState } from 'react';
import Mascot from './Mascot';
import { copyText, scrollToId, useTypewriter } from '../utils';
import { SITE } from '../config';

const STATUS_PHRASES = [
  'Another day. Another deployment.',
  'Deployment successful. Profitability pending.',
  'No bugs found. Fees collected.',
  'Built to deploy. Programmed to collect.',
  'Deployment is a business.',
];

interface Props {
  notify: (msg: string) => void;
}

export default function Hero({ notify }: Props) {
  const status = useTypewriter(STATUS_PHRASES);
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    const ok = await copyText(SITE.ticker);
    if (ok) {
      setCopied(true);
      notify(`${SITE.ticker} copied to clipboard`);
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      notify('Copy failed. The developer has been notified (and billed).');
    }
  };

  const enterTerminal = () => {
    scrollToId('terminal');
    // Focus the input on desktop only, so phones don't pop the keyboard unexpectedly.
    if (window.matchMedia('(pointer: fine)').matches) {
      window.setTimeout(() => document.getElementById('terminal-input')?.focus({ preventScroll: true }), 700);
    }
  };

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="status-pill mono" aria-live="off">
            <span className="status-dot" aria-hidden="true" />
            <span className="status-label">SYS</span>
            <span className="status-text">
              {status}
              <span className="caret" aria-hidden="true" />
            </span>
          </div>

          <h1 className="hero-title">
            THE DEVELOPER
            <br />
            <span className="glow">ALWAYS GETS PAID.</span>
          </h1>

          <p className="hero-sub">
            Every deployment has a cost. Every developer has a fee. Welcome to DEVFEE.
          </p>

          <div className="hero-ticker">
            <span className="ticker-chip mono">{SITE.ticker}</span>
            <span className="pixel-label">TECH MEMECOIN · SOLANA</span>
          </div>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={enterTerminal}>
              <TerminalSquare size={18} />
              ENTER TERMINAL
            </button>
            <button className={`btn btn-ghost ${copied ? 'is-done' : ''}`} onClick={onCopy}>
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? 'COPIED' : 'COPY TICKER'}
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="monitor">
            <div className="monitor-bar mono">
              <span className="dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>dev_unit_01.sprite</span>
              <span className="neon">● ACTIVE</span>
            </div>
            <div className="monitor-screen">
              <div className="mascot-glow" aria-hidden="true" />
              <Mascot />
            </div>
            <div className="monitor-foot mono">
              <span>
                <span className="dim">role:</span> developer
              </span>
              <span>
                <span className="dim">status:</span> <span className="neon">paid</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
