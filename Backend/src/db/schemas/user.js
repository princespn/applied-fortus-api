import {
  boolean,
  int,
  mysqlEnum,
  mysqlTable,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";
import { createdAt, id, updatedAt } from "./common.js";
import { createInsertSchema } from "drizzle-zod";

export const usersTable = mysqlTable("users", {
  id,
  name: varchar({ length: 255 }),
  age: int(),
  email: varchar({ length: 255 }).notNull().unique(),
  password: varchar({ length: 500 }).notNull(),
  phone: varchar({ length: 20 }).notNull(),
  emailVerified: boolean("email_verified").default(false),
  profileImage: varchar("profile_image", { length: 500 }),
  emailVerifiedAt: timestamp("email_verified_at").default(null),
  status: mysqlEnum(["ACTIVE", "INACTIVE"]).default("ACTIVE"),
  role: mysqlEnum(["USER", "ADMIN"]).default("USER"),
  createdAt,
  updatedAt,
});

export const insertUserValidator = createInsertSchema(usersTable);
