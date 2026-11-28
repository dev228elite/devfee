import type { MouseEvent, ReactNode } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { SITE } from '../config';

function XMark() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="currentColor"
        d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58L16.67 19.2Z"
      />
    </svg>
  );
}

interface Channel {
  key: string;
  name: string;
  handle: string;
  desc: string;
  href: string;
  icon: ReactNode;
}

export default function Community({ notify }: { notify: (msg: string) => void }) {
  const channels: Channel[] = [
    {
      key: 'x',
      name: 'X / Twitter',
      handle: 'Announcements & memes',
      desc: 'Deployment updates, developer wisdom, and the official contract address when it drops.',
      href: SITE.links.x.trim(),
      icon: <XMark />,
    },
    {
      key: 'tg',
      name: 'Telegram',
      handle: 'The developer lounge',
      desc: 'Where developers gather to discuss fees, deployments, and whose turn it is to fix prod.',
      href: SITE.links.telegram.trim(),
      icon: <Send size={22} />,
    },
  ];

  const onPlaceholder = (e: MouseEvent, name: string) => {
    e.preventDefault();
    notify(`${name} link coming soon. The developer is still deploying it.`);
  };

  return (
    <section id="community" className="section">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow mono">// community</span>
          <h2>Join the payroll.</h2>
          <p className="lead">Another day. Another deployment. Come watch it happen.</p>
        </div>

        <div className="community-grid">
          {channels.map((c) => {
            const live = c.href.length > 0;
            return (
              <a
                key={c.key}
                className={`community-card ${live ? '' : 'is-placeholder'}`}
                href={live ? c.href : '#community'}
                target={live ? '_blank' : undefined}
                rel={live ? 'noopener noreferrer' : undefined}
                onClick={live ? undefined : (e) => onPlaceholder(e, c.name)}
              >
                <div className="community-top">
                  <span className="community-icon">{c.icon}</span>
                  {live ? (
                    <ArrowUpRight className="community-arrow" size={22} />
                  ) : (
                    <span className="soon-badge mono">LINK COMING SOON</span>
                  )}
                </div>
                <h3>{c.name}</h3>
                <span className="mono dim community-handle">{c.handle}</span>
                <p>{c.desc}</p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
