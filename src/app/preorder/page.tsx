import Link from "next/link";
import SiteNav from "../SiteNav";

export default function Preorder() {
  return (
    <main className="site-shell">
      <SiteNav />
      <div className="page-content launch-page">
        <section className="launch-panel">
          <div className="eyebrow"><span /> Early development</div>
          <h1>Good things take<br /><em>a little time.</em></h1>
          <p>
            Action Stopwatch is still in concept and prototype development.
            Preorders are not open yet, and product details are still being
            validated.
          </p>
          <div className="launch-status">
            <span className="status-dot" />
            <span>Preorders are not available</span>
          </div>
          <div className="hero-actions launch-actions">
            <Link href="/#product" className="button button-primary">Explore the concept</Link>
            <Link href="/#market" className="button button-secondary">Read about the market</Link>
          </div>
          <p className="fine-print">
            No payment or reservation is being collected on this page.
          </p>
        </section>
      </div>
    </main>
  );
}
