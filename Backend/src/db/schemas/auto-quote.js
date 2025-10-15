import {
  boolean,
  date,
  int,
  mysqlEnum,
  mysqlTable,
  real,
  varchar,
  bigint,
  text,
} from "drizzle-orm/mysql-core";
import { createdAt, id, updatedAt } from "./common.js";
import { usersTable } from "./user.js";
import { relations } from "drizzle-orm";
import { vehicleDataTable } from "./vehicle-data.js";
import { v4 as uuidv4 } from "uuid";

/**
 * User (1) ────< Quotes (many)
 *                 │
 *                 ├──< Vehicles (many) ───> VehicleData (1)
 *                 │
 *                 ├──< Drivers (many)
 *                 │       │
 *                 │       ├── Licence (1)
 *                 │       ├── InsuranceCancellations (many)
 *                 │       ├── LicenceSuspensions (many)
 *                 │       ├── Accidents (many)
 *                 │       └── TrafficTickets (many)
 *                 │
 *                 └── Discounts (1)
 */
export const autoQuoteTable = mysqlTable("auto_quotes", {
  id,
  quoteGuid: varchar("quote_guid", { length: 255 }).$defaultFn(() => uuidv4()),
  quoteIterationGuid: varchar("quote_iteration_guid", {
    length: 255,
  }).$defaultFn(() => uuidv4()),
  postalCode: varchar("postal_code", { length: 50 }).notNull(),
  province: mysqlEnum(["ON"]).default("ON"),

  policyStatus: mysqlEnum(["ACTIVE", "EXPIRED", "NOT_ACTIVE"]).default(
    "NOT_ACTIVE"
  ),
  //user can have many quotes
  //create the user and create one to many relationship
  userId: bigint("user_id", { unsigned: true }).references(() => usersTable.id),

  //format("YYYYMMDD")
  policyStartDate: date("policy_start_date"),
  email: varchar("email", { length: 50 }).notNull(),
  phone: varchar("phone", { length: 50 }).notNull(),
  createdAt,
  updatedAt,
});

export const autoQuoteTableRelations = relations(
  autoQuoteTable,
  ({ many, one }) => ({
    vehicles: many(vehicleTable),
    drivers: many(autoDriverTable),
    user: one(usersTable, {
      fields: [autoQuoteTable.userId],
      references: [usersTable.id],
    }),
    discount: one(autoDiscountsTable, {
      fields: [autoQuoteTable.id],
      references: [autoDiscountsTable.quoteId],
    }),
    documents: many(autoDocumentsTable),
    policiesDocument: many(autoPolicyTable),
    quoteResponses: many(autoQuoteResponseTable),
    vehLinks: many(vehLinkTable),
  })
);

export const vehicleTable = mysqlTable("vehicles_details", {
  id,
  vehicleDataId: bigint("vehicle_data_id", { unsigned: true }).references(
    () => vehicleDataTable.id
  ),

  vinNum: varchar("vin_number", { length: 30 }),

  garageType: mysqlEnum([
    "Private Garage",
    "Private Driveway",
    "Underground Parking",
    "Parking Lot",
    "Carpot",
    "Indoor Storage",
    "Street",
    "Other",
  ]).default("Other"),
  vehicleBroughtStatus: mysqlEnum(["Financed", "Leased", "Owned"]),
  vehiclePurchasedDate: date("vehicle_purchased_date"),
  antiTheftDeviceSteeringBrakeTireLock: boolean(
    "antitheft_device_steering_brake_tire_lock"
  ),
  antiTheftDeviceTagTrackingSystem: boolean(
    "antitheft_device_tag_tracking_system"
  ),
  vehiclePrimaryUse: mysqlEnum(["Personal", "Business"]).default("Personal"),
  dailyKm: int("daily_KM"),
  anualKm: int("anual_KM"),

  //by default 4 required coverage will be included in the quote
  comprehensiveCoverage: boolean("comprehensive_coverage").default(false),
  collisionCoverage: boolean("collision_coverage").default(false),

  //one quote can have multiple vehicles
  quoteId: bigint("quote_id", { unsigned: true }).references(
    () => autoQuoteTable.id
  ),

  createdAt,
  updatedAt,
});

