import Link from "next/link";
import ModelViewer from "../ModelViewer";
import SiteNav from "../SiteNav";

const principles = [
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

export default function Specs() {
  return (
    <main className="site-shell">
      <SiteNav />
      <div className="page-content">
        <section className="page-hero product-hero">
          <div className="page-hero-copy">
            <div className="eyebrow"><span /> Meet the concept</div>
            <h1>Timing that<br /><em>stays with you.</em></h1>
            <p>
              Action Stopwatch explores a simpler way to track intervals and
              performance: wearable timing with a squeeze-based control, made
              for people who would rather stay in the moment than reach for a
              screen.
            </p>
            <div className="hero-actions">
              <Link href="/#market" className="button button-primary">Who it&apos;s for</Link>
              <Link href="/#launch" className="button button-secondary">Launch status</Link>
            </div>
          </div>
          <div className="hero-model product-model">
            <div className="model-glow" />
            <ModelViewer url="/Actionwatch_V3.stl" />
            <div className="model-label"><span>V3</span> Prototype model</div>
          </div>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span /> The idea</div>
              <h2>Less interruption.<br /><em>More intention.</em></h2>
            </div>
            <p>
              During a set, a climb, or a coaching drill, small interruptions
              can break rhythm. The product direction is to make common timing
              actions feel direct and accessible while attention remains on the
              activity.
            </p>
          </div>
          <div className="principle-grid">
            {principles.map((item) => (
              <article className="info-card" key={item.number}>
                <span className="feature-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section concept-section">
          <div className="section-heading">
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
        </section>

        <section className="closing-panel">
          <div>
            <div className="eyebrow"><span /> Find your use case</div>
            <h2>Built around the<br /><em>way you move.</em></h2>
          </div>
          <Link href="/#market" className="button button-primary">Explore the market</Link>
        </section>
      </div>
    </main>
  );
}
