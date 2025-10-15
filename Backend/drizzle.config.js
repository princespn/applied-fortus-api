import dotenv from "dotenv";
import { defineConfig } from "drizzle-kit";

dotenv.config();

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/schemas/index.js",
  dialect: "mysql",
  dbCredentials: {
    url: "mysql://root:admin123@localhost:3306/risk_care_2",
  },
  mode: "default",
});
