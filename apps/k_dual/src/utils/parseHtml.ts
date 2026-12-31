import { scrape, ScrapeSchema } from "./scraper";

export function parseHtml<T>(html: string, schema: ScrapeSchema<T>): T {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  return scrape(doc, schema);
}