export const vehicleTableRelations = relations(
  vehicleTable,
  ({ many, one }) => ({
    quote: one(autoQuoteTable, {
      fields: [vehicleTable.quoteId],
      references: [autoQuoteTable.id],
    }),
    vehicleData: one(vehicleDataTable, {
      fields: [vehicleTable.vehicleDataId],
      references: [vehicleDataTable.id],
    }),
    coverages: many(autoCoverageTable),
  })
);

export const autoCoverageTable = mysqlTable("auto_coverages_included", {
  id,
  CSICCode: varchar("csic_code", { length: 50 }),
  limit1: int("limit_1"),
  limit2: int("limit_2"),
  deductible: int(),
  vehicleId: bigint("vehicle_id", { unsigned: true }).references(
    () => vehicleTable.id
  ),
});

export const autoCoverageTableRelations = relations(
  autoCoverageTable,
  ({ one }) => ({
    vehicle: one(vehicleTable, {
      fields: [autoCoverageTable.vehicleId],
      references: [vehicleTable.id],
    }),
  })
);

export const autoDriverTable = mysqlTable("auto_drivers", {
  id,
  firstName: varchar("first_name", { length: 255 }).notNull(),
  lastName: varchar("last_name", { length: 255 }).notNull(),
  maritalStaus: mysqlEnum(["Single", "Married", "Other"]).default("Single"),
  dateOfBirth: date("date_of_birth"),
  occupationalStatus: mysqlEnum([
    "Employed",
    "Unemployed",
    "Student",
    "Retired",
  ]).default("Employed"),
  gender: mysqlEnum(["Male", "Female", "Other"]).default("Male"),

  //previous polices
  neverListedOnInsurancePolicy: boolean(
    "never_listed_on_insurance_policy"
  ).default(false),
  previouslyListedYear: int("previously_listed_year"),
  //neverListedOnInsurancePolicy is true then these options will not appear
  isCurrentelyInsured: boolean("is_currentely_insured").default(false),
  howLongHeHasBeenInsuredInLessThanYear: int(
    "how_long_he_has_been_insured_in_less_than_year"
  ),
  //if not currentely insured the give last insured data
  lastInsuredMonth: int("last_insured_month"),
  lastInsuredYear: int("last_insured_year"),
  policyCancellationReason: mysqlEnum([
    "Cancelled for non-payment",
    "Cancelled for other reason",
    "No car/no insurance needed",
    "Cancelled for material misrepresentation",
  ]),

  //one quote can have multiple drivers
  quoteId: bigint("quote_id", { unsigned: true }).references(
    () => autoQuoteTable.id
  ),

  createdAt,
  updatedAt,
});

export const autoDriverTableRelations = relations(
  autoDriverTable,
  ({ many, one }) => ({
    quote: one(autoQuoteTable, {
      fields: [autoDriverTable.quoteId],
      references: [autoQuoteTable.id],
    }),
    licence: one(autoDriverLicencesTable),
    insurancesCancellations: many(autoInsuranceCancellationsTable),
    licencesSuspensions: many(autoLicenceSuspensionsTable),
    //many accidents
    accidents: many(autoAccidentsTable),
    //many tickets
    trafficTikets: many(autoTrafficsTicketsTable),
  })
);

export const autoDriverLicencesTable = mysqlTable("auto_driver_licences_info", {
  id,
  licenceType: mysqlEnum(["G", "G1", "G2"]).default("G"),
  licenceDate: date("licence_date"),
  ageWhenLicencedOptained: int("age_when_licenced_optained").notNull(),
  driverId: bigint("driver_id", { unsigned: true }).references(
    () => autoDriverTable.id
  ),
  createdAt,
  updatedAt,
});

