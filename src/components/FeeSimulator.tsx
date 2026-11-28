import { useMemo, useState } from 'react';
import { AlertTriangle } from 'lucide-react';

const MIN = 100;
const MAX = 100_000;
const STEP = 100;

const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 0 });
const money = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 });

export default function FeeSimulator() {
  const [amount, setAmount] = useState(10_000);
  const [friday, setFriday] = useState(false);

  const items = useMemo(
    () => [
      { label: 'Developer fee', pct: 4.2 },
      { label: 'Coffee surcharge', pct: 1.5 },
      { label: '"Works on my machine" tax', pct: 0.69 },
      ...(friday ? [{ label: 'Friday deployment premium', pct: 6.66 }] : []),
    ],
    [friday],
  );

  const totalPct = items.reduce((s, i) => s + i.pct, 0);
  const fee = (amount * totalPct) / 100;
  const remaining = amount - fee;
  const fill = ((amount - MIN) / (MAX - MIN)) * 100;

  const verdict = friday
    ? 'Friday deploy detected. Developer approves of the premium.'
    : amount >= 60_000
      ? 'Large deployment. Developer is smiling (internally).'
      : amount <= 1_000
        ? 'Small deployment. Fee collected anyway.'
        : 'Deployment successful. Profitability pending.';

  return (
    <section id="simulator" className="section section-tight">
      <div className="container">
        <div className="sim">
          <div className="sim-banner mono" role="note">
            <AlertTriangle size={16} />
            ENTERTAINMENT ONLY · FICTIONAL NUMBERS · NOT REAL TOKEN FEES · NO TRANSACTIONS
          </div>

          <div className="sim-grid">
            <div className="sim-controls">
              <span className="eyebrow mono">// fee simulator</span>
              <h2>How much does the developer take?</h2>
              <p className="lead small">
                Drag the slider to set a pretend deployment size, measured in imaginary Deploy
                Credits (DC). The developer always gets paid.
              </p>

              <label className="slider-label mono" htmlFor="amount">
                <span>Deployment size</span>
                <span className="neon">{fmt(amount)} DC</span>
              </label>
              <input
                id="amount"
                className="slider"
                type="range"
                min={MIN}
                max={MAX}
                step={STEP}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                style={{ ['--fill' as string]: `${fill}%` }}
                aria-valuetext={`${fmt(amount)} fictional deploy credits`}
              />
              <div className="slider-scale mono dim">
                <span>{fmt(MIN)}</span>
                <span>{fmt(MAX)}</span>
              </div>

              <label className="toggle">
                <input type="checkbox" checked={friday} onChange={(e) => setFriday(e.target.checked)} />
                <span className="toggle-track" aria-hidden="true">
                  <span className="toggle-thumb" />
                </span>
                <span>
                  Deploy on a Friday <span className="dim mono">(not recommended)</span>
                </span>
              </label>
            </div>

            <div className="sim-output mono" aria-live="polite">
              <div className="receipt-head">
                <span>INVOICE #DEV-{String(Math.round(amount / 7)).padStart(5, '0')}</span>
                <span className="dim">fictional</span>
              </div>

              <ul className="receipt-items">
                {items.map((i) => (
                  <li key={i.label}>
                    <span>
                      {i.label} <span className="dim">{i.pct}%</span>
                    </span>
                    <span>{money((amount * i.pct) / 100)}</span>
                  </li>
                ))}
              </ul>

              <div className="split" aria-hidden="true">
                <div className="split-fee" style={{ width: `${totalPct}%` }} />
              </div>

              <div className="totals">
                <div>
                  <span className="dim">Developer fees ({fmt(totalPct)}%)</span>
                  <strong className="gold">{money(fee)} DC</strong>
                </div>
                <div>
                  <span className="dim">Remaining after fees</span>
                  <strong className="neon">{money(remaining)} DC</strong>
                </div>
              </div>

              <div className="verdict">
                <span className="neon">&gt;</span> {verdict}
              </div>
            </div>
          </div>

          <p className="fineprint mono">
            This simulator is a joke. It does not represent real token fees, taxes, investment returns,
            or blockchain transactions. Deploy Credits do not exist.
          </p>
        </div>
      </div>
    </section>
  );
}
