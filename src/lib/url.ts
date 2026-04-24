// Prefix asset and route paths with Astro's BASE_URL so the site works
// both at the root and under a subpath (e.g. GitHub Pages /repo-name/).
// Astro can return BASE_URL with or without a trailing slash depending on
// version/config, so we normalise here.
const rawBase = import.meta.env.BASE_URL || "/";
const BASE = rawBase.endsWith("/") ? rawBase : rawBase + "/";

export { BASE };

export function asset(path: string): string {
  if (/^https?:/i.test(path)) return path;
  if (path.startsWith("#")) return path;
  const trimmed = path.replace(/^\/+/, "");
  return BASE + trimmed;
}
