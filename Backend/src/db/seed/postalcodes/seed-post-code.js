import fs from "fs";
import csv from "csv-parser";
import { postalCodesTable } from "../../schemas/postal-code.js";
import db from "../../index.js";
import path from "path";
import { fileURLToPath } from "url";

/**
 * To seed run => node ./src/db/seed/postalcodes/seed-post-code.js
 */
// Resolve current directory (works in ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CSV file relative to this script
const FILE_PATH = path.join(__dirname, "postal-codes.csv");
async function seed() {
  const rows = [];

  return new Promise((resolve, reject) => {
    fs.createReadStream(FILE_PATH) // your CSV file
      .pipe(
        csv({
          separator: "|", //delimiter
          mapHeaders: ({ header }) => header.replace(/^\uFEFF/, "").trim(), // strip BOM/spaces
          mapValues: ({ value }) =>
            typeof value === "string" ? value.trim() : value,
        })
      )
      .on("data", (data) => rows.push(data))
      .on("end", async () => {
        try {
          // batch insert for performance
          await db.insert(postalCodesTable).values(
            rows.map((r) => ({
              city: r.CITY,
              fsa: r.FSA,
              lcr: r.LCR,
              gcnid: r.GCNID,
              gcpcid: r.GCPCID,
            }))
          );
          console.log("✅ Seeding completed!");
          resolve();
        } catch (err) {
          reject(err);
        }
      });
  });
}

seed().catch((err) => {
  console.error("❌ Seeding failed", err);
  process.exit(1);
});
