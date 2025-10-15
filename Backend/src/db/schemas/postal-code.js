import { mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { id } from "./common.js";

export const postalCodesTable = mysqlTable("postal_codes", {
  id,
  city: varchar("CITY", { length: 255 }),
  fsa: varchar("FSA", { length: 255 }),
  lcr: varchar("LCR", { length: 255 }),
  gcnid: varchar("GNCID", { length: 255 }),
  gcpcid: varchar("GCPCID", { length: 155 }),
});