export const autoDriverLicencesTableRelations = relations(
  autoDriverLicencesTable,
  ({ one }) => ({
    driver: one(autoDriverTable, {
      fields: [autoDriverLicencesTable.driverId],
      references: [autoDriverTable.id],
    }),
  })
);

export const autoInsuranceCancellationsTable = mysqlTable(
  "auto_insurance_cancellations",
  {
    id,
    suspensionReason: varchar("suspension_reason", { length: 300 }),
    suspensionStartDate: date("suspension_start_date"),
    suspensionEndDate: date("suspension_end_date"),
    driverId: bigint("driver_id", { unsigned: true }).references(
      () => autoDriverTable.id
    ),
    createdAt,
    updatedAt,
  }
);

export const autoInsuranceCancellationsTableRelations = relations(
  autoInsuranceCancellationsTable,
  ({ one }) => ({
    driver: one(autoDriverTable, {
      fields: [autoInsuranceCancellationsTable.driverId],
      references: [autoDriverTable.id],
    }),
  })
);

export const autoLicenceSuspensionsTable = mysqlTable(
  "auto_licence_suspensions",
  {
    id,
    suspensionReason: varchar("suspension_reason", { length: 300 }),
    suspensionStartDate: date("suspension_start_date"),
    suspensionEndDate: date("suspension_end_date"),
    driverId: bigint("driver_id", { unsigned: true }).references(
      () => autoDriverTable.id
    ),
    createdAt,
    updatedAt,
  }
);

export const autoLicenceSuspensionsTableRelations = relations(
  autoLicenceSuspensionsTable,
  ({ one }) => ({
    driver: one(autoDriverTable, {
      fields: [autoLicenceSuspensionsTable.driverId],
      references: [autoDriverTable.id],
    }),
  })
);

export const autoAccidentsTable = mysqlTable("auto_accidents", {
  id,
  year: int().notNull(),
  month: int().notNull(),
  driverId: bigint("driver_id", { unsigned: true }).references(
    () => autoDriverTable.id
  ),
  createdAt,
  updatedAt,
});

export const autoAccidentsTableRelations = relations(
  autoAccidentsTable,
  ({ one }) => ({
    driver: one(autoDriverTable, {
      fields: [autoAccidentsTable.driverId],
      references: [autoDriverTable.id],
    }),
  })
);

export const autoTrafficsTicketsTable = mysqlTable("auto_traffics_tickets", {
  id,
  reason: varchar("reason", { length: 300 }),
  year: int().notNull(),
  month: int().notNull(),
  driverId: bigint("driver_id", { unsigned: true }).references(
    () => autoDriverTable.id
  ),
  createdAt,
  updatedAt,
});

export const autoTrafficsTicketsTableRelations = relations(
  autoTrafficsTicketsTable,
  ({ one }) => ({
    driver: one(autoDriverTable, {
      fields: [autoTrafficsTicketsTable.driverId],
      references: [autoDriverTable.id],
    }),
  })
);

export const autoDiscountsTable = mysqlTable("auto_discounts", {
  id,
  isBundlePolicyApplied: boolean("is_bundle_policy_applied"),
  bundlePolicesDiscountPercent: int("bundle_polices_discount_percent").default(
    15
  ),
  bundlePolicesType: mysqlEnum([
    "Homeowner",
    "Condo owner",
    "Tenant",
    "None",
  ]).default("None"),

  isCAAMember: boolean("is_caa_member"),
  CAAMemberDiscountPercent: int("caa_member_discount_percent").default(20),

  willInstallAppOnPhone: boolean("will_install_app_on_phone"),
  installAppDiscountPercent: int("install_app_discount_percent").default(30),

  isGraduatedCAFromUniversity: boolean(),
  universityName: varchar("university_name", { length: 255 }),
  graduatedDiscountPercentage: int("graduated_discount_percentage").default(30),

  quoteId: bigint("quote_id", { unsigned: true }).references(
    () => autoQuoteTable.id
  ),

  createdAt,
  updatedAt,
});

