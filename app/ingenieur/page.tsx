const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const TARGET = `${BASE_PATH}/ingenieur/fr/`;

export default function IngenieurRootPage() {
  return (
    <main className="eng-light flex min-h-screen items-center justify-center bg-white p-8 font-mono text-sm text-[#334155]">
      <meta httpEquiv="refresh" content={`0;url=${TARGET}`} />
      <p>
        Redirecting to{" "}
        <a href={TARGET} className="text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
          {TARGET}
        </a>
        …
      </p>
    </main>
  );
}
