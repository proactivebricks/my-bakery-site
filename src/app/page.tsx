import Link from "next/link";
import Image from "next/image";
import ModelViewer from "./ModelViewer";

export default function Home() {
  return (
    <main className="site-shell">
      <nav className="top-nav" aria-label="Main navigation">
        <Link href="/" className="brand" aria-label="Action Stopwatch home">
          <Image
            src="/actionwatch-logo.png"
            alt=""
            width={48}
            height={48}
            className="brand-logo"
            priority
          />
          <span>Action Stopwatch</span>
        </Link>
        <div className="nav-links">
          <Link href="/specs">Specifications</Link>
          <a href="#features">Features</a>
          <Link href="/preorder" className="nav-cta">Preorder</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span /> Hands-free timing</div>
          <h1>Stay focused.<br /><em>Track every action.</em></h1>
          <p>
            A pressure-activated wearable stopwatch built for athletes, coaches,
            and anyone who needs precise timing without breaking concentration.
          </p>
          <div className="hero-actions">
            <Link href="/preorder" className="button button-primary">Join the launch</Link>
            <Link href="/specs" className="button button-secondary">Explore the device</Link>
          </div>
        </div>

        <div className="hero-model">
          <div className="model-glow" />
          <ModelViewer url="/Actionwatch_V3.stl" />
          <div className="model-label"><span>V3</span> 3D prototype</div>
        </div>
      </section>

      <section className="feature-strip" id="features" aria-label="Product features">
        <article>
          <span className="feature-number">01</span>
          <h2>Pressure activated</h2>
          <p>Start and stop the timer with a simple squeeze—no buttons to find.</p>
        </article>
        <article>
          <span className="feature-number">02</span>
          <h2>Wearable design</h2>
          <p>Compact, lightweight construction keeps your attention on the action.</p>
        </article>
        <article>
          <span className="feature-number">03</span>
          <h2>Made for motion</h2>
          <p>Designed for training, coaching, and performance measurement.</p>
        </article>
      </section>
    </main>
  );
}
