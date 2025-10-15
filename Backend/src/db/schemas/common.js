import { serial, timestamp } from "drizzle-orm/mysql-core";

export const createdAt = timestamp("created_at").notNull().defaultNow();
export const updatedAt = timestamp("updated_at")
  .notNull()
  .defaultNow()
  .$onUpdate(() => new Date()); //function will be called when this table will be updated (i.e life cycle method)

export const id = serial("id").primaryKey();
