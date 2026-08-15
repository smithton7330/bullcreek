import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const libraryPath = path.join(projectRoot, "docs/seo/ai-prompt-library.json");
const platforms = ["Google AI search", "ChatGPT Search", "Bing/Copilot"];

const columns = [
  "panel_month",
  "prompt_id",
  "query_family",
  "intent",
  "funnel_stage",
  "market",
  "language",
  "prompt_variant",
  "prompt_text",
  "run_number",
  "platform",
  "model",
  "interface",
  "account_condition",
  "device_condition",
  "geography",
  "run_at",
  "valid_run",
  "our_domain_cited",
  "our_url_cited",
  "citation_order",
  "competitor_domains",
  "brand_treatment",
  "claim_accuracy",
  "click_opportunity",
  "response_archive",
  "notes",
];

function argumentValue(flag) {
  const index = process.argv.indexOf(flag);
  return index === -1 ? undefined : process.argv[index + 1];
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

function csvCell(value) {
  const stringValue = String(value ?? "");
  return /[",\n\r]/.test(stringValue)
    ? `"${stringValue.replaceAll('"', '""')}"`
    : stringValue;
}

function platformId(platform) {
  return platform.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-").replaceAll(/^-|-$/g, "");
}

function validateLibrary(library) {
  if (!Array.isArray(library) || library.length === 0) {
    throw new Error("The prompt library must contain at least one query family.");
  }

  const familyIds = new Set();
  const promptTexts = new Set();

  for (const family of library) {
    if (
      typeof family.queryFamily !== "string" ||
      typeof family.intent !== "string" ||
      typeof family.funnelStage !== "string" ||
      !Array.isArray(family.variants) ||
      family.variants.length !== 2
    ) {
      throw new Error("Each query family needs an id, intent, funnel stage, and two variants.");
    }
    if (familyIds.has(family.queryFamily)) {
      throw new Error(`Duplicate query family: ${family.queryFamily}`);
    }
    familyIds.add(family.queryFamily);

    for (const prompt of family.variants) {
      if (typeof prompt !== "string" || prompt.trim().length === 0) {
        throw new Error(`Empty prompt in query family: ${family.queryFamily}`);
      }
      if (promptTexts.has(prompt)) throw new Error(`Duplicate prompt: ${prompt}`);
      promptTexts.add(prompt);
    }
  }
}

function buildRows(library, month) {
  return library.flatMap((family) =>
    family.variants.flatMap((promptText, variantIndex) =>
      platforms.flatMap((platform) =>
        [1, 2].map((runNumber) => ({
          panel_month: month,
          prompt_id: `${month}-${family.queryFamily}-${variantIndex + 1}-${platformId(platform)}-r${runNumber}`,
          query_family: family.queryFamily,
          intent: family.intent,
          funnel_stage: family.funnelStage,
          market: "Austin, Texas, US",
          language: "en-US",
          prompt_variant: variantIndex + 1,
          prompt_text: promptText,
          run_number: runNumber,
          platform,
          model: "",
          interface: "",
          account_condition: "",
          device_condition: "",
          geography: "Austin, Texas, US",
          run_at: "",
          valid_run: "",
          our_domain_cited: "",
          our_url_cited: "",
          citation_order: "",
          competitor_domains: "",
          brand_treatment: "",
          claim_accuracy: "",
          click_opportunity: "",
          response_archive: "",
          notes: "",
        })),
      ),
    ),
  );
}

function toCsv(rows) {
  return [
    columns.join(","),
    ...rows.map((row) => columns.map((column) => csvCell(row[column])).join(",")),
  ].join("\n") + "\n";
}

async function main() {
  if (process.argv.includes("--help")) {
    console.log(
      "Usage: npm run seo:prompt-panel -- --month YYYY-MM [--output path] [--stdout] [--force]",
    );
    return;
  }

  const month = argumentValue("--month");
  if (!month || !/^20\d{2}-(0[1-9]|1[0-2])$/.test(month)) {
    fail("Provide a valid panel month with --month YYYY-MM.");
    return;
  }

  const library = JSON.parse(await readFile(libraryPath, "utf8"));
  validateLibrary(library);
  const rows = buildRows(library, month);
  const csv = toCsv(rows);

  if (process.argv.includes("--stdout")) {
    process.stdout.write(csv);
    return;
  }

  const requestedOutput = argumentValue("--output");
  const outputPath = requestedOutput
    ? path.resolve(process.cwd(), requestedOutput)
    : path.join(projectRoot, "measurement/ai-prompt-panels", `${month}.csv`);

  if (existsSync(outputPath) && !process.argv.includes("--force")) {
    fail(`Refusing to overwrite ${outputPath}. Pass --force only after preserving prior observations.`);
    return;
  }

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, csv, "utf8");
  console.log(`Created ${rows.length} planned observations at ${outputPath}`);
}

await main();
