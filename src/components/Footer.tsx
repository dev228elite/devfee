import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo />
          <p className="footer-slogan">DEVFEE. Deployment is a business.</p>
        </div>
        <p className="disclaimer">
          DEVFEE ($DEVFEE) is a meme project made for entertainment. It has no intrinsic value, no
          promised returns, and no roadmap. Nothing on this website is financial advice. The terminal
          and fee simulator are fictional and do not connect to any wallet, blockchain, or service.
        </p>
        <div className="footer-bottom mono dim">
          <span>© {new Date().getFullYear()} DEVFEE</span>
          <span>build: passing · fees: collected</span>
        </div>
      </div>
    </footer>
  );
}
