import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { describe, expect, it } from "vitest";

const expectedFamilies = [
  "austin-pool-service",
  "weekly-pool-cleaning",
  "pool-service-pricing",
  "filter-cleaning",
  "green-pool-recovery",
  "hospitality-pool-service",
];

type PromptFamily = {
  queryFamily: string;
  intent: string;
  funnelStage: string;
  variants: string[];
};

function parseCsv(csv: string) {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < csv.length; index += 1) {
    const character = csv[index];
    const next = csv[index + 1];
    if (character === '"' && quoted && next === '"') {
      cell += '"';
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if (character === "\n" && !quoted) {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (character !== "\r") {
      cell += character;
    }
  }

  if (cell || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

describe("SEO measurement assets", () => {
  it("defines two distinct prompts for each roadmap query family", async () => {
    const library = JSON.parse(
      await readFile("docs/seo/ai-prompt-library.json", "utf8"),
    ) as PromptFamily[];

    expect(library.map((family) => family.queryFamily)).toEqual(expectedFamilies);
    expect(library.every((family) => family.variants.length === 2)).toBe(true);
    expect(new Set(library.flatMap((family) => family.variants)).size).toBe(12);
  });

  it("generates 72 planned observations with stable metadata", () => {
    const result = spawnSync(
      process.execPath,
      ["scripts/create-ai-prompt-panel.mjs", "--month", "2026-09", "--stdout"],
      { cwd: process.cwd(), encoding: "utf8" },
    );

    expect(result.status, result.stderr).toBe(0);
    const [header, ...rows] = parseCsv(result.stdout);
    const index = Object.fromEntries(header.map((column, columnIndex) => [column, columnIndex]));

    expect(rows).toHaveLength(72);
    expect(new Set(rows.map((row) => row[index.prompt_id])).size).toBe(72);
    expect(new Set(rows.map((row) => row[index.query_family]))).toEqual(
      new Set(expectedFamilies),
    );
    expect(new Set(rows.map((row) => row[index.platform]))).toEqual(
      new Set(["Google AI search", "ChatGPT Search", "Bing/Copilot"]),
    );
    expect(new Set(rows.map((row) => row[index.run_number]))).toEqual(new Set(["1", "2"]));
    expect(rows.every((row) => row[index.valid_run] === "")).toBe(true);
  });

  it("records search and training crawlers as separate governed decisions", async () => {
    const rows = parseCsv(await readFile("docs/seo/crawler-policy.csv", "utf8"));
    const [header, ...policies] = rows;
    const index = Object.fromEntries(header.map((column, columnIndex) => [column, columnIndex]));
    const byCrawler = Object.fromEntries(
      policies.map((policy) => [policy[index.crawler], policy]),
    );

    expect(Object.keys(byCrawler)).toEqual(
      expect.arrayContaining(["Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot"]),
    );
    expect(byCrawler["OAI-SearchBot"][index.category]).toBe("AI-search-retrieval");
    expect(byCrawler.GPTBot[index.category]).toBe("model-training");
    expect(byCrawler["OAI-SearchBot"][index.decision]).toBe("allow");
    expect(byCrawler.GPTBot[index.decision]).toBe("allow");
  });
});
