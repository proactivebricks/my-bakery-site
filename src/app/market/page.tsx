import Link from "next/link";
import SiteNav from "../SiteNav";

const audiences = [
  {
    number: "01",
    title: "Independent training",
    description:
      "People following timed intervals, circuits, or rest periods who want to manage a session without picking up a phone.",
    activities: "HIIT · kettlebells · strength work",
  },
  {
    number: "02",
    title: "Skill and performance practice",
    description:
      "Athletes and coaches who time repeated drills and want timing to fit naturally into practice.",
    activities: "Boxing · climbing · running drills",
  },
  {
    number: "03",
    title: "Guided movement",
    description:
      "Instructors and rehabilitation settings where an easy-to-operate timer could support structured exercise.",
    activities: "Coaching · classes · physical therapy",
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

export default function Market() {
  return (
    <main className="site-shell">
      <SiteNav />
      <div className="page-content">
        <section className="market-hero">
          <div className="eyebrow"><span /> The opportunity</div>
          <h1>When timing gets<br /><em>in the way.</em></h1>
          <p>
            Action Stopwatch is exploring a focused niche: people who need
            simple, repeatable timing while their hands and attention are already
            busy.
          </p>
          <Link href="/#product" className="button button-primary">See the product concept</Link>
          <div className="market-stat-line">
            <span>One clear job</span>
            <span>Many kinds of training</span>
            <span>A concept to validate</span>
          </div>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span /> Potential audiences</div>
              <h2>Made for active<br /><em>moments.</em></h2>
            </div>
            <p>
              The opportunity is not limited to one sport. It starts with a
              shared situation: a person needs to time an effort, but stopping
              to use a conventional device feels disruptive.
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
        </section>

        <section className="content-section alternatives-section">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span /> The alternatives</div>
              <h2>Not every timer<br /><em>fits every session.</em></h2>
            </div>
            <p>
              These tools already solve timing for many people. The product
              needs to earn a place by making a specific training moment easier,
              not by claiming to replace everything athletes use.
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
        </section>

        <section className="market-note">
          <div className="eyebrow"><span /> What needs to be proven</div>
          <h2>Start with the user.<br /><em>Validate the rest.</em></h2>
          <p>
            Comfort during movement, reliable activation, legible feedback,
            durability, and a clear reason to choose it over existing timers
            will determine whether the concept is useful. These are questions
            for prototyping and user testing—not established product claims.
          </p>
          <Link href="/#launch" className="button button-secondary">Launch status</Link>
        </section>
      </div>
    </main>
  );
}
