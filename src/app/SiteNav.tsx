import Image from "next/image";
import Link from "next/link";

export default function SiteNav() {
  return (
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
        <Link href="/#features">How it works</Link>
        <Link href="/#product">Product</Link>
        <Link href="/#market">Market</Link>
        <Link href="/#launch" className="nav-cta">Preorder</Link>
      </div>
    </nav>
  );
}
