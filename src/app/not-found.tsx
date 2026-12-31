import Link from "next/link";
export const metadata = { robots: { index: false, follow: false } };
export default function NotFound() {
  return (
    <div className="wrap not-found">
      <p className="eyebrow">Error 404</p>
      <h1>We can’t find that page.</h1>
      <p>Try searching for the place or activity in Compass.</p>
      <Link href="/explore" className="button">
        Return to Compass ↗
      </Link>
    </div>
  );
}
