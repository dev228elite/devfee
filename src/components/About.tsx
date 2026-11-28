import { Rocket, Coins, Bug } from 'lucide-react';

const CARDS = [
  {
    icon: Rocket,
    tag: '01 / DEPLOY',
    title: 'Built to deploy. Programmed to collect.',
    text: 'Code ships. Fees follow. It is the oldest pipeline in software, and it has never once failed.',
  },
  {
    icon: Bug,
    tag: '02 / QA',
    title: 'No bugs found. Fees collected.',
    text: 'Our testing strategy is simple: we did not look. The report is clean. The invoice is cleaner.',
  },
  {
    icon: Coins,
    tag: '03 / FINANCE',
    title: 'Deployment successful. Profitability pending.',
    text: 'The build is green. The roadmap is a vibe. The developer, as always, has already been paid.',
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow mono">// about</span>
          <h2>Deployment is a business.</h2>
          <p className="lead">
            DEVFEE is a deadpan memecoin parody of tech startup culture. Somewhere, right now, a
            sprint is late, a server is on fire, and a meeting has run long. And somewhere, right
            now, a developer is getting paid. <strong>$DEVFEE</strong> is a tribute to that
            developer.
          </p>
        </div>

        <div className="cards">
          {CARDS.map(({ icon: Icon, tag, title, text }) => (
            <article key={tag} className="card">
              <div className="card-top">
                <span className="card-icon">
                  <Icon size={20} />
                </span>
                <span className="pixel-label">{tag}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
