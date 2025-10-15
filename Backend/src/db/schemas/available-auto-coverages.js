import { int, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { id } from "./common.js";
export const availableAutoCoverageTable = mysqlTable(
  "available_auto_coverages",
  {
    id,
    CSICCode: varchar("csic_code", { length: 50 }),
    limit1: int("limit_1"),
    limit2: int("limit_2"),
    deductible: int(),
  }
);
