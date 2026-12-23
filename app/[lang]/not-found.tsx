import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pp-wrap flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="pp-eyebrow">404</p>
      <h1 className="pp-h2 mt-4">Paul KOMBETTO</h1>
      <Link href="/fr/" className="pp-btn pp-btn-primary mt-8">
        ← /fr/
      </Link>
    </div>
  );
}
