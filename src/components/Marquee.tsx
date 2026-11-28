const PHRASES = [
  'THE DEVELOPER ALWAYS GETS PAID',
  'DEPLOYMENT IS A BUSINESS',
  'ANOTHER DAY. ANOTHER DEPLOYMENT.',
  'NO BUGS FOUND. FEES COLLECTED.',
  'BUILT TO DEPLOY. PROGRAMMED TO COLLECT.',
  'DEPLOYMENT SUCCESSFUL. PROFITABILITY PENDING.',
];

export default function Marquee() {
  const row = PHRASES.map((p) => (
    <span key={p} className="marquee-item">
      {p}
      <span className="marquee-sep">///</span>
    </span>
  ));
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track mono">
        <div className="marquee-group">{row}</div>
        <div className="marquee-group">{row}</div>
      </div>
    </div>
  );
}
