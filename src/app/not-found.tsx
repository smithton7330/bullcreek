import Link from "next/link";

export default function NotFound() {
  return (
    <main className="thank-you-page">
      <div className="shell thank-you-inner">
        <h1>This route ends here.</h1>
        <p>The page you requested is not part of Bull Creek’s current service map.</p>
        <Link className="button button-secondary" href="/">
          Return home
        </Link>
      </div>
    </main>
  );
}
