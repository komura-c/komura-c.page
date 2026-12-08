import type { APIContext } from "astro";

// Written by hand rather than with @astrojs/sitemap: the site has two pages, and the integration
// would also list /blog/, whose pages only exist as 301 redirects to the blog (public/_redirects).
const paths = ["/", "/product/codeagent-cli-launcher/privacy-policy/"];

export function GET(context: APIContext) {
  const urls = paths.map((path) => `<url><loc>${new URL(path, context.site)}</loc></url>`).join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
