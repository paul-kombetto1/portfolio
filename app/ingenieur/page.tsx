const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const TARGET = `${BASE_PATH}/ingenieur/fr/`;

export default function IngenieurRootPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper p-8 font-mono text-sm text-ink-600">
      <meta httpEquiv="refresh" content={`0;url=${TARGET}`} />
      <p>
        Redirecting to{" "}
        <a href={TARGET} className="text-signal underline underline-offset-4">
          {TARGET}
        </a>
        …
      </p>
    </main>
  );
}
