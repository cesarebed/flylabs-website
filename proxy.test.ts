import { existsSync, readdirSync } from "node:fs";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { config, proxy } from "./proxy";

const redirectOf = (path: string, acceptLanguage?: string) => {
  const request = new NextRequest(`https://www.flylabs.ai${path}`, {
    headers: acceptLanguage ? { "accept-language": acceptLanguage } : {},
  });
  const response = proxy(request);
  return [response.status, response.headers.get("location")];
};

describe("proxy", () => {
  it("sends the root to the browser's language", () => {
    expect(redirectOf("/", "fr-FR,fr;q=0.9")).toEqual([307, "https://www.flylabs.ai/fr"]);
    expect(redirectOf("/")).toEqual([307, "https://www.flylabs.ai/it"]);
  });

  it("adds the language to a page typed without it, and keeps the query", () => {
    expect(redirectOf("/stellar-reviews?utm_source=x", "en")).toEqual([
      307,
      "https://www.flylabs.ai/en/stellar-reviews?utm_source=x",
    ]);
    expect(redirectOf("/work/ai-review-replies", "de")).toEqual([
      307,
      "https://www.flylabs.ai/it/work/ai-review-replies",
    ]);
  });

  it("covers every public page and never a folder of static files", () => {
    const pages = readdirSync("app/[locale]", { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith("["))
      .map((entry) => entry.name);
    const matched = config.matcher.map((path) => path.split("/")[1]).filter(Boolean);
    expect(matched.sort()).toEqual(pages.sort());
    for (const path of config.matcher.filter((entry) => entry.endsWith(":path*"))) {
      expect(existsSync(`public/${path.split("/")[1]}`)).toBe(false);
    }
  });
});