export const autoDiscountsTableRelations = relations(
  autoDiscountsTable,
  ({ one }) => ({
    quote: one(autoQuoteTable, {
      fields: [autoDiscountsTable.quoteId],
      references: [autoQuoteTable.id],
    }),
  })
);

export const autoDocumentsTable = mysqlTable("auto_documents", {
  id,
  originalName: varchar("original_name", { length: 255 }),
  url: varchar({ length: 300 }),
  uploaderRole: varchar("uploader_role", { length: 10 }),
  uploadedBy: bigint("quote_id", { unsigned: true }).references(
    () => usersTable.id
  ),
  quoteId: bigint("quote_id", { unsigned: true }).references(
    () => autoQuoteTable.id
  ),
  createdAt,
  updatedAt,
});

export const autoDocumentsTableRelations = relations(
  autoDocumentsTable,
  ({ one }) => ({
    user: one(usersTable, {
      fields: [autoDocumentsTable.uploadedBy],
      references: [usersTable.id],
    }),
    quote: one(autoQuoteTable, {
      fields: [autoDocumentsTable.quoteId],
      references: [autoQuoteTable.id],
    }),
  })
);

export const autoPolicyTable = mysqlTable("auto_policy_documents", {
  id,
  originalName: varchar("original_name", { length: 255 }),
  url: varchar({ length: 300 }),
  uploaderRole: varchar("uploader_role", { length: 10 }),
  uploadedBy: bigint("uploaded_by", { unsigned: true }).references(
    () => usersTable.id
  ),
  quoteId: bigint("quote_id", { unsigned: true }).references(
    () => autoQuoteTable.id
  ),
  createdAt,
  updatedAt,
});

export const autoPolicyTableRelations = relations(
  autoPolicyTable,
  ({ one }) => ({
    user: one(usersTable, {
      fields: [autoPolicyTable.uploadedBy],
      references: [usersTable.id],
    }),
    quote: one(autoQuoteTable, {
      fields: [autoPolicyTable.quoteId],
      references: [autoQuoteTable.id],
    }),
  })
);

export const autoQuoteResponseTable = mysqlTable("auto_quote_response", {
  id,
  quoteId: bigint("quote_id", { unsigned: true }).references(
    () => autoQuoteTable.id
  ),
  monthlyPremium: real("monthly_premium"),
  yearlyPremium: real("yearly_premium"),
  carrierId: varchar("carrier_id", { length: 10 }),
  carrierName: varchar("carrier_name", { length: 50 }),
  termRequested: varchar("term_requested", { length: 10 }),
  policyEffectiveDate: date("policy_effective_date"),
  policyExpiryDate: date("policy_expiry_date"),
  createdAt,
  updatedAt,
});

export const autoQuoteResponseTableRelations = relations(
  autoQuoteResponseTable,
  ({ one }) => ({
    quote: one(autoQuoteTable, {
      fields: [autoQuoteResponseTable.quoteId],
      references: [autoQuoteTable.id],
    }),
  })
);

export const vehLinkTable = mysqlTable("vehicle_driver_link", {
  id,
  dateOwnerPrn: date("date_owner_prn"),
  driverId: int("driver_id"),
  link: mysqlEnum(["Prn", "Occ"]).default("Occ"),
  vehicleId: int("vehicle_id"),
  quoteId: bigint("quote_id", { unsigned: true }).references(
    () => autoQuoteTable.id
  ),
});

export const vehLinkTableRelations = relations(vehLinkTable, ({ one }) => ({
  quote: one(autoQuoteTable, {
    fields: [vehLinkTable.quoteId],
    references: [autoQuoteTable.id],
  }),
}));
