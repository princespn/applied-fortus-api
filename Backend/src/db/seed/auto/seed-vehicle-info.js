import fs from "fs";
import csv from "csv-parser";
import db from "../../index.js";
import { vehicleDataTable } from "../../schemas/vehicle-data.js";
import path from "path";
import { fileURLToPath } from "url";

/**
 * To seed run => node ./src/db/seed/auto/seed-vehicle-info.js
 */
// Resolve current directory (works in ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CSV file relative to this script
const FILE_PATH = path.join(__dirname, "vehicle-info.csv");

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
      .on("data", async (r) => {
        try {
          await db.insert(vehicleDataTable).values({
            modelYear: r.MODEL_YEAR,
            extVICC: r.EXT_VICC,
            VICCCode: r.VICC_CODE,
            make: r.MAKE,
            makeFR: r.MAKE_FR,
            model: r.MODEL,
            modelFR: r.MODEL_FR,
            makeMod: r.MAKEMOD,
            makeMod_FR: r.MAKEMOD_FR,
            wheelbase: r.WHEELBASE,
            weight: r.WEIGHT,
            horsepower: r.HORSEPOWER,
            price: r.PRICE,
            airbags: r.AIRBAGS,
            abs: r.ABS,
            almAud: r.ALM_AUD,
            almCutOff: r.ALM_CUTOFF,
            almSeckey: r.ALM_SECKEY,
            cylinder: r.CYLINDER,
            fuleType: r.FUELTYPE,
            induction: r.INDUCTION,
            hybrid: r.HYBRID,
            tracctrl: r.TRACCTRL,
            stabCtrl: r.STABCTRL,
            bodystyle: r.BODYSTYLE,
            bodyType: r.BODYTYPE,
            driveTrain: r.DRIVETRAIN,
            vehType: r.VEHTYPE,
            cnvertible: r.CNVERTIBLE,
          });
        } catch (err) {
          console.log(err);
        }
      })
      .on("end", async () => {
        try {
          // batch insert for performance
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
