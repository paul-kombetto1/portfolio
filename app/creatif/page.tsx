const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const TARGET = `${BASE_PATH}/creatif/fr/`;

export default function CreatifRootPage() {
  return (
    <main className="crea-root flex min-h-screen items-center justify-center bg-white p-8 font-mono text-sm text-[#475569]">
      <meta httpEquiv="refresh" content={`0;url=${TARGET}`} />
      <p>
        Redirection vers{" "}
        <a href={TARGET} className="text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]">
          {TARGET}
        </a>
        …
      </p>
    </main>
  );
}
