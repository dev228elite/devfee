import { useState } from 'react';
import { Copy, Check, Clock } from 'lucide-react';
import { SITE } from '../config';
import { copyText } from '../utils';

const ROWS = [
  { k: 'name', v: 'DEVFEE' },
  { k: 'ticker', v: '$DEVFEE' },
  { k: 'category', v: 'Tech memecoin' },
  { k: 'network', v: 'Solana' },
  { k: 'launchpad', v: 'Pump.fun' },
];

export default function Token({ notify }: { notify: (msg: string) => void }) {
  const [copied, setCopied] = useState(false);
  const ca = SITE.contractAddress.trim();

  const onCopy = async () => {
    if (!ca) return;
    if (await copyText(ca)) {
      setCopied(true);
      notify('Contract address copied');
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section id="token" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow mono">// token</span>
          <h2>Token specification.</h2>
          <p className="lead">The essentials. No invented numbers. No fake charts.</p>
        </div>

        <div className="token-grid">
          <div className="spec mono">
            <div className="spec-bar">
              <span className="dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>devfee.config.ts</span>
            </div>
            <div className="spec-body">
              <div className="spec-line dim">
                <span className="ln">1</span>export const token = {'{'}
              </div>
              {ROWS.map((r, i) => (
                <div key={r.k} className="spec-line">
                  <span className="ln">{i + 2}</span>
                  <span className="spec-key">&nbsp;&nbsp;{r.k}</span>
                  <span className="dim">: </span>
                  <span className="spec-val">'{r.v}'</span>
                  <span className="dim">,</span>
                </div>
              ))}
              <div className="spec-line dim">
                <span className="ln">{ROWS.length + 2}</span>
                {'}'};
              </div>
            </div>
          </div>

          <div className="token-cards">
            {ROWS.map((r) => (
              <div key={r.k} className="token-card">
                <span className="pixel-label">{r.k}</span>
                <strong>{r.v}</strong>
              </div>
            ))}

            <div className="token-card ca-card">
              <span className="pixel-label">contract address</span>
              {ca ? (
                <div className="ca-row">
                  <code className="mono ca-value">{ca}</code>
                  <button className="btn btn-ghost btn-sm" onClick={onCopy}>
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? 'COPIED' : 'COPY'}
                  </button>
                </div>
              ) : (
                <div className="ca-row">
                  <strong className="ca-pending">Contract address will be announced.</strong>
                  <span className="pending-badge mono">
                    <Clock size={14} /> PENDING
                  </span>
                </div>
              )}
              <p className="ca-note">
                Only trust the contract address posted on official DEVFEE channels.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
