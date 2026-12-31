import Link from "next/link";

export default function NotFound() {
  return (
    <div className="inner-page">
      <section className="inner-opening">
        <div className="site-wrap">
          <p className="margin-note m-0">404</p>
          <h1>This page is not in the archive</h1>
        </div>
      </section>
      <div className="site-wrap page-main">
        <p className="measure">
          The address may have changed, or the page has not been published.
        </p>
        <p>
          <Link href="/">Return to the home page</Link>
        </p>
      </div>
    </div>
  );
}
