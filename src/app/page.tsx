import Link from "next/link";
import ModelViewer from "./ModelViewer";
import SiteNav from "./SiteNav";

const productPrinciples = [
  {
    number: "01",
    title: "Keep your hands on the work",
    description:
      "A squeeze-based input is intended to let an athlete start or stop timing without reaching for a phone or watch.",
  },
  {
    number: "02",
    title: "Make time easy to check",
    description:
      "The concept pairs a compact display with tactile controls so elapsed time can be checked at a glance.",
  },
  {
    number: "03",
    title: "Design around movement",
    description:
      "A wearable form factor is being explored for training sessions where carrying or handling a device gets in the way.",
  },
];

const conceptDetails = [
  ["Input", "Pressure / squeeze activation concept"],
  ["Display", "Small integrated display concept"],
  ["Controls", "Physical buttons shown in the product concept"],
  ["Form", "Wearable fabric-ring direction"],
  ["Stage", "Concept and prototype development"],
  ["Connectivity", "Under evaluation; final behavior is not confirmed"],
];

const audiences = [
  {
    number: "01",
    title: "Independent training",
    description:
      "For timed intervals, circuits, and rest periods when you want to manage a session without picking up your phone.",
    activities: "HIIT / kettlebells / strength work",
  },
  {
    number: "02",
    title: "Skill and performance practice",
    description:
      "For athletes and coaches timing repeated drills and looking to keep timing within the flow of practice.",
    activities: "Boxing / climbing / running drills",
  },
  {
    number: "03",
    title: "Guided movement",
    description:
      "For instructors and rehabilitation settings where an easy-to-operate timer could support structured exercise.",
    activities: "Coaching / classes / physical therapy",
  },
];

const alternatives = [
  {
    title: "Phone timer",
    good: "Familiar and usually already available.",
    tradeoff: "May need to be handled, placed nearby, or checked between movements.",
  },
  {
    title: "Sports watch",
    good: "Wearable and useful for many training metrics.",
    tradeoff: "Can have a learning curve, multiple menus, or more features than a simple interval needs.",
  },
  {
    title: "Dedicated timer",
    good: "Purpose-built for timing and easy to understand.",
    tradeoff: "Often needs to be carried, mounted, or kept within reach.",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <SiteNav />

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span /> Hands-free timing</div>
          <h1>Stay focused.<br /><em>Track every action.</em></h1>
          <p>
            A pressure-activated wearable stopwatch built for athletes, coaches,
            and anyone who needs precise timing without breaking concentration.
          </p>
          <div className="hero-actions">
            <Link href="#launch" className="button button-primary">Launch status</Link>
            <Link href="#product" className="button button-secondary">Explore the device</Link>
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
          <p>Use a simple squeeze to start or stop timing.</p>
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

      <div className="page-content">
        <section className="content-section" id="product">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span /> Product overview</div>
              <h2>Less interruption.<br /><em>More intention.</em></h2>
            </div>
            <p>
              Action Stopwatch explores a simpler way to track intervals and
              performance: wearable timing with a squeeze-based control, made
              for people who would rather stay in the moment than reach for a
              screen.
            </p>
          </div>
          <div className="principle-grid">
            {productPrinciples.map((item) => (
              <article className="info-card" key={item.number}>
                <span className="feature-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <div className="product-details">
            <div className="section-heading product-details-heading">
              <div>
                <div className="eyebrow"><span /> Current direction</div>
                <h2>What&apos;s on<br /><em>the drawing board.</em></h2>
              </div>
              <p>
                These are concept directions, not a final product specification.
                Component choices, construction, and testing are still being
                worked through; capabilities may change as the prototype develops.
              </p>
            </div>
            <dl className="concept-list">
              {conceptDetails.map(([label, detail]) => (
                <div className="concept-row" key={label}>
                  <dt>{label}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
            <p className="fine-print">
              Final dimensions, materials, battery runtime, water resistance,
              price, and availability have not been established.
            </p>
          </div>
        </section>

        <section className="content-section" id="market">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span /> The opportunity</div>
              <h2>When timing gets<br /><em>in the way.</em></h2>
            </div>
            <p>
              The opportunity starts with a shared situation: someone needs to
              time an effort, but stopping to use a conventional device feels
              disruptive. The idea is relevant across activities, not limited
              to a single sport.
            </p>
          </div>
          <div className="audience-grid">
            {audiences.map((audience) => (
              <article className="audience-card" key={audience.number}>
                <span className="feature-number">{audience.number}</span>
                <h3>{audience.title}</h3>
                <p>{audience.description}</p>
                <div className="activity-tags">{audience.activities}</div>
              </article>
            ))}
          </div>

          <div className="section-heading market-alternatives-heading">
            <div>
              <div className="eyebrow"><span /> Existing alternatives</div>
              <h2>Not every timer<br /><em>fits every session.</em></h2>
            </div>
            <p>
              These tools already solve timing for many people. Action Stopwatch
              needs to make a specific training moment easier—not claim to
              replace everything athletes use.
            </p>
          </div>
          <div className="alternative-grid">
            {alternatives.map((option) => (
              <article className="alternative-card" key={option.title}>
                <h3>{option.title}</h3>
                <p><strong>Why people use it</strong>{option.good}</p>
                <p><strong>Possible friction</strong>{option.tradeoff}</p>
              </article>
            ))}
          </div>
          <div className="market-note">
            <div className="eyebrow"><span /> What needs to be proven</div>
            <h2>Start with the user.<br /><em>Validate the rest.</em></h2>
            <p>
              Comfort during movement, reliable activation, legible feedback,
              durability, and a clear reason to choose it over existing timers
              need to be tested. These are development questions, not established
              product claims.
            </p>
          </div>
        </section>

        <section className="market-note launch-home" id="launch">
          <div className="eyebrow"><span /> Early development</div>
          <h2>Preorders aren&apos;t<br /><em>open yet.</em></h2>
          <p>
            Action Stopwatch is still in concept and prototype development.
            Product details are being validated, and no payment or reservation
            is being collected at this stage.
          </p>
          <div className="launch-status">
            <span className="status-dot" />
            <span>Preorders are not available</span>
          </div>
          <div className="hero-actions launch-actions">
            <Link href="#product" className="button button-primary">Review the concept</Link>
            <Link href="#market" className="button button-secondary">Explore who it&apos;s for</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
