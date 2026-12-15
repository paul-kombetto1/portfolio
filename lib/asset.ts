/** Prefix a /public path with the deploy basePath (next/link does this, plain <img>/<a> do not). */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return path.startsWith("/") ? `${base}${path}` : path;
}
