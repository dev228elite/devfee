import { useCallback, useRef, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Terminal from './components/Terminal';
import FeeSimulator from './components/FeeSimulator';
import Token from './components/Token';
import Community from './components/Community';
import Footer from './components/Footer';

export default function App() {
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number>();

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  return (
    <>
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-scan" aria-hidden="true" />
      <Nav />
      <main>
        <Hero notify={notify} />
        <Marquee />
        <About />
        <Terminal />
        <FeeSimulator />
        <Token notify={notify} />
        <Community notify={notify} />
      </main>
      <Footer />

      <div className={`toast mono ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        <span className="neon">✔</span> {toast}
      </div>
    </>
  );
}
